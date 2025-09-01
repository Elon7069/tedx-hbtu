'use client'

import { useParams, useSearchParams, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import {
  Clock,
  DollarSign,
  MapPin,
  Star,
  Users,
  Heart,
  Share,
  Eye,
  Calendar,
  ArrowLeft,
  CheckCircle,
  MessageSquare,
  Briefcase,
  Trophy
} from 'lucide-react'

// Mock job data - in real app, this would come from API
const mockJobs = [
  {
    id: '1',
    title: 'Full-Stack E-commerce Website Development',
    description: 'Build a modern e-commerce platform with React, Node.js, and payment integration. Need someone with proven experience in building scalable web applications and modern UI/UX design principles. The project includes user authentication, product management, shopping cart functionality, and payment processing.',
    longDescription: `
I'm looking for an experienced full-stack developer to create a comprehensive e-commerce platform from scratch. This is a high-priority project with clear requirements and a solid budget.

**Project Overview:**
The platform should be modern, responsive, and scalable. I need someone who can handle both frontend and backend development with expertise in React and Node.js.

**Detailed Requirements:**
• User authentication and authorization system
• Product catalog with categories and search functionality
• Shopping cart and wishlist features
• Secure payment processing with Stripe integration
• Admin dashboard for inventory management
• Email notifications for orders and updates
• Mobile-responsive design
• SEO optimization
• Performance optimization

**Technical Stack:**
• Frontend: React 18+, TypeScript, Tailwind CSS
• Backend: Node.js, Express.js, MongoDB
• Payment: Stripe API
• Deployment: AWS or similar cloud platform

**Timeline:**
I need this completed within 6-8 weeks. The project will be divided into milestones with regular check-ins.

**Ideal Candidate:**
• 5+ years of full-stack development experience
• Strong portfolio with e-commerce projects
• Excellent communication skills
• Available for regular video calls
• Experience with modern development practices (Git, CI/CD, testing)

Please include examples of similar projects you've completed and your estimated timeline for each milestone.
    `,
    budget: { min: 2000, max: 3000, type: 'fixed' as const },
    client: {
      name: 'Sarah Johnson',
      avatar: '',
      rating: 4.8,
      reviewsCount: 127,
      location: 'San Francisco, CA',
      totalSpent: 45000,
      verified: true,
      memberSince: 'January 2020',
      hireRate: 95,
      totalJobs: 28
    },
    skills: ['React', 'Node.js', 'MongoDB', 'Stripe API', 'TypeScript'],
    postedDate: '2 days ago',
    deadline: 'in 2 weeks',
    proposals: 5,
    category: 'Web Development',
    experienceLevel: 'expert' as const,
    projectLength: 'medium' as const,
    saved: false
  }
]

export default function JobDetailsPage() {
  const params = useParams()
  const searchParams = useSearchParams()
  const router = useRouter()
  const [job, setJob] = useState<any>(null)
  const [showApplyModal, setShowApplyModal] = useState(false)
  const jobId = params?.id as string
  const action = searchParams?.get('action')

  useEffect(() => {
    // In real app, fetch job from API
    const foundJob = mockJobs.find(j => j.id === jobId)
    if (foundJob) {
      setJob(foundJob)
    }

    // If action=apply, show apply modal
    if (action === 'apply') {
      setShowApplyModal(true)
    }
  }, [jobId, action])

  if (!job) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl font-semibold mb-2">Job not found</h2>
          <p className="text-muted-foreground mb-4">The job you're looking for doesn't exist or has been removed.</p>
          <Button onClick={() => router.push('/browse-jobs')}>
            Browse All Jobs
          </Button>
        </div>
      </div>
    )
  }

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  const formatBudget = (budget: any) => {
    if (budget.type === 'hourly') {
      return `$${budget.min}-${budget.max}/hr`
    }
    return `$${budget.min.toLocaleString()}-${budget.max.toLocaleString()}`
  }

  const handleApplyClick = () => {
    setShowApplyModal(true)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border/40 bg-card/30 backdrop-blur-xl sticky top-16 z-10">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => router.back()}
              className="gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-semibold">Job Details</h1>
              <Badge variant="outline">{job.category}</Badge>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Job Header */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-2 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <Badge variant="outline" className="text-xs">
                        {job.category}
                      </Badge>
                      <Badge variant="outline" className="text-xs bg-red-500/10 text-red-500 border-red-500/20">
                        {job.experienceLevel.charAt(0).toUpperCase() + job.experienceLevel.slice(1)}
                      </Badge>
                    </div>
                    <h1 className="text-2xl font-bold leading-tight">
                      {job.title}
                    </h1>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <div className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        <span>Posted {job.postedDate}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Users className="h-4 w-4" />
                        <span>{job.proposals} proposals</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Eye className="h-4 w-4" />
                        <span>156 views</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2 ml-4">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Heart className="h-4 w-4 text-muted-foreground" />
                    </Button>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                      <Share className="h-4 w-4 text-muted-foreground" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-primary" />
                    <span className="font-semibold text-lg">{formatBudget(job.budget)}</span>
                    <span className="text-muted-foreground">Fixed Price</span>
                  </div>
                  
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    <span>1-3 months</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="font-semibold">Project Description</h3>
                  <div className="prose prose-sm max-w-none">
                    <p className="whitespace-pre-line">{job.longDescription}</p>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-semibold">Skills Required</h3>
                  <div className="flex flex-wrap gap-2">
                    {job.skills.map((skill: string) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Similar Jobs */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Similar Jobs</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground text-center py-8">
                  Similar jobs will be displayed here
                </p>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1 space-y-6">
            {/* Apply Card */}
            <Card className="sticky top-32">
              <CardContent className="p-6 space-y-4">
                <Button 
                  size="lg" 
                  className="w-full bg-primary hover:bg-primary/90"
                  onClick={handleApplyClick}
                >
                  Apply Now
                </Button>
                
                <Button variant="outline" size="lg" className="w-full gap-2">
                  <MessageSquare className="h-4 w-4" />
                  Message Client
                </Button>

                <div className="text-center">
                  <p className="text-sm text-muted-foreground">
                    Proposals: <span className="font-medium">{job.proposals}</span>
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Client Info */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">About the Client</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-start gap-3">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={job.client.avatar} alt={job.client.name} />
                    <AvatarFallback className="bg-primary/10 text-primary">
                      {getInitials(job.client.name)}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{job.client.name}</span>
                      {job.client.verified && (
                        <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                          <CheckCircle className="w-3 h-3 text-primary-foreground" />
                        </div>
                      )}
                    </div>
                    <div className="flex items-center gap-1 text-sm">
                      <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                      <span>{job.client.rating}</span>
                      <span className="text-muted-foreground">({job.client.reviewsCount} reviews)</span>
                    </div>
                    <div className="flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      <span>{job.client.location}</span>
                    </div>
                  </div>
                </div>

                <Separator />

                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Member since</span>
                    <span className="font-medium">{job.client.memberSince}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total spent</span>
                    <span className="font-medium">${job.client.totalSpent.toLocaleString()}+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Total jobs</span>
                    <span className="font-medium">{job.client.totalJobs}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Hire rate</span>
                    <span className="font-medium">{job.client.hireRate}%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Apply Modal - Simple placeholder */}
      {showApplyModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader>
              <CardTitle>Apply to this Job</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-sm text-muted-foreground">
                This would open the job application modal with proposal form, portfolio selection, and bid submission.
              </p>
              <div className="flex gap-2 justify-end">
                <Button variant="outline" onClick={() => setShowApplyModal(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setShowApplyModal(false)}>
                  Continue to Apply
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  )
}