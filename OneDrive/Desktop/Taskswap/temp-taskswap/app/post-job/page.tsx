'use client'

import { useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/contexts/AuthContext'
import MultiStepJobForm from '@/components/forms/MultiStepJobForm'
import { jobsApi } from '@/lib/api/client'
import toast from 'react-hot-toast'

interface FormData {
  title: string
  description: string
  category: string
  budgetType: 'fixed' | 'hourly'
  budget: string
  timeline: string
  experienceLevel: 'beginner' | 'intermediate' | 'expert'
  skills: string[]
  location: 'remote' | 'onsite' | 'hybrid'
  locationDetails?: string
}

export default function PostJobPage() {
  const router = useRouter()
  const { currentUser, loading: authLoading } = useAuth()
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Redirect to login if user is not authenticated
  useEffect(() => {
    console.log('Post-job auth check:', { authLoading, currentUser: !!currentUser, userEmail: currentUser?.email })
    if (!authLoading && !currentUser) {
      console.log('Redirecting to login from post-job')
      router.push('/login')
      return
    }
  }, [currentUser, authLoading, router])

  const handleSubmit = async (data: FormData) => {
    setIsSubmitting(true)
    try {
      // Transform form data to match API expectations
      const jobData = {
        title: data.title,
        description: data.description,
        skills_required: data.skills,
        budget_type: data.budgetType.toUpperCase() as 'FIXED' | 'HOURLY',
        budget_min: data.budgetType === 'fixed' ? parseInt(data.budget) : undefined,
        budget_max: data.budgetType === 'fixed' ? parseInt(data.budget) : undefined,
        hourly_rate: data.budgetType === 'hourly' ? parseInt(data.budget) : undefined,
        estimated_duration: data.timeline,
        experience_level: data.experienceLevel.toUpperCase() as 'BEGINNER' | 'INTERMEDIATE' | 'EXPERT',
        location: data.locationDetails || (data.location === 'remote' ? 'Remote' : 'On-site'),
        is_remote: data.location === 'remote',
        status: 'OPEN'
      }

      await jobsApi.create(jobData)
      
      toast.success('Job posted successfully!')
      router.push('/my-jobs')
    } catch (error: any) {
      console.error('Error posting job:', error)
      toast.error(error.message || 'Failed to post job. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCancel = () => {
    router.back()
  }

  // Show loading while checking authentication
  if (authLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  // Don't render anything if user is not authenticated (will redirect)
  if (!currentUser) {
    return null
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/5">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-4">
            Post a New Project
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Find the perfect freelancer for your project. Describe your needs and connect with top talent.
          </p>
        </div>

        {/* Form */}
        <div className="max-w-4xl mx-auto">
          <MultiStepJobForm 
            onSubmit={handleSubmit} 
            onCancel={handleCancel}
          />
        </div>

        {/* Loading Overlay */}
        {isSubmitting && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
            <div className="bg-card p-8 rounded-lg shadow-xl">
              <div className="flex items-center space-x-4">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
                <p className="text-lg font-medium">Posting your job...</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}