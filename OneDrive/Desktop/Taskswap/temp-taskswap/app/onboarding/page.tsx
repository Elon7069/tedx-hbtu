'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/contexts/AuthContext'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Progress } from '@/components/ui/progress'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { 
  User, 
  Briefcase, 
  Users, 
  Camera, 
  MapPin, 
  Globe, 
  Star,
  CheckCircle,
  ChevronRight,
  ArrowRight
} from 'lucide-react'

export default function OnboardingPage() {
  const { currentUser, updateUserProfile, loading } = useAuth()
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState({
    userType: '',
    fullName: '',
    location: '',
    bio: '',
    skills: [] as string[],
    experience: '',
    hourlyRate: '',
    availability: '',
    portfolio: '',
    profileImage: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)

  const totalSteps = 4
  const progress = (currentStep / totalSteps) * 100

  useEffect(() => {
    if (!loading && !currentUser) {
      router.push('/')
      return
    }

    // Pre-fill user data if available
    if (currentUser) {
      setFormData(prev => ({
        ...prev,
        fullName: currentUser.displayName || '',
        userType: currentUser.user_metadata?.role || ''
      }))
    }
  }, [currentUser, loading, router])

  const handleNext = () => {
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = async () => {
    try {
      setIsSubmitting(true)
      
      // Update user profile with onboarding data
      await updateUserProfile({
        role: formData.userType,
        full_name: formData.fullName,
        location: formData.location,
        bio: formData.bio,
        skills: formData.skills,
        experience: formData.experience,
        hourly_rate: formData.hourlyRate,
        availability: formData.availability,
        portfolio: formData.portfolio,
        onboarding_completed: true
      })

      // Redirect based on user type
      if (formData.userType === 'freelancer') {
        router.push('/dashboard')
      } else {
        router.push('/dashboard')
      }
    } catch (error) {
      console.error('Onboarding submission error:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const addSkill = (skill: string) => {
    if (skill && !formData.skills.includes(skill)) {
      setFormData(prev => ({
        ...prev,
        skills: [...prev.skills, skill]
      }))
    }
  }

  const removeSkill = (skill: string) => {
    setFormData(prev => ({
      ...prev,
      skills: prev.skills.filter(s => s !== skill)
    }))
  }

  const suggestedSkills = [
    'JavaScript', 'React', 'Node.js', 'Python', 'UI/UX Design', 
    'Graphic Design', 'Content Writing', 'Digital Marketing', 'SEO',
    'WordPress', 'Figma', 'Adobe Creative Suite', 'TypeScript'
  ]

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background py-8 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Welcome to TaskSwap! 🎉
          </h1>
          <p className="text-muted-foreground mb-6">
            Let's set up your profile to get you started
          </p>
          <Progress value={progress} className="w-full max-w-md mx-auto" />
          <p className="text-sm text-muted-foreground mt-2">
            Step {currentStep} of {totalSteps}
          </p>
        </div>

        <Card className="w-full">
          <CardHeader>
            <CardTitle className="flex items-center">
              {currentStep === 1 && <Users className="mr-2 h-5 w-5" />}
              {currentStep === 2 && <User className="mr-2 h-5 w-5" />}
              {currentStep === 3 && <Briefcase className="mr-2 h-5 w-5" />}
              {currentStep === 4 && <CheckCircle className="mr-2 h-5 w-5" />}
              {currentStep === 1 && "Choose Your Role"}
              {currentStep === 2 && "Personal Information"}
              {currentStep === 3 && "Professional Details"}
              {currentStep === 4 && "Review & Complete"}
            </CardTitle>
            <CardDescription>
              {currentStep === 1 && "Are you looking to hire talent or offer your services?"}
              {currentStep === 2 && "Tell us a bit about yourself"}
              {currentStep === 3 && "Share your professional background"}
              {currentStep === 4 && "Review your information and complete setup"}
            </CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Step 1: User Type Selection */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div 
                    className={`border rounded-lg p-6 cursor-pointer transition-all hover:shadow-md ${
                      formData.userType === 'freelancer' 
                        ? 'border-primary bg-primary/5 shadow-md' 
                        : 'border-border hover:border-border/80'
                    }`}
                    onClick={() => setFormData(prev => ({ ...prev, userType: 'freelancer' }))}
                  >
                    <div className="text-center">
                      <Briefcase className="h-8 w-8 text-primary mx-auto mb-3" />
                      <h3 className="font-semibold text-lg mb-2">Freelancer</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        I want to offer my services and work on projects
                      </p>
                      {formData.userType === 'freelancer' && (
                        <Badge className="bg-primary">Selected</Badge>
                      )}
                    </div>
                  </div>
                  
                  <div 
                    className={`border rounded-lg p-6 cursor-pointer transition-all hover:shadow-md ${
                      formData.userType === 'client' 
                        ? 'border-primary bg-primary/5 shadow-md' 
                        : 'border-border hover:border-border/80'
                    }`}
                    onClick={() => setFormData(prev => ({ ...prev, userType: 'client' }))}
                  >
                    <div className="text-center">
                      <Users className="h-8 w-8 text-primary mx-auto mb-3" />
                      <h3 className="font-semibold text-lg mb-2">Client</h3>
                      <p className="text-sm text-muted-foreground mb-3">
                        I want to hire freelancers for my projects
                      </p>
                      {formData.userType === 'client' && (
                        <Badge className="bg-primary">Selected</Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Personal Information */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <Label htmlFor="fullName">Full Name</Label>
                    <Input
                      id="fullName"
                      value={formData.fullName}
                      onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                      placeholder="Enter your full name"
                    />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="location">Location</Label>
                  <Input
                    id="location"
                    value={formData.location}
                    onChange={(e) => setFormData(prev => ({ ...prev, location: e.target.value }))}
                    placeholder="City, Country"
                  />
                </div>

                <div>
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    value={formData.bio}
                    onChange={(e) => setFormData(prev => ({ ...prev, bio: e.target.value }))}
                    placeholder={
                      formData.userType === 'freelancer' 
                        ? "Tell potential clients about your background and expertise..."
                        : "Tell freelancers about your company and projects..."
                    }
                    rows={4}
                  />
                </div>
              </div>
            )}

            {/* Step 3: Professional Details */}
            {currentStep === 3 && (
              <div className="space-y-4">
                {formData.userType === 'freelancer' ? (
                  <>
                    <div>
                      <Label>Skills</Label>
                      <div className="space-y-2">
                        <div className="flex flex-wrap gap-2 mb-2">
                          {formData.skills.map((skill) => (
                            <Badge 
                              key={skill} 
                              variant="secondary" 
                              className="cursor-pointer"
                              onClick={() => removeSkill(skill)}
                            >
                              {skill} ×
                            </Badge>
                          ))}
                        </div>
                        <div className="flex flex-wrap gap-2">
                          {suggestedSkills.filter(skill => !formData.skills.includes(skill)).map((skill) => (
                            <Badge 
                              key={skill} 
                              variant="outline" 
                              className="cursor-pointer hover:bg-primary hover:text-primary-foreground"
                              onClick={() => addSkill(skill)}
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="experience">Experience Level</Label>
                      <Select onValueChange={(value) => setFormData(prev => ({ ...prev, experience: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your experience level" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="beginner">Beginner (0-2 years)</SelectItem>
                          <SelectItem value="intermediate">Intermediate (2-5 years)</SelectItem>
                          <SelectItem value="expert">Expert (5+ years)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="hourlyRate">Hourly Rate (USD)</Label>
                      <Input
                        id="hourlyRate"
                        type="number"
                        value={formData.hourlyRate}
                        onChange={(e) => setFormData(prev => ({ ...prev, hourlyRate: e.target.value }))}
                        placeholder="25"
                      />
                    </div>
                  </>
                ) : (
                  <>
                    <div>
                      <Label htmlFor="companySize">Company Size</Label>
                      <Select onValueChange={(value) => setFormData(prev => ({ ...prev, experience: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your company size" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="individual">Individual</SelectItem>
                          <SelectItem value="small">Small (2-10 employees)</SelectItem>
                          <SelectItem value="medium">Medium (11-50 employees)</SelectItem>
                          <SelectItem value="large">Large (50+ employees)</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>

                    <div>
                      <Label htmlFor="projectBudget">Typical Project Budget</Label>
                      <Select onValueChange={(value) => setFormData(prev => ({ ...prev, hourlyRate: value }))}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select your typical budget range" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="500">$500 - $1,000</SelectItem>
                          <SelectItem value="1000">$1,000 - $5,000</SelectItem>
                          <SelectItem value="5000">$5,000 - $10,000</SelectItem>
                          <SelectItem value="10000">$10,000+</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </>
                )}

                <div>
                  <Label htmlFor="availability">Availability</Label>
                  <Select onValueChange={(value) => setFormData(prev => ({ ...prev, availability: value }))}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select your availability" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="full-time">Full-time</SelectItem>
                      <SelectItem value="part-time">Part-time</SelectItem>
                      <SelectItem value="project-based">Project-based</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            )}

            {/* Step 4: Review */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <div className="bg-muted/50 rounded-lg p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Role:</span>
                    <Badge className="capitalize">{formData.userType}</Badge>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Name:</span>
                    <span>{formData.fullName}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-medium">Location:</span>
                    <span>{formData.location || 'Not specified'}</span>
                  </div>
                  {formData.skills.length > 0 && (
                    <div>
                      <span className="font-medium">Skills:</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {formData.skills.map((skill) => (
                          <Badge key={skill} variant="outline" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex justify-between pt-6">
              <Button
                variant="outline"
                onClick={handleBack}
                disabled={currentStep === 1}
              >
                Back
              </Button>

              <div className="flex space-x-2">
                {currentStep < totalSteps ? (
                  <Button
                    onClick={handleNext}
                    disabled={
                      (currentStep === 1 && !formData.userType) ||
                      (currentStep === 2 && !formData.fullName)
                    }
                  >
                    Next
                    <ChevronRight className="ml-1 h-4 w-4" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="bg-primary"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-foreground mr-2"></div>
                        Completing Setup...
                      </>
                    ) : (
                      <>
                        Complete Setup
                        <ArrowRight className="ml-1 h-4 w-4" />
                      </>
                    )}
                  </Button>
                )}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}