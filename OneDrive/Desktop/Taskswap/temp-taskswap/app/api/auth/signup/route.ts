import { NextRequest, NextResponse } from 'next/server';
import { verifyFirebaseToken } from '@/lib/firebase/admin';
import { supabaseAdmin } from '@/lib/supabase/server';
import { z } from 'zod';

const signupSchema = z.object({
  idToken: z.string().min(1),
  role: z.enum(['CLIENT', 'FREELANCER']).default('FREELANCER'),
  name: z.string().min(2).max(100).optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { idToken, role, name } = signupSchema.parse(body);

    // Verify Firebase token
    const firebaseUser = await verifyFirebaseToken(idToken);
    
    // Check if user already exists
    const { data: existingUser } = await supabaseAdmin
      .from('users')
      .select('id')
      .eq('firebase_uid', firebaseUser.uid)
      .single();

    if (existingUser) {
      return NextResponse.json(
        { error: 'User already exists. Please use login instead.' },
        { status: 409 }
      );
    }

    // Create new user
    const { data: user, error: createError } = await supabaseAdmin
      .from('users')
      .insert({
        firebase_uid: firebaseUser.uid,
        email: firebaseUser.email!,
        name: name || firebaseUser.name || firebaseUser.email!.split('@')[0],
        role,
        email_verified: firebaseUser.emailVerified || false,
        avatar_url: firebaseUser.picture || null,
        profile_completed: false,
      })
      .select()
      .single();

    if (createError) {
      console.error('User creation error:', createError);
      return NextResponse.json(
        { error: 'Failed to create user account' },
        { status: 500 }
      );
    }

    // Return user data (excluding sensitive info)
    const { firebase_uid, created_at, updated_at, ...sanitizedUser } = user;
    
    return NextResponse.json({
      user: sanitizedUser,
      message: 'Account created successfully'
    }, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        { error: 'Validation failed', details: error.issues },
        { status: 400 }
      );
    }

    console.error('Signup error:', error);
    return NextResponse.json(
      { error: 'Account creation failed' },
      { status: 500 }
    );
  }
}