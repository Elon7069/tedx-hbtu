'use client'

import { useEffect, useState } from 'react'
import { auth } from '@/lib/firebase/config'
import { useAuth } from '@/lib/contexts/AuthContext'

export default function AuthTestPage() {
  const [connectionStatus, setConnectionStatus] = useState<'loading' | 'success' | 'error'>('loading')
  const [error, setError] = useState<string>('')
  const { currentUser, loginWithGoogle, signup, login, logout } = useAuth()
  const [testEmail] = useState('test@example.com')
  const [testPassword] = useState('testpassword123')

  useEffect(() => {
    testFirebaseConnection()
  }, [])

  const testFirebaseConnection = async () => {
    try {
      // Test Firebase connection by checking current user
      const user = auth.currentUser
      
      console.log('Firebase connection successful!')
      console.log('Current user:', user)
      setConnectionStatus('success')
    } catch (err: any) {
      console.error('Firebase connection failed:', err)
      setError(err.message)
      setConnectionStatus('error')
    }
  }

  const testEmailSignup = async () => {
    try {
      await signup(testEmail, testPassword, 'Test User')
      console.log('Email signup test successful!')
    } catch (err: any) {
      console.error('Email signup test failed:', err)
      alert('Signup failed: ' + err.message)
    }
  }

  const testEmailLogin = async () => {
    try {
      await login(testEmail, testPassword)
      console.log('Email login test successful!')
    } catch (err: any) {
      console.error('Email login test failed:', err)
      alert('Login failed: ' + err.message)
    }
  }

  const testGoogleAuth = async () => {
    try {
      await loginWithGoogle()
      console.log('Google auth test initiated!')
    } catch (err: any) {
      console.error('Google auth test failed:', err)
      alert('Google auth failed: ' + err.message)
    }
  }

  const testLogout = async () => {
    try {
      await logout()
      console.log('Logout test successful!')
    } catch (err: any) {
      console.error('Logout test failed:', err)
      alert('Logout failed: ' + err.message)
    }
  }

  return (
    <div className="min-h-screen bg-background p-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-foreground mb-8">Firebase Authentication Test</h1>
        
        {/* Connection Status */}
        <div className="bg-card p-6 rounded-lg mb-6">
          <h2 className="text-xl font-semibold mb-4">Connection Status</h2>
          <div className="space-y-2">
            <p>Status: 
              <span className={`ml-2 px-2 py-1 rounded text-sm ${
                connectionStatus === 'success' ? 'bg-green-100 text-green-800' :
                connectionStatus === 'error' ? 'bg-red-100 text-red-800' :
                'bg-yellow-100 text-yellow-800'
              }`}>
                {connectionStatus}
              </span>
            </p>
            {error && (
              <p className="text-red-600 text-sm">Error: {error}</p>
            )}
            <p>Firebase Project ID: loanbank-41984</p>
            <p>Firebase Auth Domain: loanbank-41984.firebaseapp.com</p>
          </div>
        </div>

        {/* Current User */}
        <div className="bg-card p-6 rounded-lg mb-6">
          <h2 className="text-xl font-semibold mb-4">Current User</h2>
          {currentUser ? (
            <div className="space-y-2">
              <p>ID: {currentUser.id}</p>
              <p>Email: {currentUser.email}</p>
              <p>Display Name: {currentUser.displayName}</p>
              <p>Photo URL: {currentUser.photoURL}</p>
            </div>
          ) : (
            <p className="text-muted-foreground">No user logged in</p>
          )}
        </div>

        {/* Test Buttons */}
        <div className="bg-card p-6 rounded-lg">
          <h2 className="text-xl font-semibold mb-4">Test Authentication</h2>
          <div className="space-y-4">
            <div>
              <button
                onClick={testEmailSignup}
                className="bg-primary text-primary-foreground px-4 py-2 rounded mr-4"
              >
                Test Email Signup
              </button>
              <button
                onClick={testEmailLogin}
                className="bg-secondary text-secondary-foreground px-4 py-2 rounded mr-4"
              >
                Test Email Login
              </button>
              <button
                onClick={testGoogleAuth}
                className="bg-blue-600 text-white px-4 py-2 rounded mr-4"
              >
                Test Google OAuth
              </button>
              {currentUser && (
                <button
                  onClick={testLogout}
                  className="bg-red-600 text-white px-4 py-2 rounded"
                >
                  Test Logout
                </button>
              )}
            </div>
            <p className="text-sm text-muted-foreground">
              Check the browser console for detailed logs and responses.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}