import { NextRequest, NextResponse } from 'next/server';
import { withAuth, requireRole, requireOwnership, getOptionalUser } from '@/lib/auth/middleware';
import { supabaseAdmin } from '@/lib/supabase/server';
import { updateJobSchema } from '@/lib/validations';
import { z } from 'zod';

// GET /api/jobs/[id] - Get job details with bids
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const user = await getOptionalUser(request);
    const jobId = params.id;

    const { data: job, error } = await supabaseAdmin
      .from('jobs')
      .select(`
        *,
        client:users!jobs_client_id_fkey(
          id,
          name,
          avatar_url,
          rating,
          total_jobs_completed,
          location
        ),
        bids:bids(
          id,
          cover_letter,
          bid_amount,
          delivery_time,
          status,
          created_at,
          freelancer:users!bids_freelancer_id_fkey(
            id,
            name,
            avatar_url,
            rating,
            total_jobs_completed,
            skills,
            location
          )
        )
      `)
      .eq('id', jobId)
      .single();

    if (error || !job) {
      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      );
    }

    // Hide bid details from non-owners
    if (!user || (user.id !== job.client_id && user.role !== 'ADMIN')) {
      // Show only accepted bids to non-owners, and hide cover letters
      job.bids = job.bids
        .filter((bid: any) => bid.status === 'ACCEPTED')
        .map((bid: any) => ({
          ...bid,
          cover_letter: '[Hidden]',
        }));
    }

    return NextResponse.json({ job });
  } catch (error) {
    console.error('Get job error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PATCH /api/jobs/[id] - Update job
export const PATCH = withAuth(async (request: NextRequest, user, { params }: { params: { id: string } }) => {
  try {
    const jobId = params.id;

    // Check if user owns this job
    const { data: existingJob, error: fetchError } = await supabaseAdmin
      .from('jobs')
      .select('client_id, status')
      .eq('id', jobId)
      .single();

    if (fetchError || !existingJob) {
      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      );
    }

    requireOwnership(user, existingJob.client_id);

    const body = await request.json();
    const validatedData = updateJobSchema.parse(body);

    // Prevent certain status changes if job has accepted bids
    if (validatedData.status && existingJob.status !== validatedData.status) {
      const { data: acceptedBids } = await supabaseAdmin
        .from('bids')
        .select('id')
        .eq('job_id', jobId)
        .eq('status', 'ACCEPTED')
        .limit(1);

      if (acceptedBids && acceptedBids.length > 0) {
        const allowedTransitions = ['IN_PROGRESS', 'COMPLETED', 'CANCELLED'];
        if (!allowedTransitions.includes(validatedData.status)) {
          return NextResponse.json(
            { error: 'Cannot change job status when there are accepted bids' },
            { status: 400 }
          );
        }
      }
    }

    const { data: updatedJob, error } = await supabaseAdmin
      .from('jobs')
      .update({
        ...validatedData,
        updated_at: new Date().toISOString(),
      })
      .eq('id', jobId)
      .select(`
        *,
        client:users!jobs_client_id_fkey(
          id,
          name,
          avatar_url,
          rating,
          total_jobs_completed
        )
      `)
      .single();

    if (error) {
      console.error('Update job error:', error);
      return NextResponse.json(
        { error: 'Failed to update job' },
        { status: 500 }
      );
    }

    return NextResponse.json({ job: updatedJob });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.issues },
        { status: 400 }
      );
    }

    console.error('Update job error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
});

// DELETE /api/jobs/[id] - Delete job
export const DELETE = withAuth(async (request: NextRequest, user, { params }: { params: { id: string } }) => {
  try {
    const jobId = params.id;

    // Check if user owns this job
    const { data: existingJob, error: fetchError } = await supabaseAdmin
      .from('jobs')
      .select('client_id, status, proposals_count')
      .eq('id', jobId)
      .single();

    if (fetchError || !existingJob) {
      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      );
    }

    requireOwnership(user, existingJob.client_id);

    // Check if job can be deleted
    if (existingJob.status !== 'DRAFT' && existingJob.status !== 'OPEN') {
      return NextResponse.json(
        { error: 'Cannot delete job that is in progress or completed' },
        { status: 400 }
      );
    }

    // Check for accepted bids
    const { data: acceptedBids } = await supabaseAdmin
      .from('bids')
      .select('id')
      .eq('job_id', jobId)
      .eq('status', 'ACCEPTED')
      .limit(1);

    if (acceptedBids && acceptedBids.length > 0) {
      return NextResponse.json(
        { error: 'Cannot delete job with accepted bids' },
        { status: 400 }
      );
    }

    // Soft delete by updating status
    const { error } = await supabaseAdmin
      .from('jobs')
      .update({
        status: 'CANCELLED',
        updated_at: new Date().toISOString(),
      })
      .eq('id', jobId);

    if (error) {
      console.error('Delete job error:', error);
      return NextResponse.json(
        { error: 'Failed to delete job' },
        { status: 500 }
      );
    }

    return NextResponse.json({ message: 'Job deleted successfully' });
  } catch (error) {
    console.error('Delete job error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
});