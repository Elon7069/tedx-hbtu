import { NextRequest, NextResponse } from 'next/server';
import { verifyFirebaseToken } from '@/lib/firebase/admin';
import { supabaseAdmin } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const { idToken } = await request.json();
    
    if (!idToken) {
      return NextResponse.json(
        { error: 'Firebase ID token is required' },
        { status: 400 }
      );
    }

    // Verify Firebase token
    const firebaseUser = await verifyFirebaseToken(idToken);
    
    // Check if user exists in our database
    let { data: user, error: fetchError } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('firebase_uid', firebaseUser.uid)
      .single();

    if (fetchError && fetchError.code !== 'PGRST116') { // PGRST116 = no rows returned
      console.error('Database fetch error:', fetchError);
      return NextResponse.json(
        { error: 'Database error' },
        { status: 500 }
      );
    }

    // If user doesn't exist, create new user
    if (!user) {
      const { data: newUser, error: createError } = await supabaseAdmin
        .from('users')
        .insert({
          firebase_uid: firebaseUser.uid,
          email: firebaseUser.email!,
          name: firebaseUser.name || firebaseUser.email!.split('@')[0],
          role: 'FREELANCER', // Default role
          email_verified: firebaseUser.emailVerified || false,
          avatar_url: firebaseUser.picture || null,
        })
        .select()
        .single();

      if (createError) {
        console.error('User creation error:', createError);
        return NextResponse.json(
          { error: 'Failed to create user' },
          { status: 500 }
        );
      }

      user = newUser;
    } else {
      // Update last login and sync Firebase data
      const { error: updateError } = await supabaseAdmin
        .from('users')
        .update({
          email: firebaseUser.email!,
          name: firebaseUser.name || user.name,
          email_verified: firebaseUser.emailVerified || user.email_verified,
          avatar_url: firebaseUser.picture || user.avatar_url,
          updated_at: new Date().toISOString(),
        })
        .eq('id', user.id);

      if (updateError) {
        console.error('User update error:', updateError);
      }
    }

    // Return user data (excluding sensitive info)
    const { firebase_uid, created_at, updated_at, ...sanitizedUser } = user;
    
    return NextResponse.json({
      user: sanitizedUser,
      message: 'Login successful'
    });
  } catch (error) {
    console.error('Login error:', error);
    return NextResponse.json(
      { error: 'Authentication failed' },
      { status: 401 }
    );
  }
}