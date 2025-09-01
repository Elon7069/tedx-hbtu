'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/components/ui/tabs'
import { 
  Mail, 
  Lock, 
  User, 
  Briefcase, 
  Users, 
  Eye, 
  EyeOff,
  Chrome
} from 'lucide-react'

interface AuthModalProps {
  trigger: React.ReactNode
  defaultTab?: 'login' | 'signup'
  onClose?: () => void
}

export default function AuthModal({ trigger, defaultTab = 'login', onClose }: AuthModalProps) {
  const { login, signup, loginWithGoogle } = useAuth()
  const [showPassword, setShowPassword] = useState(false)
  const [userType, setUserType] = useState<'client' | 'freelancer'>('freelancer')
  const [isLoading, setIsLoading] = useState(false)
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()

  const handleGoogleAuth = async () => {
    try {
      setIsLoading(true)
      const result = await loginWithGoogle('online', userType)
      
      // Google OAuth will redirect automatically, so we don't need to handle it here
      if (result) {
        setIsOpen(false)
        onClose?.()
      }
    } catch (error) {
      console.error('Google auth error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleEmailAuth = async (type: 'login' | 'signup', formData: FormData) => {
    try {
      setIsLoading(true)
      
      if (type === 'login') {
        const email = formData.get('email') as string
        const password = formData.get('password') as string
        const user = await login(email, password)
        
        if (user) {
          // Close modal
          setIsOpen(false)
          onClose?.()
          
          // Check if user has completed onboarding
          const hasCompletedOnboarding = user.user_metadata?.onboarding_completed
          
          if (hasCompletedOnboarding) {
            router.push('/dashboard')
          } else {
            router.push('/onboarding')
          }
        }
        
      } else {
        const email = formData.get('email') as string
        const password = formData.get('password') as string
        const firstName = formData.get('firstName') as string
        const lastName = formData.get('lastName') as string
        const fullName = `${firstName} ${lastName}`.trim()
        
        const result = await signup(email, password, fullName, userType)
        
        if (result) {
          // Close modal and redirect to onboarding for signup
          setIsOpen(false)
          onClose?.()
          router.push('/onboarding')
        }
      }
    } catch (error) {
      console.error(`${type} error:`, error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild onClick={() => setIsOpen(true)}>
        {trigger}
      </DialogTrigger>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-center text-2xl">Welcome to TaskSwap</DialogTitle>
          <DialogDescription className="text-center">
            Join the AI-powered freelancing platform
          </DialogDescription>
        </DialogHeader>

        <Tabs defaultValue={defaultTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Log In</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>

          <TabsContent value="login" className="space-y-6 mt-6">
            {/* User Type Selection for Login */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">I want to</Label>
              <div className="grid grid-cols-2 gap-3">
                <Button
                  variant={userType === 'freelancer' ? 'default' : 'outline'}
                  className="h-12"
                  onClick={() => setUserType('freelancer')}
                >
                  <Briefcase className="mr-2 h-4 w-4" />
                  Find Work
                </Button>
                <Button
                  variant={userType === 'client' ? 'default' : 'outline'}
                  className="h-12"
                  onClick={() => setUserType('client')}
                >
                  <Users className="mr-2 h-4 w-4" />
                  Hire Talent
                </Button>
              </div>
            </div>

            {/* Google Login */}
            <Button
              variant="outline"
              className="w-full h-12 bg-background"
              onClick={handleGoogleAuth}
              disabled={isLoading}
            >
              <Chrome className="mr-2 h-5 w-5 text-blue-500" />
              Continue with Google
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator className="w-full" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Or continue with email
                </span>
              </div>
            </div>

            {/* Email Login Form */}
            <form onSubmit={(e) => {
              e.preventDefault()
              const formData = new FormData(e.currentTarget)
              handleEmailAuth('login', formData)
            }} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="login-email"
                    name="email"
                    type="email" 
                    placeholder="Enter your email"
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="login-password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="login-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Enter your password"
                    className="pl-10 pr-10"
                    required
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>
              </div>

              <Button 
                type="submit"
                className="w-full h-12" 
                disabled={isLoading}
              >
                {isLoading ? 'Signing in...' : 'Sign In'}
              </Button>
            </form>

            <div className="text-center">
              <Button variant="link" className="text-sm text-muted-foreground p-0">
                Forgot your password?
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="signup" className="space-y-6 mt-6">
            {/* User Type Selection for Signup */}
            <div className="space-y-3">
              <Label className="text-sm font-medium">Join as a</Label>
              <div className="grid grid-cols-2 gap-3">
                <div 
                  className={`border rounded-lg p-4 cursor-pointer transition-all ${
                    userType === 'freelancer' 
                      ? 'border-primary bg-primary/5' 
                      : 'border-border hover:border-border/80'
                  }`}
                  onClick={() => setUserType('freelancer')}
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <Briefcase className="h-5 w-5 text-primary" />
                    <span className="font-medium">Freelancer</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    I want to work on projects and earn money
                  </p>
                  {userType === 'freelancer' && (
                    <Badge className="mt-2" variant="default">Selected</Badge>
                  )}
                </div>
                
                <div 
                  className={`border rounded-lg p-4 cursor-pointer transition-all ${
                    userType === 'client' 
                      ? 'border-primary bg-primary/5' 
                      : 'border-border hover:border-border/80'
                  }`}
                  onClick={() => setUserType('client')}
                >
                  <div className="flex items-center space-x-2 mb-2">
                    <Users className="h-5 w-5 text-primary" />
                    <span className="font-medium">Client</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    I want to hire freelancers for my projects
                  </p>
                  {userType === 'client' && (
                    <Badge className="mt-2" variant="default">Selected</Badge>
                  )}
                </div>
              </div>
            </div>

            {/* Google Signup */}
            <Button
              variant="outline"
              className="w-full h-12 bg-background"
              onClick={handleGoogleAuth}
              disabled={isLoading}
            >
              <Chrome className="mr-2 h-5 w-5 text-blue-500" />
              Continue with Google
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <Separator className="w-full" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-background px-2 text-muted-foreground">
                  Or sign up with email
                </span>
              </div>
            </div>

            {/* Email Signup Form */}
            <form onSubmit={(e) => {
              e.preventDefault()
              const formData = new FormData(e.currentTarget)
              handleEmailAuth('signup', formData)
            }} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="first-name">First Name</Label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      id="first-name"
                      name="firstName"
                      placeholder="First name"
                      className="pl-10"
                      required
                    />
                  </div>
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="last-name">Last Name</Label>
                  <Input 
                    id="last-name"
                    name="lastName"
                    placeholder="Last name"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-email">Email</Label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="signup-email"
                    name="email"
                    type="email" 
                    placeholder="Enter your email"
                    className="pl-10"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="signup-password">Password</Label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input 
                    id="signup-password"
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Create a password"
                    className="pl-10 pr-10"
                    required
                    minLength={6}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeOff className="h-4 w-4 text-muted-foreground" />
                    ) : (
                      <Eye className="h-4 w-4 text-muted-foreground" />
                    )}
                  </Button>
                </div>
              </div>

              <Button 
                type="submit"
                className="w-full h-12" 
                disabled={isLoading}
              >
                {isLoading ? 'Creating account...' : 'Create Account'}
              </Button>
            </form>

            <p className="text-xs text-muted-foreground text-center leading-relaxed">
              By signing up, you agree to our{' '}
              <Button variant="link" className="p-0 h-auto text-xs">
                Terms of Service
              </Button>{' '}
              and{' '}
              <Button variant="link" className="p-0 h-auto text-xs">
                Privacy Policy
              </Button>
            </p>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}