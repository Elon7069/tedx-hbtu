import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/server';

// Test endpoint for job creation without Firebase auth
export async function GET(request: NextRequest) {
  try {
    // Test database connection
    const { data: jobs, error, count } = await supabaseAdmin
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
      .limit(5);

    if (error) {
      console.error('Test jobs query error:', error);
      return NextResponse.json(
        { error: 'Failed to fetch jobs', details: error },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: 'Supabase connection working!',
      jobs: jobs || [],
      count: count || 0,
    });
  } catch (error) {
    console.error('Test jobs error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error },
      { status: 500 }
    );
  }
}

// Test job creation
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // Create a test job without validation for now
    const testJob = {
      title: body.title || 'Test Job',
      description: body.description || 'Test job description',
      category: body.category || 'Web Development', 
      budget_type: body.budget_type || 'FIXED',
      budget_min: body.budget_min || 100,
      budget_max: body.budget_max || 500,
      experience_level: body.experience_level || 'INTERMEDIATE',
      skills_required: body.skills_required || ['JavaScript', 'React'],
      client_id: 'test-client-id',  // Mock client ID
      status: 'OPEN',
      proposals_count: 0,
    };

    const { data: job, error } = await supabaseAdmin
      .from('jobs')
      .insert(testJob)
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
      console.error('Test create job error:', error);
      return NextResponse.json(
        { error: 'Failed to create job', details: error },
        { status: 500 }
      );
    }

    return NextResponse.json({ 
      message: 'Job created successfully!',
      job 
    }, { status: 201 });
  } catch (error) {
    console.error('Test create job error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error },
      { status: 500 }
    );
  }
}