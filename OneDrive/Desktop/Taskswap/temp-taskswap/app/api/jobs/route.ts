import { NextRequest, NextResponse } from 'next/server';
import { withAuth, requireRole, getOptionalUser } from '@/lib/auth/middleware';
import { supabaseAdmin } from '@/lib/supabase/server';
import { createJobSchema, jobQuerySchema } from '@/lib/validations';
import { z } from 'zod';

// GET /api/jobs - List jobs with filtering and pagination
export async function GET(request: NextRequest) {
  try {
    const user = await getOptionalUser(request);
    const { searchParams } = new URL(request.url);
    
    const query = Object.fromEntries(searchParams);
    const {
      page,
      limit,
      category,
      subcategory,
      budget_min,
      budget_max,
      budget_type,
      experience_level,
      skills,
      remote_only,
      featured,
      urgent,
      search,
      sort
    } = jobQuerySchema.parse(query);
    
    const offset = (page - 1) * limit;

    let dbQuery = supabaseAdmin
      .from('jobs')
      .select(`
        *,
        client:users!jobs_client_id_fkey(
          id,
          name,
          avatar_url,
          rating,
          total_jobs_completed
        )
      `, { count: 'exact' })
      .eq('status', 'OPEN')
      .range(offset, offset + limit - 1);

    // Apply filters
    if (category) {
      dbQuery = dbQuery.eq('category', category);
    }

    if (subcategory) {
      dbQuery = dbQuery.eq('subcategory', subcategory);
    }

    if (budget_type) {
      dbQuery = dbQuery.eq('budget_type', budget_type);
    }

    if (budget_min !== undefined) {
      dbQuery = dbQuery.gte(budget_type === 'HOURLY' ? 'hourly_rate' : 'budget_min', budget_min);
    }

    if (budget_max !== undefined) {
      dbQuery = dbQuery.lte(budget_type === 'HOURLY' ? 'hourly_rate' : 'budget_max', budget_max);
    }

    if (experience_level) {
      dbQuery = dbQuery.eq('experience_level', experience_level);
    }

    if (skills) {
      const skillsArray = skills.split(',').map(s => s.trim());
      dbQuery = dbQuery.overlaps('skills_required', skillsArray);
    }

    if (remote_only) {
      dbQuery = dbQuery.eq('remote_allowed', true);
    }

    if (featured) {
      dbQuery = dbQuery.eq('featured', true);
    }

    if (urgent) {
      dbQuery = dbQuery.eq('urgent', true);
    }

    if (search) {
      dbQuery = dbQuery.or(`title.ilike.%${search}%,description.ilike.%${search}%`);
    }

    // Apply sorting
    switch (sort) {
      case 'oldest':
        dbQuery = dbQuery.order('created_at', { ascending: true });
        break;
      case 'budget_high':
        dbQuery = dbQuery.order('budget_max', { ascending: false, nullsLast: true });
        break;
      case 'budget_low':
        dbQuery = dbQuery.order('budget_min', { ascending: true, nullsLast: true });
        break;
      case 'deadline':
        dbQuery = dbQuery.order('deadline', { ascending: true, nullsLast: true });
        break;
      default: // newest
        dbQuery = dbQuery.order('created_at', { ascending: false });
    }

    const { data: jobs, error, count } = await dbQuery;

    if (error) {
      console.error('Jobs query error:', error);
      return NextResponse.json(
        { error: 'Failed to fetch jobs' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      jobs: jobs || [],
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

    console.error('Get jobs error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// POST /api/jobs - Create new job
export const POST = withAuth(async (request: NextRequest, user) => {
  try {
    requireRole(user, ['CLIENT']);

    const body = await request.json();
    const validatedData = createJobSchema.parse(body);

    // Validate budget fields based on type
    if (validatedData.budget_type === 'FIXED') {
      if (!validatedData.budget_min || !validatedData.budget_max) {
        return NextResponse.json(
          { error: 'Budget min and max are required for fixed budget jobs' },
          { status: 400 }
        );
      }
      if (validatedData.budget_min > validatedData.budget_max) {
        return NextResponse.json(
          { error: 'Budget min cannot be greater than budget max' },
          { status: 400 }
        );
      }
    } else if (validatedData.budget_type === 'HOURLY') {
      if (!validatedData.hourly_rate) {
        return NextResponse.json(
          { error: 'Hourly rate is required for hourly jobs' },
          { status: 400 }
        );
      }
    }

    const { data: job, error } = await supabaseAdmin
      .from('jobs')
      .insert({
        ...validatedData,
        client_id: user.id,
        status: 'OPEN',
        proposals_count: 0,
      })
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
      console.error('Create job error:', error);
      return NextResponse.json(
        { error: 'Failed to create job' },
        { status: 500 }
      );
    }

    return NextResponse.json({ job }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.issues },
        { status: 400 }
      );
    }

    console.error('Create job error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
});