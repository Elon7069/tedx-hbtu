import { NextRequest, NextResponse } from 'next/server';
import { supabaseAdmin } from '@/lib/supabase/server';
import { getOptionalUser } from '@/lib/auth/middleware';

export async function GET(request: NextRequest) {
  try {
    const user = await getOptionalUser(request);
    const { searchParams } = new URL(request.url);
    
    const page = Math.max(1, parseInt(searchParams.get('page') || '1'));
    const limit = Math.min(50, Math.max(1, parseInt(searchParams.get('limit') || '20')));
    const role = searchParams.get('role') as 'CLIENT' | 'FREELANCER' | 'ADMIN' | null;
    const skills = searchParams.get('skills');
    const search = searchParams.get('search');
    
    const offset = (page - 1) * limit;

    let query = supabaseAdmin
      .from('users')
      .select(`
        id,
        name,
        email,
        role,
        avatar_url,
        bio,
        skills,
        hourly_rate,
        location,
        rating,
        total_jobs_completed,
        profile_completed,
        created_at
      `, { count: 'exact' })
      .eq('is_active', true)
      .range(offset, offset + limit - 1)
      .order('created_at', { ascending: false });

    // Apply filters
    if (role) {
      query = query.eq('role', role);
    }

    if (skills) {
      const skillsArray = skills.split(',').map(s => s.trim());
      query = query.overlaps('skills', skillsArray);
    }

    if (search) {
      query = query.or(`name.ilike.%${search}%,bio.ilike.%${search}%`);
    }

    const { data: users, error, count } = await query;

    if (error) {
      console.error('Users query error:', error);
      return NextResponse.json(
        { error: 'Failed to fetch users' },
        { status: 500 }
      );
    }

    // Hide email for non-authenticated users or other users
    const sanitizedUsers = users?.map(u => {
      if (!user || (user.id !== u.id && user.role !== 'ADMIN')) {
        const { email, ...publicUser } = u;
        return publicUser;
      }
      return u;
    });

    return NextResponse.json({
      users: sanitizedUsers || [],
      pagination: {
        page,
        limit,
        total: count || 0,
        totalPages: Math.ceil((count || 0) / limit),
      },
    });
  } catch (error) {
    console.error('Get users error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}