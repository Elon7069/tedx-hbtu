'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import toast from 'react-hot-toast'
import { auth } from '@/lib/firebase/config'
import { 
  onAuthStateChanged, 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
  sendPasswordResetEmail,
  updateProfile,
  User as FirebaseUser
} from 'firebase/auth'

interface User {
  id: string
  email: string | null
  displayName: string | null
  photoURL: string | null
  user_metadata?: any
}

interface AuthContextType {
  currentUser: User | null
  userProfile: any
  loading: boolean
  signup: (email: string, password: string, name: string, userType?: string) => Promise<any>
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  loginWithGoogle: (workType?: string, userRole?: string) => Promise<any>
  resetPassword: (email: string) => Promise<void>
  updateUserProfile: (updates: any) => Promise<void>
}

const AuthContext = createContext<AuthContextType>({} as AuthContextType)

export const useAuth = () => {
  return useContext(AuthContext)
}

export function AuthContextProvider({ children }: { children: React.ReactNode }) {
  const [currentUser, setCurrentUser] = useState<User | null>(null)
  const [userProfile, setUserProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setCurrentUser(transformFirebaseUser(user))
      } else {
        setCurrentUser(null)
      }
      setLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const transformFirebaseUser = (user: FirebaseUser): User => ({
    id: user.uid,
    email: user.email,
    displayName: user.displayName,
    photoURL: user.photoURL,
    user_metadata: null
  })

  async function signup(email: string, password: string, name: string, userType?: string) {
    try {
      setLoading(true)
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      
      // Update profile with display name
      if (userCredential.user) {
        await updateProfile(userCredential.user, {
          displayName: name
        })
        
        toast.success('Account created successfully!')
        return {
          user: transformFirebaseUser(userCredential.user),
          needsProfileCompletion: true
        }
      }
    } catch (error: any) {
      console.error('Signup error:', error)
      toast.error(error.message || 'Failed to create account')
      throw error
    } finally {
      setLoading(false)
    }
  }

  async function login(email: string, password: string) {
    try {
      setLoading(true)
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      
      if (userCredential.user) {
        toast.success('Logged in successfully!')
        return userCredential.user
      }
    } catch (error: any) {
      console.error('Login error:', error)
      toast.error(error.message || 'Failed to log in')
      throw error
    } finally {
      setLoading(false)
    }
  }

  async function logout() {
    try {
      setLoading(true)
      await signOut(auth)
      
      setCurrentUser(null)
      setUserProfile(null)
      toast.success('Logged out successfully')
    } catch (error: any) {
      console.error('Logout error:', error)
      toast.error(error.message || 'Failed to log out')
      throw error
    } finally {
      setLoading(false)
    }
  }

  async function loginWithGoogle(workType = 'online', userRole?: string) {
    try {
      setLoading(true)
      const provider = new GoogleAuthProvider()
      
      const result = await signInWithPopup(auth, provider)
      
      if (result.user) {
        toast.success('Logged in with Google successfully!')
        return {
          user: transformFirebaseUser(result.user),
          needsProfileCompletion: false
        }
      }
    } catch (error: any) {
      console.error('Google login error:', error)
      toast.error(error.message || 'Failed to sign in with Google')
      throw error
    } finally {
      setLoading(false)
    }
  }

  async function resetPassword(email: string) {
    try {
      await sendPasswordResetEmail(auth, email)
      toast.success('Password reset email sent! Check your inbox.')
    } catch (error: any) {
      console.error('Reset password error:', error)
      toast.error(error.message || 'Failed to send reset email')
      throw error
    }
  }

  async function updateUserProfile(updates: any) {
    if (!currentUser || !auth.currentUser) return
    
    try {
      await updateProfile(auth.currentUser, {
        displayName: updates.displayName || auth.currentUser.displayName,
        photoURL: updates.photoURL || auth.currentUser.photoURL
      })
      
      setUserProfile((prev: any) => ({ ...prev, ...updates }))
      toast.success('Profile updated successfully!')
    } catch (error: any) {
      console.error('Profile update error:', error)
      toast.error(error.message || 'Failed to update profile')
      throw error
    }
  }

  const value = {
    currentUser,
    userProfile,
    loading,
    signup,
    login,
    logout,
    loginWithGoogle,
    resetPassword,
    updateUserProfile
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}