'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/lib/contexts/AuthContext'
import { useProjects } from '@/lib/contexts/ProjectContext'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import {
  Plus,
  Eye,
  MessageCircle,
  Clock,
  DollarSign,
  Users,
  CheckCircle,
  XCircle,
  AlertCircle,
  Star,
  ChevronRight,
  Calendar,
  FileText
} from 'lucide-react'
import { cn } from '@/lib/utils'

interface Job {
  id: string
  title: string
  description: string
  budget: number
  budgetType: 'fixed' | 'hourly'
  status: 'active' | 'in_progress' | 'completed' | 'cancelled'
  createdAt: string
  deadline?: string
  clientName?: string
  freelancerName?: string
  proposalCount?: number
  completionDate?: string
  rating?: number
  skills: string[]
}

interface Proposal {
  id: string
  jobId: string
  jobTitle: string
  clientName: string
  proposedBudget: number
  timeline: string
  status: 'pending' | 'accepted' | 'rejected'
  submittedAt: string
  message: string
}

// Mock data
const mockPostedJobs: Job[] = [
  {
    id: '1',
    title: 'E-commerce Website Development',
    description: 'Build a modern e-commerce platform with React and Node.js...',
    budget: 2500,
    budgetType: 'fixed',
    status: 'active',
    createdAt: '2 days ago',
    proposalCount: 8,
    skills: ['React', 'Node.js', 'MongoDB']
  },
  {
    id: '2',
    title: 'Mobile App UI Design',
    description: 'Design clean and modern mobile app interface...',
    budget: 1200,
    budgetType: 'fixed',
    status: 'in_progress',
    createdAt: '1 week ago',
    freelancerName: 'Sarah Chen',
    deadline: 'Dec 15, 2024',
    skills: ['UI/UX', 'Figma', 'Mobile Design']
  }
]

const mockBids: Proposal[] = [
  {
    id: '1',
    jobId: '101',
    jobTitle: 'Content Marketing Strategy',
    clientName: 'Digital Solutions',
    proposedBudget: 800,
    timeline: '2 weeks',
    status: 'pending',
    submittedAt: '1 day ago',
    message: 'I have extensive experience in B2B content marketing...'
  },
  {
    id: '2',
    jobId: '102',
    jobTitle: 'React Dashboard Development',
    clientName: 'TechCorp',
    proposedBudget: 1500,
    timeline: '3 weeks',
    status: 'accepted',
    submittedAt: '3 days ago',
    message: 'I can deliver a fully responsive dashboard with modern UI...'
  }
]

const mockInProgress: Job[] = [
  {
    id: '3',
    title: 'SEO Optimization Project',
    description: 'Improve website SEO performance and rankings...',
    budget: 600,
    budgetType: 'fixed',
    status: 'in_progress',
    createdAt: '2 weeks ago',
    clientName: 'Marketing Pro',
    deadline: 'Dec 20, 2024',
    skills: ['SEO', 'Content Marketing', 'Analytics']
  }
]

const mockCompleted: Job[] = [
  {
    id: '4',
    title: 'Logo Design & Branding',
    description: 'Create modern logo and brand identity...',
    budget: 400,
    budgetType: 'fixed',
    status: 'completed',
    createdAt: '1 month ago',
    clientName: 'StartupXYZ',
    completionDate: 'Nov 15, 2024',
    rating: 5,
    skills: ['Logo Design', 'Branding', 'Adobe Illustrator']
  }
]


export default function MyJobsPage() {
  const router = useRouter()
  const { currentUser, loading: authLoading } = useAuth()
  const { userProjects, userProposals } = useProjects()
  const [activeTab, setActiveTab] = useState('posted')

  // Redirect to login if user is not authenticated
  useEffect(() => {
    if (!authLoading && !currentUser) {
      router.push('/login')
      return
    }
  }, [currentUser, authLoading, router])

  // Create tabs with dynamic counts
  const tabs = [
    { id: 'posted', name: 'Posted', count: userProjects.length, description: 'Projects you\'ve posted' },
    { id: 'bids', name: 'Bids', count: userProposals.length, description: 'Your proposals' },
    { id: 'in-progress', name: 'In Progress', count: mockInProgress.length, description: 'Active projects' },
    { id: 'completed', name: 'Completed', count: mockCompleted.length, description: 'Finished work' }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'text-blue-700 bg-blue-100'
      case 'in_progress': return 'text-yellow-700 bg-yellow-100'
      case 'completed': return 'text-green-700 bg-green-100'
      case 'cancelled': return 'text-red-700 bg-red-100'
      case 'pending': return 'text-orange-700 bg-orange-100'
      case 'accepted': return 'text-green-700 bg-green-100'
      case 'rejected': return 'text-red-700 bg-red-100'
      default: return 'text-ink-sub bg-surface-muted'
    }
  }

  const renderPostedJobs = () => (
    <div className="space-y-4">
      {userProjects.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <FileText className="h-12 w-12 text-ink-sub mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-ink-heading mb-2">No projects posted yet</h3>
            <p className="text-ink-sub mb-6">Start by posting your first project to find great freelancers</p>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Post Your First Project
            </Button>
          </CardContent>
        </Card>
      ) : (
        userProjects.map(job => (
          <Card key={job.id} className="hover:shadow-cardHover transition-shadow duration-ui">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start">
                <div className="flex-1 lg:pr-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-ink-heading mb-1">{job.title}</h3>
                      <div className="flex items-center space-x-4 text-sm text-ink-sub">
                        <span className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          Posted {job.postedDate}
                        </span>
                        {job.deadline && (
                          <span className="flex items-center">
                            <Clock className="w-4 h-4 mr-1" />
                            Due {job.deadline}
                          </span>
                        )}
                      </div>
                    </div>
                    <span className={cn(
                      'px-2 py-1 text-xs font-medium rounded-full capitalize',
                      getStatusColor(job.status)
                    )}>
                      {job.status.replace('_', ' ')}
                    </span>
                  </div>

                  <p className="text-ink-body mb-4 leading-relaxed line-clamp-2">
                    {job.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {job.skills.map(skill => (
                      <span
                        key={skill}
                        className="px-3 py-1 bg-brand/10 text-brand text-sm rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center text-ink-heading font-semibold">
                        <DollarSign className="w-4 h-4 mr-1" />
                        ${job.budgetMin} - ${job.budgetMax} {job.budgetType === 'fixed' ? 'fixed' : '/hr'}
                      </div>
                      <div className="flex items-center text-ink-sub">
                        <Users className="w-4 h-4 mr-1" />
                        {job.proposals} proposals
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button variant="secondary" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        View
                      </Button>
                      {job.proposals > 0 && job.status === 'active' && (
                        <Button size="sm">
                          <Users className="w-4 h-4 mr-2" />
                          View Proposals ({job.proposals})
                        </Button>
                      )}
                      {job.status === 'in_progress' && (
                        <Button size="sm">
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Message
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  )

  const renderBids = () => (
    <div className="space-y-4">
      {userProposals.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <FileText className="h-12 w-12 text-ink-sub mx-auto mb-4" />
            <h3 className="text-lg font-semibold text-ink-heading mb-2">No proposals submitted yet</h3>
            <p className="text-ink-sub mb-6">Browse available projects and submit your first proposal</p>
            <Button>
              Browse Projects
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </CardContent>
        </Card>
      ) : (
        userProposals.map(proposal => (
          <Card key={proposal.id} className="hover:shadow-cardHover transition-shadow duration-ui">
            <CardContent className="p-6">
              <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start">
                <div className="flex-1 lg:pr-6">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-xl font-semibold text-ink-heading mb-1">Project #{proposal.projectId}</h3>
                      <div className="flex items-center space-x-4 text-sm text-ink-sub">
                        <span className="flex items-center">
                          <Calendar className="w-4 h-4 mr-1" />
                          Submitted {new Date(proposal.submittedAt.seconds * 1000).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <span className={cn(
                      'px-2 py-1 text-xs font-medium rounded-full capitalize',
                      getStatusColor(proposal.status)
                    )}>
                      {proposal.status}
                    </span>
                  </div>

                  <p className="text-ink-body mb-4 leading-relaxed line-clamp-2">
                    {proposal.coverLetter}
                  </p>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm">
                      <div className="flex items-center text-ink-heading font-semibold">
                        <DollarSign className="w-4 h-4 mr-1" />
                        ${proposal.proposedBudget.toLocaleString()}
                      </div>
                      <div className="flex items-center text-ink-sub">
                        <Clock className="w-4 h-4 mr-1" />
                        {proposal.timeline}
                      </div>
                    </div>

                    <div className="flex items-center space-x-2">
                      <Button variant="secondary" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        View Job
                      </Button>
                      {proposal.status === 'accepted' && (
                        <Button size="sm">
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Start Work
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))
      )}
    </div>
  )

  const renderInProgress = () => (
    <div className="space-y-4">
      {mockInProgress.map(job => (
        <Card key={job.id} className="hover:shadow-cardHover transition-shadow duration-ui">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start">
              <div className="flex-1 lg:pr-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-semibold text-ink-heading mb-1">{job.title}</h3>
                    <div className="flex items-center space-x-4 text-sm text-ink-sub">
                      <span>Client: {job.clientName}</span>
                      {job.deadline && (
                        <span className="flex items-center">
                          <AlertCircle className="w-4 h-4 mr-1" />
                          Due {job.deadline}
                        </span>
                      )}
                    </div>
                  </div>
                  <span className="px-2 py-1 text-xs font-medium rounded-full text-yellow-700 bg-yellow-100">
                    In Progress
                  </span>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {job.skills.map(skill => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-brand/10 text-brand text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center text-ink-heading font-semibold">
                      <DollarSign className="w-4 h-4 mr-1" />
                      ${job.budget.toLocaleString()} {job.budgetType === 'fixed' ? 'fixed' : '/hr'}
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button variant="secondary" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                    <Button size="sm">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Message Client
                    </Button>
                    <Button variant="secondary" size="sm">
                      <CheckCircle className="w-4 h-4 mr-2" />
                      Mark Complete
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )

  const renderCompleted = () => (
    <div className="space-y-4">
      {mockCompleted.map(job => (
        <Card key={job.id} className="hover:shadow-cardHover transition-shadow duration-ui">
          <CardContent className="p-6">
            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-start">
              <div className="flex-1 lg:pr-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-xl font-semibold text-ink-heading mb-1">{job.title}</h3>
                    <div className="flex items-center space-x-4 text-sm text-ink-sub">
                      <span>Client: {job.clientName}</span>
                      {job.completionDate && (
                        <span className="flex items-center">
                          <CheckCircle className="w-4 h-4 mr-1" />
                          Completed {job.completionDate}
                        </span>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <span className="px-2 py-1 text-xs font-medium rounded-full text-green-700 bg-green-100">
                      Completed
                    </span>
                    {job.rating && (
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={cn(
                              "h-4 w-4",
                              i < job.rating! ? "text-yellow-400 fill-current" : "text-ink-sub"
                            )} 
                          />
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {job.skills.map(skill => (
                    <span
                      key={skill}
                      className="px-3 py-1 bg-brand/10 text-brand text-sm rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4 text-sm">
                    <div className="flex items-center text-ink-heading font-semibold">
                      <DollarSign className="w-4 h-4 mr-1" />
                      ${job.budget.toLocaleString()} earned
                    </div>
                  </div>

                  <div className="flex items-center space-x-2">
                    <Button variant="secondary" size="sm">
                      <Eye className="w-4 h-4 mr-2" />
                      View Details
                    </Button>
                    <Button variant="secondary" size="sm">
                      <MessageCircle className="w-4 h-4 mr-2" />
                      Contact Client
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )

  const renderTabContent = () => {
    switch (activeTab) {
      case 'posted': return renderPostedJobs()
      case 'bids': return renderBids()
      case 'in-progress': return renderInProgress()
      case 'completed': return renderCompleted()
      default: return null
    }
  }

  // Show loading while checking authentication
  if (authLoading) {
    return (
      <div className="min-h-screen bg-surface-muted flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  // Don't render anything if user is not authenticated (will redirect)
  if (!currentUser) {
    return null
  }

  return (
    <div className="min-h-screen bg-surface-muted">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-8">
          <div>
            <h1 className="text-h1 text-ink-heading mb-2">My Projects</h1>
            <p className="text-ink-body">Manage your posted projects, proposals, and ongoing work</p>
          </div>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Post New Project
          </Button>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <div className="border-b border-line">
            <nav className="-mb-px flex space-x-8">
              {tabs.map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-ui',
                    activeTab === tab.id
                      ? 'border-brand text-brand'
                      : 'border-transparent text-ink-sub hover:text-ink-body hover:border-line'
                  )}
                >
                  <span className="flex items-center">
                    {tab.name}
                    <span className={cn(
                      'ml-2 px-2 py-0.5 text-xs rounded-full',
                      activeTab === tab.id
                        ? 'bg-brand/10 text-brand'
                        : 'bg-surface-muted text-ink-sub'
                    )}>
                      {tab.count}
                    </span>
                  </span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        {/* Tab Content */}
        <div>
          {renderTabContent()}
        </div>
      </div>
    </div>
  )
}