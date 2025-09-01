import { NextRequest, NextResponse } from 'next/server';
import { withAuth, requireRole } from '@/lib/auth/middleware';
import { supabaseAdmin } from '@/lib/supabase/server';
import { createBidSchema, bidQuerySchema } from '@/lib/validations';
import { z } from 'zod';

// GET /api/bids - List bids with filtering
export const GET = withAuth(async (request: NextRequest, user) => {
  try {
    const { searchParams } = new URL(request.url);
    const query = Object.fromEntries(searchParams);
    const { job_id, freelancer_id, status, page, limit } = bidQuerySchema.parse(query);
    
    const offset = (page - 1) * limit;

    let dbQuery = supabaseAdmin
      .from('bids')
      .select(`
        *,
        job:jobs(
          id,
          title,
          budget_type,
          budget_min,
          budget_max,
          hourly_rate,
          status,
          client_id,
          client:users!jobs_client_id_fkey(
            id,
            name,
            avatar_url
          )
        ),
        freelancer:users!bids_freelancer_id_fkey(
          id,
          name,
          avatar_url,
          rating,
          total_jobs_completed,
          skills
        )
      `, { count: 'exact' })
      .range(offset, offset + limit - 1)
      .order('created_at', { ascending: false });

    // Apply filters and access control
    if (job_id) {
      dbQuery = dbQuery.eq('job_id', job_id);
      
      // Check if user has access to this job's bids
      const { data: job } = await supabaseAdmin
        .from('jobs')
        .select('client_id')
        .eq('id', job_id)
        .single();
      
      if (!job || (job.client_id !== user.id && user.role !== 'ADMIN')) {
        return NextResponse.json(
          { error: 'Access denied' },
          { status: 403 }
        );
      }
    } else if (freelancer_id) {
      dbQuery = dbQuery.eq('freelancer_id', freelancer_id);
      
      // Users can only view their own bids or if they're admin/job owner
      if (freelancer_id !== user.id && user.role !== 'ADMIN') {
        return NextResponse.json(
          { error: 'Access denied' },
          { status: 403 }
        );
      }
    } else {
      // Default: show user's own bids
      if (user.role === 'FREELANCER') {
        dbQuery = dbQuery.eq('freelancer_id', user.id);
      } else if (user.role === 'CLIENT') {
        // Show bids for client's jobs
        const { data: userJobs } = await supabaseAdmin
          .from('jobs')
          .select('id')
          .eq('client_id', user.id);
        
        if (!userJobs || userJobs.length === 0) {
          return NextResponse.json({
            bids: [],
            pagination: { page, limit, total: 0, totalPages: 0 }
          });
        }
        
        const jobIds = userJobs.map(job => job.id);
        dbQuery = dbQuery.in('job_id', jobIds);
      }
    }

    if (status) {
      dbQuery = dbQuery.eq('status', status);
    }

    const { data: bids, error, count } = await dbQuery;

    if (error) {
      console.error('Bids query error:', error);
      return NextResponse.json(
        { error: 'Failed to fetch bids' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      bids: bids || [],
      pagination: {
        page,
        limit,
        total: count || 0,
        totalPages: Math.ceil((count || 0) / limit),
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Invalid query parameters', details: error.issues },
        { status: 400 }
      );
    }

    console.error('Get bids error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
});

// POST /api/bids - Create new bid
export const POST = withAuth(async (request: NextRequest, user) => {
  try {
    requireRole(user, ['FREELANCER']);

    const body = await request.json();
    const validatedData = createBidSchema.parse(body);

    // Check if job exists and is open
    const { data: job, error: jobError } = await supabaseAdmin
      .from('jobs')
      .select('id, client_id, status, budget_type, budget_min, budget_max')
      .eq('id', validatedData.job_id)
      .single();

    if (jobError || !job) {
      return NextResponse.json(
        { error: 'Job not found' },
        { status: 404 }
      );
    }

    if (job.status !== 'OPEN') {
      return NextResponse.json(
        { error: 'Job is not accepting bids' },
        { status: 400 }
      );
    }

    if (job.client_id === user.id) {
      return NextResponse.json(
        { error: 'Cannot bid on your own job' },
        { status: 400 }
      );
    }

    // Check if user already has a bid for this job
    const { data: existingBid } = await supabaseAdmin
      .from('bids')
      .select('id')
      .eq('job_id', validatedData.job_id)
      .eq('freelancer_id', user.id)
      .single();

    if (existingBid) {
      return NextResponse.json(
        { error: 'You have already placed a bid on this job' },
        { status: 409 }
      );
    }

    // Validate bid amount against job budget
    if (job.budget_type === 'FIXED' && job.budget_max && validatedData.bid_amount > job.budget_max) {
      return NextResponse.json(
        { error: `Bid amount exceeds maximum budget of $${job.budget_max}` },
        { status: 400 }
      );
    }

    // Create bid
    const { data: bid, error: createError } = await supabaseAdmin
      .from('bids')
      .insert({
        ...validatedData,
        freelancer_id: user.id,
        status: 'PENDING',
      })
      .select(`
        *,
        job:jobs(
          id,
          title,
          budget_type,
          budget_min,
          budget_max,
          client:users!jobs_client_id_fkey(
            id,
            name,
            avatar_url
          )
        ),
        freelancer:users!bids_freelancer_id_fkey(
          id,
          name,
          avatar_url,
          rating,
          total_jobs_completed,
          skills
        )
      `)
      .single();

    if (createError) {
      console.error('Create bid error:', createError);
      return NextResponse.json(
        { error: 'Failed to create bid' },
        { status: 500 }
      );
    }

    // Update job's proposal count
    await supabaseAdmin
      .from('jobs')
      .update({
        proposals_count: job.proposals_count + 1,
        updated_at: new Date().toISOString(),
      })
      .eq('id', validatedData.job_id);

    return NextResponse.json({ bid }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.issues },
        { status: 400 }
      );
    }

    console.error('Create bid error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
});