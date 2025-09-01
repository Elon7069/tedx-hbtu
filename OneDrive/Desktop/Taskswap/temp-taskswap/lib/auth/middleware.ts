import { NextRequest } from 'next/server';
import { verifyFirebaseToken } from '@/lib/firebase/admin';
import { supabaseAdmin } from '@/lib/supabase/server';
import { Database } from '@/lib/supabase/types';

export interface AuthenticatedUser {
  id: string;
  firebaseUid: string;
  email: string;
  name: string;
  role: 'CLIENT' | 'FREELANCER' | 'ADMIN';
  isActive: boolean;
  emailVerified: boolean;
}

export class AuthError extends Error {
  constructor(message: string, public statusCode: number = 401) {
    super(message);
    this.name = 'AuthError';
  }
}

/**
 * Authenticate request using Firebase JWT token
 */
export async function authenticateRequest(request: NextRequest): Promise<AuthenticatedUser> {
  const authHeader = request.headers.get('authorization');
  
  if (!authHeader?.startsWith('Bearer ')) {
    throw new AuthError('Missing or invalid authorization header', 401);
  }

  const token = authHeader.slice(7);
  
  try {
    // Verify Firebase token
    const firebaseUser = await verifyFirebaseToken(token);
    
    if (!firebaseUser.uid || !firebaseUser.email) {
      throw new AuthError('Invalid token payload', 401);
    }

    // Get user from database
    const { data: user, error } = await supabaseAdmin
      .from('users')
      .select('*')
      .eq('firebase_uid', firebaseUser.uid)
      .eq('is_active', true)
      .single();

    if (error || !user) {
      throw new AuthError('User not found or inactive', 404);
    }

    return {
      id: user.id,
      firebaseUid: user.firebase_uid,
      email: user.email,
      name: user.name,
      role: user.role,
      isActive: user.is_active,
      emailVerified: user.email_verified,
    };
  } catch (error) {
    if (error instanceof AuthError) {
      throw error;
    }
    
    console.error('Authentication error:', error);
    throw new AuthError('Authentication failed', 401);
  }
}

/**
 * Check if user has required role
 */
export function requireRole(user: AuthenticatedUser, allowedRoles: string[]) {
  if (!allowedRoles.includes(user.role)) {
    throw new AuthError(`Insufficient permissions. Required roles: ${allowedRoles.join(', ')}`, 403);
  }
}

/**
 * Check if user owns resource or has admin role
 */
export function requireOwnership(user: AuthenticatedUser, resourceUserId: string) {
  if (user.id !== resourceUserId && user.role !== 'ADMIN') {
    throw new AuthError('Access denied. You can only access your own resources', 403);
  }
}

/**
 * Wrapper for API route handlers with authentication
 */
export function withAuth(handler: (request: NextRequest, user: AuthenticatedUser, ...args: any[]) => Promise<Response>) {
  return async (request: NextRequest, ...args: any[]) => {
    try {
      const user = await authenticateRequest(request);
      return await handler(request, user, ...args);
    } catch (error) {
      if (error instanceof AuthError) {
        return new Response(
          JSON.stringify({ error: error.message }),
          { status: error.statusCode, headers: { 'Content-Type': 'application/json' } }
        );
      }
      
      console.error('Unexpected error in withAuth:', error);
      return new Response(
        JSON.stringify({ error: 'Internal server error' }),
        { status: 500, headers: { 'Content-Type': 'application/json' } }
      );
    }
  };
}

/**
 * Get optional user from request (for public endpoints that can work with or without auth)
 */
export async function getOptionalUser(request: NextRequest): Promise<AuthenticatedUser | null> {
  try {
    return await authenticateRequest(request);
  } catch {
    return null;
  }
}

// Development mode helper - creates a mock user for testing
export function createMockUser(): AuthenticatedUser {
  return {
    id: 'test-user-id',
    firebaseUid: 'test-firebase-uid', 
    email: 'test@example.com',
    name: 'Test User',
    role: 'CLIENT',
    isActive: true,
    emailVerified: true,
  };
}