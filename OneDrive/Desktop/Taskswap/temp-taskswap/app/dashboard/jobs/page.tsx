'use client'

import { useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import Link from 'next/link'
import { 
  BriefcaseIcon, 
  CheckCircleIcon, 
  PlusIcon,
  SparklesIcon 
} from '@heroicons/react/24/outline'
import confetti from 'canvas-confetti'

export default function DashboardJobsPage() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const welcome = searchParams?.get('welcome')

  useEffect(() => {
    // If this is a welcome redirect from profile creation, show confetti
    if (welcome === 'true') {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#3b82f6', '#22c55e', '#f59e0b']
      })
    }
  }, [welcome])

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {welcome === 'true' && (
          <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-6 mb-8 border border-primary/20">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-primary/20 rounded-lg">
                <SparklesIcon className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-foreground">Welcome to TaskSwap! 🎉</h2>
                <p className="text-muted-foreground">Your profile is now complete. Start exploring jobs and growing your freelancing career!</p>
              </div>
            </div>
          </div>
        )}

        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">Your Jobs</h1>
            <p className="text-muted-foreground mt-1">Manage your active projects and find new opportunities</p>
          </div>
          <div className="mt-4 sm:mt-0 flex space-x-3">
            <Link href="/browse-jobs" className="inline-flex items-center px-4 py-2 border border-border text-sm font-medium rounded-md text-foreground bg-card hover:bg-muted focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
              <BriefcaseIcon className="h-4 w-4 mr-2" />
              Browse Jobs
            </Link>
            <Link href="/dashboard" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
              <PlusIcon className="h-4 w-4 mr-2" />
              Dashboard
            </Link>
          </div>
        </div>

        {/* Empty State */}
        <div className="bg-card shadow rounded-lg p-12 text-center border border-border">
          <BriefcaseIcon className="mx-auto h-16 w-16 text-muted-foreground mb-4" />
          <h3 className="text-xl font-semibold text-foreground mb-2">No jobs yet</h3>
          <p className="text-muted-foreground mb-6 max-w-md mx-auto">
            Start your freelancing journey by browsing available jobs and submitting proposals to projects that match your skills.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/browse-jobs" className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
              <BriefcaseIcon className="h-5 w-5 mr-2" />
              Browse Available Jobs
            </Link>
            
            <Link href="/dashboard" className="inline-flex items-center justify-center px-6 py-3 border border-border text-base font-medium rounded-md text-foreground bg-card hover:bg-muted focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
              Back to Dashboard
            </Link>
          </div>

          {welcome === 'true' && (
            <div className="mt-8 p-4 bg-primary/5 rounded-lg">
              <h4 className="font-medium text-foreground mb-2">🚀 Quick Start Tips:</h4>
              <ul className="text-sm text-muted-foreground text-left max-w-md mx-auto space-y-1">
                <li>• Complete your profile with portfolio samples</li>
                <li>• Set competitive but fair pricing</li>
                <li>• Write personalized proposals for each job</li>
                <li>• Respond quickly to client messages</li>
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}