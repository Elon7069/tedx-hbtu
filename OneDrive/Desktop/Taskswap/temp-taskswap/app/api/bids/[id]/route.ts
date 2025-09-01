import { NextRequest, NextResponse } from 'next/server';
import { withAuth, requireOwnership } from '@/lib/auth/middleware';
import { supabaseAdmin } from '@/lib/supabase/server';
import { updateBidSchema, updateBidStatusSchema } from '@/lib/validations';
import { z } from 'zod';

// GET /api/bids/[id] - Get bid details
export const GET = withAuth(async (request: NextRequest, user, { params }: { params: { id: string } }) => {
  try {
    const bidId = params.id;

    const { data: bid, error } = await supabaseAdmin
      .from('bids')
      .select(`
        *,
        job:jobs(
          id,
          title,
          description,
          budget_type,
          budget_min,
          budget_max,
          hourly_rate,
          status,
          client_id,
          client:users!jobs_client_id_fkey(
            id,
            name,
            avatar_url,
            rating,
            total_jobs_completed
          )
        ),
        freelancer:users!bids_freelancer_id_fkey(
          id,
          name,
          avatar_url,
          rating,
          total_jobs_completed,
          skills,
          bio,
          location
        )
      `)
      .eq('id', bidId)
      .single();

    if (error || !bid) {
      return NextResponse.json(
        { error: 'Bid not found' },
        { status: 404 }
      );
    }

    // Check access permissions
    const hasAccess = 
      user.id === bid.freelancer_id || 
      user.id === bid.job.client_id || 
      user.role === 'ADMIN';

    if (!hasAccess) {
      return NextResponse.json(
        { error: 'Access denied' },
        { status: 403 }
      );
    }

    return NextResponse.json({ bid });
  } catch (error) {
    console.error('Get bid error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
});

// PATCH /api/bids/[id] - Update bid or change status
export const PATCH = withAuth(async (request: NextRequest, user, { params }: { params: { id: string } }) => {
  try {
    const bidId = params.id;
    const body = await request.json();

    // Get existing bid
    const { data: existingBid, error: fetchError } = await supabaseAdmin
      .from('bids')
      .select(`
        *,
        job:jobs(
          id,
          client_id,
          status,
          title,
          proposals_count
        )
      `)
      .eq('id', bidId)
      .single();

    if (fetchError || !existingBid) {
      return NextResponse.json(
        { error: 'Bid not found' },
        { status: 404 }
      );
    }

    // Handle status updates (accept/reject by client, withdraw by freelancer)
    if (body.status) {
      const { status, rejection_reason } = updateBidStatusSchema.parse(body);
      
      if (status === 'ACCEPTED' || status === 'REJECTED') {
        // Only job owner can accept/reject bids
        if (existingBid.job.client_id !== user.id) {
          return NextResponse.json(
            { error: 'Only the job owner can accept or reject bids' },
            { status: 403 }
          );
        }

        if (existingBid.status !== 'PENDING') {
          return NextResponse.json(
            { error: 'Can only accept/reject pending bids' },
            { status: 400 }
          );
        }

        // If accepting bid, create contract and update job status
        if (status === 'ACCEPTED') {
          try {
            // Start transaction-like operations
            const contractData = {
              job_id: existingBid.job_id,
              client_id: existingBid.job.client_id,
              freelancer_id: existingBid.freelancer_id,
              bid_id: existingBid.id,
              title: existingBid.job.title,
              amount: existingBid.bid_amount,
              status: 'ACTIVE' as const,
              start_date: new Date().toISOString(),
              milestones: existingBid.milestones,
            };

            // Create contract
            const { data: contract, error: contractError } = await supabaseAdmin
              .from('contracts')
              .insert(contractData)
              .select()
              .single();

            if (contractError) {
              console.error('Contract creation error:', contractError);
              return NextResponse.json(
                { error: 'Failed to create contract' },
                { status: 500 }
              );
            }

            // Update job status to IN_PROGRESS
            await supabaseAdmin
              .from('jobs')
              .update({
                status: 'IN_PROGRESS',
                updated_at: new Date().toISOString(),
              })
              .eq('id', existingBid.job_id);

            // Reject all other pending bids for this job
            await supabaseAdmin
              .from('bids')
              .update({
                status: 'REJECTED',
                updated_at: new Date().toISOString(),
              })
              .eq('job_id', existingBid.job_id)
              .eq('status', 'PENDING')
              .neq('id', bidId);

            // Update the accepted bid
            const { data: updatedBid, error: updateError } = await supabaseAdmin
              .from('bids')
              .update({
                status: 'ACCEPTED',
                updated_at: new Date().toISOString(),
              })
              .eq('id', bidId)
              .select(`
                *,
                job:jobs(*),
                freelancer:users!bids_freelancer_id_fkey(*)
              `)
              .single();

            if (updateError) {
              console.error('Bid update error:', updateError);
              return NextResponse.json(
                { error: 'Failed to update bid status' },
                { status: 500 }
              );
            }

            return NextResponse.json({ 
              bid: updatedBid, 
              contract,
              message: 'Bid accepted and contract created successfully' 
            });

          } catch (error) {
            console.error('Accept bid transaction error:', error);
            return NextResponse.json(
              { error: 'Failed to accept bid' },
              { status: 500 }
            );
          }
        } else {
          // Reject bid
          const { data: updatedBid, error: updateError } = await supabaseAdmin
            .from('bids')
            .update({
              status: 'REJECTED',
              updated_at: new Date().toISOString(),
            })
            .eq('id', bidId)
            .select(`
              *,
              job:jobs(*),
              freelancer:users!bids_freelancer_id_fkey(*)
            `)
            .single();

          if (updateError) {
            console.error('Bid rejection error:', updateError);
            return NextResponse.json(
              { error: 'Failed to reject bid' },
              { status: 500 }
            );
          }

          return NextResponse.json({ bid: updatedBid });
        }
      } else if (status === 'WITHDRAWN') {
        // Only freelancer can withdraw their bid
        if (existingBid.freelancer_id !== user.id) {
          return NextResponse.json(
            { error: 'Only the bid owner can withdraw the bid' },
            { status: 403 }
          );
        }

        if (existingBid.status !== 'PENDING') {
          return NextResponse.json(
            { error: 'Can only withdraw pending bids' },
            { status: 400 }
          );
        }

        const { data: updatedBid, error: updateError } = await supabaseAdmin
          .from('bids')
          .update({
            status: 'WITHDRAWN',
            updated_at: new Date().toISOString(),
          })
          .eq('id', bidId)
          .select(`
            *,
            job:jobs(*),
            freelancer:users!bids_freelancer_id_fkey(*)
          `)
          .single();

        if (updateError) {
          console.error('Bid withdrawal error:', updateError);
          return NextResponse.json(
            { error: 'Failed to withdraw bid' },
            { status: 500 }
          );
        }

        // Update job's proposal count
        await supabaseAdmin
          .from('jobs')
          .update({
            proposals_count: Math.max(0, existingBid.job.proposals_count - 1),
            updated_at: new Date().toISOString(),
          })
          .eq('id', existingBid.job_id);

        return NextResponse.json({ bid: updatedBid });
      }
      
      // Fallback for unhandled status values
      return NextResponse.json(
        { error: 'Invalid status update' },
        { status: 400 }
      );
    } else {
      // Handle regular bid updates (only by freelancer, only for pending bids)
      requireOwnership(user, existingBid.freelancer_id);

      if (existingBid.status !== 'PENDING') {
        return NextResponse.json(
          { error: 'Can only update pending bids' },
          { status: 400 }
        );
      }

      const validatedData = updateBidSchema.parse(body);

      const { data: updatedBid, error: updateError } = await supabaseAdmin
        .from('bids')
        .update({
          ...validatedData,
          updated_at: new Date().toISOString(),
        })
        .eq('id', bidId)
        .select(`
          *,
          job:jobs(*),
          freelancer:users!bids_freelancer_id_fkey(*)
        `)
        .single();

      if (updateError) {
        console.error('Update bid error:', updateError);
        return NextResponse.json(
          { error: 'Failed to update bid' },
          { status: 500 }
        );
      }

      return NextResponse.json({ bid: updatedBid });
    }
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.issues },
        { status: 400 }
      );
    }

    console.error('Update bid error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
});

// DELETE /api/bids/[id] - Delete bid (only pending bids by freelancer)
export const DELETE = withAuth(async (request: NextRequest, user, { params }: { params: { id: string } }) => {
  try {
    const bidId = params.id;

    const { data: bid, error: fetchError } = await supabaseAdmin
      .from('bids')
      .select('freelancer_id, status, job_id')
      .eq('id', bidId)
      .single();

    if (fetchError || !bid) {
      return NextResponse.json(
        { error: 'Bid not found' },
        { status: 404 }
      );
    }

    requireOwnership(user, bid.freelancer_id);

    if (bid.status !== 'PENDING') {
      return NextResponse.json(
        { error: 'Can only delete pending bids' },
        { status: 400 }
      );
    }

    const { error: deleteError } = await supabaseAdmin
      .from('bids')
      .delete()
      .eq('id', bidId);

    if (deleteError) {
      console.error('Delete bid error:', deleteError);
      return NextResponse.json(
        { error: 'Failed to delete bid' },
        { status: 500 }
      );
    }

    // Update job's proposal count
    const { data: job } = await supabaseAdmin
      .from('jobs')
      .select('proposals_count')
      .eq('id', bid.job_id)
      .single();

    if (job) {
      await supabaseAdmin
        .from('jobs')
        .update({
          proposals_count: Math.max(0, job.proposals_count - 1),
          updated_at: new Date().toISOString(),
        })
        .eq('id', bid.job_id);
    }

    return NextResponse.json({ message: 'Bid deleted successfully' });
  } catch (error) {
    console.error('Delete bid error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
});