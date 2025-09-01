import { NextRequest, NextResponse } from 'next/server';
import { withAuth, requireOwnership, requireRole, getOptionalUser } from '@/lib/auth/middleware';
import { supabaseAdmin } from '@/lib/supabase/server';
import { updateUserProfileSchema, changeUserRoleSchema } from '@/lib/validations';
import { z } from 'zod';

// GET /api/users/[id] - Get user profile
export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const currentUser = await getOptionalUser(request);
    const userId = params.id;

    const { data: user, error } = await supabaseAdmin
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
        phone,
        rating,
        total_jobs_completed,
        total_earned,
        total_spent,
        profile_completed,
        email_verified,
        created_at
      `)
      .eq('id', userId)
      .eq('is_active', true)
      .single();

    if (error || !user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      );
    }

    // Hide sensitive data for non-owners
    if (!currentUser || (currentUser.id !== userId && currentUser.role !== 'ADMIN')) {
      const { email, phone, total_earned, total_spent, email_verified, ...publicUser } = user;
      return NextResponse.json({ user: publicUser });
    }

    return NextResponse.json({ user });
  } catch (error) {
    console.error('Get user error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}

// PATCH /api/users/[id] - Update user profile
export const PATCH = withAuth(async (request: NextRequest, currentUser, { params }: { params: { id: string } }) => {
  try {
    const userId = params.id;
    requireOwnership(currentUser, userId);

    const body = await request.json();
    const validatedData = updateUserProfileSchema.parse(body);

    const { data: updatedUser, error } = await supabaseAdmin
      .from('users')
      .update({
        ...validatedData,
        updated_at: new Date().toISOString(),
        // Mark profile as completed if key fields are filled
        profile_completed: validatedData.bio || validatedData.skills?.length ? true : undefined,
      })
      .eq('id', userId)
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
        phone,
        rating,
        total_jobs_completed,
        total_earned,
        total_spent,
        profile_completed,
        email_verified,
        created_at,
        updated_at
      `)
      .single();

    if (error) {
      console.error('Update user error:', error);
      return NextResponse.json(
        { error: 'Failed to update profile' },
        { status: 500 }
      );
    }

    return NextResponse.json({ user: updatedUser });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.issues },
        { status: 400 }
      );
    }

    console.error('Update user error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
});

// DELETE /api/users/[id] - Deactivate user account
export const DELETE = withAuth(async (request: NextRequest, currentUser, { params }: { params: { id: string } }) => {
  try {
    const userId = params.id;
    requireOwnership(currentUser, userId);

    const { error } = await supabaseAdmin
      .from('users')
      .update({
        is_active: false,
        updated_at: new Date().toISOString(),
      })
      .eq('id', userId);

    if (error) {
      console.error('Deactivate user error:', error);
      return NextResponse.json(
        { error: 'Failed to deactivate account' },
        { status: 500 }
      );
    }

    return NextResponse.json({ message: 'Account deactivated successfully' });
  } catch (error) {
    console.error('Delete user error:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
});