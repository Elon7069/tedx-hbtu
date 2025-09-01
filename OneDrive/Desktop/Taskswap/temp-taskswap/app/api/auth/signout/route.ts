import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    // For Firebase Auth, signout is handled on the client side
    // This endpoint exists for consistency and can be used for:
    // - Logging signout events
    // - Invalidating custom sessions if needed
    // - Analytics tracking
    
    // Note: Firebase tokens are stateless JWTs, so we can't invalidate them server-side
    // The client must call Firebase signOut() to clear the session
    
    return NextResponse.json({
      message: 'Signout successful'
    });
  } catch (error) {
    console.error('Signout error:', error);
    return NextResponse.json(
      { error: 'Signout failed' },
      { status: 500 }
    );
  }
}