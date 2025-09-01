'use client'

import { useParams } from 'next/navigation'
import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import {
  Briefcase,
  DollarSign,
  Clock,
  MapPin,
  Calendar,
  Users,
  Star,
  Heart,
  Share2,
  Flag,
  CheckCircle,
  ArrowLeft
} from 'lucide-react'
import Link from 'next/link'

interface Project {
  id: string
  title: string
  description: string
  category: string
  skills: string[]
  experienceLevel: string
  projectLength: string
  budgetType: 'fixed' | 'hourly'
  budgetMin: string
  budgetMax: string
  location: string
  deadline: string
  createdAt: string
  status: 'active' | 'completed' | 'paused'
  clientName?: string
  clientAvatar?: string
  clientRating?: number
  totalProposals?: number
}

// Mock project data - in real app, this would come from API
const getMockProject = (id: string): Project => ({
  id,
  title: "Build a responsive e-commerce website",
  description: "I need a modern, responsive e-commerce website built with React and Node.js. The site should include user authentication, product catalog, shopping cart, payment integration, and admin dashboard. Looking for clean, professional design and mobile-first approach.",
  category: "Web Development",
  skills: ["React", "Node.js", "JavaScript", "CSS", "MongoDB"],
  experienceLevel: "intermediate",
  projectLength: "medium",
  budgetType: "fixed",
  budgetMin: "1500",
  budgetMax: "3000",
  location: "remote",
  deadline: "2024-03-15",
  createdAt: new Date().toISOString(),
  status: "active",
  clientName: "John Smith",
  clientAvatar: undefined,
  clientRating: 4.8,
  totalProposals: 12
})

export default function ProjectDetailPage() {
  const params = useParams()
  const [project, setProject] = useState<Project | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate API call
    const fetchProject = async () => {
      try {
        setLoading(true)
        // Simulate network delay
        await new Promise(resolve => setTimeout(resolve, 1000))
        
        const projectData = getMockProject(params.id as string)
        setProject(projectData)
      } catch (error) {
        console.error('Error fetching project:', error)
      } finally {
        setLoading(false)
      }
    }

    if (params.id) {
      fetchProject()
    }
  }, [params.id])

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Project not found</h1>
          <Button asChild>
            <Link href="/browse-jobs">Browse Projects</Link>
          </Button>
        </div>
      </div>
    )
  }

  const getExperienceLabel = (level: string) => {
    switch (level) {
      case 'entry': return 'Entry Level'
      case 'intermediate': return 'Intermediate'
      case 'expert': return 'Expert'
      default: return level
    }
  }

  const getProjectLengthLabel = (length: string) => {
    switch (length) {
      case 'short': return 'Short Term (< 1 month)'
      case 'medium': return 'Medium Term (1-3 months)'
      case 'long': return 'Long Term (3+ months)'
      default: return length
    }
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" asChild>
          <Link href="/dashboard">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Link>
        </Button>

        {/* Success Banner */}
        <Card className="mb-6 border-green-200 bg-green-50 dark:border-green-800 dark:bg-green-950">
          <CardContent className="p-4">
            <div className="flex items-center space-x-3">
              <CheckCircle className="h-6 w-6 text-green-600" />
              <div>
                <h3 className="font-semibold text-green-800 dark:text-green-200">
                  Project Posted Successfully! 🎉
                </h3>
                <p className="text-sm text-green-700 dark:text-green-300">
                  Your project is now live and visible to freelancers. You'll receive proposals soon!
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Project Header */}
            <Card>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center space-x-2">
                      <Badge variant="outline">{project.category}</Badge>
                      <Badge 
                        variant={project.status === 'active' ? 'default' : 'secondary'}
                        className="capitalize"
                      >
                        {project.status}
                      </Badge>
                    </div>
                    <h1 className="text-3xl font-bold">{project.title}</h1>
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Calendar className="h-4 w-4" />
                        <span>Posted {new Date(project.createdAt).toLocaleDateString()}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{project.totalProposals} proposals</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-2">
                    <Button variant="outline" size="sm">
                      <Heart className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Share2 className="h-4 w-4" />
                    </Button>
                    <Button variant="outline" size="sm">
                      <Flag className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold mb-2">Project Description</h3>
                  <p className="text-muted-foreground leading-relaxed">{project.description}</p>
                </div>

                <Separator />

                <div>
                  <h3 className="font-semibold mb-3">Skills Required</h3>
                  <div className="flex flex-wrap gap-2">
                    {project.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Project Details */}
            <Card>
              <CardHeader>
                <CardTitle>Project Details</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <DollarSign className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">Budget</div>
                        <div className="text-sm text-muted-foreground">
                          ${project.budgetMin} - ${project.budgetMax} {project.budgetType === 'hourly' ? '/hour' : 'fixed'}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <Briefcase className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">Experience Level</div>
                        <div className="text-sm text-muted-foreground">
                          {getExperienceLabel(project.experienceLevel)}
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3">
                      <Clock className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">Project Length</div>
                        <div className="text-sm text-muted-foreground">
                          {getProjectLengthLabel(project.projectLength)}
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-3">
                      <MapPin className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">Location</div>
                        <div className="text-sm text-muted-foreground capitalize">
                          {project.location}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                {project.deadline && (
                  <div className="mt-4 pt-4 border-t">
                    <div className="flex items-center space-x-3">
                      <Calendar className="h-5 w-5 text-muted-foreground" />
                      <div>
                        <div className="font-medium">Project Deadline</div>
                        <div className="text-sm text-muted-foreground">
                          {new Date(project.deadline).toLocaleDateString('en-US', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Client Info */}
            <Card>
              <CardHeader>
                <CardTitle>About the Client</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Avatar>
                    <AvatarImage src={project.clientAvatar} />
                    <AvatarFallback>
                      {project.clientName?.split(' ').map(n => n[0]).join('').toUpperCase() || 'C'}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <div className="font-medium">{project.clientName || 'Client'}</div>
                    {project.clientRating && (
                      <div className="flex items-center space-x-1">
                        <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                        <span className="text-sm text-muted-foreground">
                          {project.clientRating}/5.0
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Projects Posted</span>
                    <span>5</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Hire Rate</span>
                    <span>80%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Member Since</span>
                    <span>Jan 2023</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Action Buttons */}
            <Card>
              <CardContent className="p-6 space-y-3">
                <Button className="w-full" size="lg">
                  <Users className="mr-2 h-4 w-4" />
                  View Proposals ({project.totalProposals})
                </Button>
                <Button variant="outline" className="w-full">
                  Edit Project
                </Button>
                <Button variant="outline" className="w-full">
                  Share Project
                </Button>
              </CardContent>
            </Card>

            {/* Project Stats */}
            <Card>
              <CardHeader>
                <CardTitle>Project Activity</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Views</span>
                  <span className="font-medium">47</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Saved</span>
                  <span className="font-medium">8</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Proposals</span>
                  <span className="font-medium">{project.totalProposals}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Interviews</span>
                  <span className="font-medium">3</span>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}