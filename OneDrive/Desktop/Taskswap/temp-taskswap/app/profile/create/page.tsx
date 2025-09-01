'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import ProfileCreationForm from '@/components/forms/ProfileCreationForm'
import toast from 'react-hot-toast'

interface ProfileData {
  userType: 'freelancer' | 'client' | ''
  firstName: string
  lastName: string
  email: string
  phone: string
  location: string
  timezone: string
  avatar?: string
  
  // Professional Info (Freelancer)
  title?: string
  category?: string
  skills: string[]
  experience: 'entry' | 'intermediate' | 'expert' | ''
  hourlyRate?: number
  description: string
  
  // Portfolio & Work (Freelancer)
  portfolio: {
    title: string
    description: string
    url?: string
    image?: string
    skills: string[]
  }[]
  
  // Education & Certifications
  education: {
    degree: string
    institution: string
    year: string
  }[]
  certifications: {
    name: string
    issuer: string
    year: string
    url?: string
  }[]
  
  // Languages
  languages: {
    language: string
    proficiency: 'basic' | 'conversational' | 'fluent' | 'native'
  }[]
  
  // Availability (Freelancer)
  availability?: 'full-time' | 'part-time' | 'contract'
  hoursPerWeek?: number
  
  // Company Info (Client)
  companyName?: string
  companySize?: string
  industry?: string
  website?: string
}

export default function CreateProfilePage() {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const handleProfileComplete = async (profileData: ProfileData) => {
    setIsLoading(true)
    
    try {
      // Simulate API call to save profile
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Store profile data in localStorage for demo purposes
      localStorage.setItem('userProfile', JSON.stringify(profileData))
      localStorage.setItem('userType', profileData.userType)
      
      toast.success('Profile created successfully!')
      
      // Redirect based on user type
      if (profileData.userType === 'freelancer') {
        router.push('/dashboard/jobs?welcome=true')
      } else {
        router.push('/dashboard?welcome=true')
      }
    } catch (error) {
      toast.error('Failed to create profile. Please try again.')
      console.error('Profile creation error:', error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    router.push('/')
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-neutral-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-neutral-600">Creating your profile...</p>
        </div>
      </div>
    )
  }

  return (
    <ProfileCreationForm 
      onComplete={handleProfileComplete}
      onCancel={handleCancel}
    />
  )
}