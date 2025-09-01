'use client'

import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/contexts/AuthContext'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  BriefcaseIcon,
  CurrencyDollarIcon,
  ChartBarIcon,
  ClockIcon,
  PlusIcon,
  EyeIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline'

interface DashboardStats {
  totalProjects: number
  activeProjects: number
  completedProjects: number
  totalEarnings: number
  averageRating: number
  profileViews: number
}

interface Project {
  id: string
  title: string
  status: 'active' | 'completed' | 'pending'
  budget: number
  deadline: any
  client?: string
}

export default function DashboardPage() {
  const { currentUser, userProfile, loading: authLoading } = useAuth()
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState<DashboardStats>({
    totalProjects: 0,
    activeProjects: 0,
    completedProjects: 0,
    totalEarnings: 0,
    averageRating: 0,
    profileViews: 0
  })
  const [recentProjects, setRecentProjects] = useState<Project[]>([])

  useEffect(() => {
    if (!authLoading && !currentUser) {
      router.push('/login')
      return
    }

    if (currentUser) {
      fetchDashboardData()
    }
  }, [currentUser, authLoading, router])

  const fetchDashboardData = async () => {
    if (!currentUser) return

    try {
      setLoading(true)
      
      // TODO: Replace with actual API calls when backend is ready
      console.log('Fetching dashboard data for user:', currentUser.id)
      
      // Mock data for now
      const mockProjects: Project[] = [
        {
          id: '1',
          title: 'E-commerce Website',
          status: 'active',
          budget: 2500,
          deadline: new Date(),
          client: 'John Smith'
        },
        {
          id: '2',
          title: 'Mobile App Design',
          status: 'completed',
          budget: 1800,
          deadline: new Date(),
          client: 'Sarah Johnson'
        }
      ]

      setRecentProjects(mockProjects)

      // Calculate stats from mock data
      const totalProjects = mockProjects.length
      const activeProjects = mockProjects.filter(p => p.status === 'active').length
      const completedProjects = mockProjects.filter(p => p.status === 'completed').length
      const totalEarnings = mockProjects.reduce((sum, p) => sum + (p.budget || 0), 0)

      setStats({
        totalProjects,
        activeProjects,
        completedProjects,
        totalEarnings,
        averageRating: 4.8,
        profileViews: Math.floor(Math.random() * 1000) + 100
      })

    } catch (error) {
      console.error('Error fetching dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-blue-800 bg-blue-100'
      case 'completed': return 'text-green-800 bg-green-100'
      case 'pending': return 'text-yellow-800 bg-yellow-100'
      default: return 'text-gray-800 bg-gray-100'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'active': return <ClockIcon className="h-4 w-4" />
      case 'completed': return <CheckCircleIcon className="h-4 w-4" />
      case 'pending': return <XCircleIcon className="h-4 w-4" />
      default: return <BriefcaseIcon className="h-4 w-4" />
    }
  }

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-foreground">
              Welcome back, {currentUser?.displayName?.split(' ')[0] || 'User'}!
            </h1>
            <p className="text-muted-foreground mt-1">Here's your freelancing overview</p>
          </div>
          <div className="mt-4 sm:mt-0">
            <Link href="/post-job" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-primary-foreground bg-primary hover:bg-primary/90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary">
              <PlusIcon className="h-4 w-4 mr-2" />
              <span>Post New Project</span>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-card overflow-hidden shadow rounded-lg p-6 border border-border">
            <div className="flex items-center">
              <div className="p-3 bg-blue-100 rounded-lg">
                <BriefcaseIcon className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Total Projects</p>
                <p className="text-2xl font-semibold text-foreground">{stats.totalProjects}</p>
              </div>
            </div>
          </div>

          <div className="bg-card overflow-hidden shadow rounded-lg p-6 border border-border">
            <div className="flex items-center">
              <div className="p-3 bg-green-100 rounded-lg">
                <CheckCircleIcon className="h-6 w-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Completed</p>
                <p className="text-2xl font-semibold text-foreground">{stats.completedProjects}</p>
              </div>
            </div>
          </div>

          <div className="bg-card overflow-hidden shadow rounded-lg p-6 border border-border">
            <div className="flex items-center">
              <div className="p-3 bg-yellow-100 rounded-lg">
                <CurrencyDollarIcon className="h-6 w-6 text-yellow-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Total Earnings</p>
                <p className="text-2xl font-semibold text-foreground">${stats.totalEarnings}</p>
              </div>
            </div>
          </div>

          <div className="bg-card overflow-hidden shadow rounded-lg p-6 border border-border">
            <div className="flex items-center">
              <div className="p-3 bg-purple-100 rounded-lg">
                <ChartBarIcon className="h-6 w-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-muted-foreground">Profile Views</p>
                <p className="text-2xl font-semibold text-foreground">{stats.profileViews}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Projects */}
          <div className="bg-card shadow rounded-lg p-6 border border-border">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-foreground">Recent Projects</h3>
              <Link href="/my-jobs" className="text-primary hover:text-primary/80 text-sm font-medium">
                View all
              </Link>
            </div>
            
            {recentProjects.length > 0 ? (
              <div className="space-y-4">
                {recentProjects.map((project) => (
                  <div key={project.id} className="flex items-center justify-between p-3 bg-muted rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-medium text-foreground">{project.title}</h4>
                      <p className="text-sm text-muted-foreground">{project.client || 'Client Name'}</p>
                    </div>
                    <div className="flex items-center space-x-3">
                      <span className="text-sm font-semibold text-foreground">${project.budget}</span>
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(project.status)}`}>
                        {getStatusIcon(project.status)}
                        <span className="ml-1 capitalize">{project.status}</span>
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <BriefcaseIcon className="mx-auto h-12 w-12 text-muted-foreground" />
                <h4 className="mt-2 text-sm font-medium text-foreground">No projects yet</h4>
                <p className="mt-1 text-sm text-muted-foreground">
                  Start by posting your first project or browse available jobs
                </p>
                <div className="mt-4">
                  <Link href="/post-job" className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-primary-foreground bg-primary hover:bg-primary/90">
                    Post Project
                  </Link>
                </div>
              </div>
            )}
          </div>

          {/* Quick Actions */}
          <div className="bg-card shadow rounded-lg p-6 border border-border">
            <h3 className="text-lg font-semibold text-foreground mb-4">Quick Actions</h3>
            <div className="space-y-3">
              <Link
                href="/profile"
                className="flex items-center p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors duration-200"
              >
                <div className="p-2 bg-primary/10 rounded-lg">
                  <EyeIcon className="h-5 w-5 text-primary" />
                </div>
                <div className="ml-3">
                  <p className="font-medium text-foreground">View Profile</p>
                  <p className="text-sm text-muted-foreground">Update your information</p>
                </div>
              </Link>

              <Link
                href="/browse-jobs"
                className="flex items-center p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors duration-200"
              >
                <div className="p-2 bg-primary/10 rounded-lg">
                  <BriefcaseIcon className="h-5 w-5 text-primary" />
                </div>
                <div className="ml-3">
                  <p className="font-medium text-foreground">Find Work</p>
                  <p className="text-sm text-muted-foreground">Browse available projects</p>
                </div>
              </Link>

              <Link
                href="/post-job"
                className="flex items-center p-3 bg-muted rounded-lg hover:bg-muted/80 transition-colors duration-200"
              >
                <div className="p-2 bg-primary/10 rounded-lg">
                  <PlusIcon className="h-5 w-5 text-primary" />
                </div>
                <div className="ml-3">
                  <p className="font-medium text-foreground">Post Project</p>
                  <p className="text-sm text-muted-foreground">Find the perfect freelancer</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}