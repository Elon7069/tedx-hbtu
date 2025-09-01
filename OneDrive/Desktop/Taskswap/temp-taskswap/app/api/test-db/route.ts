import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/server';

// Simple database connection test
export async function GET(request: NextRequest) {
  try {
    // First test basic connection
    console.log('Testing Supabase connection...');
    
    // Try to query the users table first (simpler table)
    const { data: users, error: usersError, count } = await supabaseAdmin
      .from('users')
      .select('id, email, name', { count: 'exact' })
      .limit(5);

    if (usersError) {
      console.error('Users table error:', usersError);
      return NextResponse.json(
        { 
          success: false,
          error: 'Database connection failed', 
          details: usersError,
          message: 'Could not connect to users table'
        },
        { status: 500 }
      );
    }

    // If users table works, try jobs table
    const { data: jobs, error: jobsError } = await supabaseAdmin
      .from('jobs')
      .select('id, title, status')
      .limit(5);

    return NextResponse.json({
      success: true,
      message: 'Database connection successful!',
      data: {
        users: {
          count: count || 0,
          data: users || []
        },
        jobs: {
          count: jobs?.length || 0,
          data: jobs || [],
          error: jobsError ? jobsError.message : null
        }
      }
    });

  } catch (error) {
    console.error('Database test error:', error);
    return NextResponse.json(
      { 
        success: false,
        error: 'Database test failed', 
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}