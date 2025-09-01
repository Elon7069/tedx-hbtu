'use client'

import { useParams, useRouter } from 'next/navigation'
import { useState, useEffect } from 'react'
import { useAuth } from '@/lib/contexts/AuthContext'
import { useProjects } from '@/lib/contexts/ProjectContext'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  ArrowLeft,
  DollarSign,
  Clock,
  Send,
  FileText,
  User,
  Calendar
} from 'lucide-react'
import Link from 'next/link'
import toast from 'react-hot-toast'

export default function ApplyToProjectPage() {
  const params = useParams()
  const router = useRouter()
  const { currentUser } = useAuth()
  const { projects, submitProposal } = useProjects()
  
  const [project, setProject] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [proposalData, setProposalData] = useState({
    proposedBudget: '',
    timeline: '',
    coverLetter: '',
    portfolioItems: []
  })

  const projectId = params.id as string
  
  useEffect(() => {
    if (!currentUser) {
      router.push('/login')
      return
    }
    
    const foundProject = projects.find(p => p.id === projectId)
    if (foundProject) {
      setProject(foundProject)
      // Set default budget to project minimum
      setProposalData(prev => ({
        ...prev,
        proposedBudget: foundProject.budgetMin.toString()
      }))
    }
  }, [projectId, projects, currentUser, router])

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!currentUser || !project) return
    
    try {
      setIsSubmitting(true)
      
      await submitProposal({
        projectId: project.id,
        proposedBudget: parseFloat(proposalData.proposedBudget),
        timeline: proposalData.timeline,
        coverLetter: proposalData.coverLetter,
        status: 'pending'
      })
      
      toast.success('Proposal submitted successfully!', {
        duration: 4000,
        style: {
          background: '#10b981',
          color: 'white',
          fontWeight: '500',
        },
      })
      
      setTimeout(() => {
        router.push('/my-jobs?tab=bids')
      }, 1500)
      
    } catch (error) {
      toast.error('Failed to submit proposal. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    )
  }

  const isValidProposal = proposalData.proposedBudget && 
    proposalData.timeline && 
    proposalData.coverLetter.length >= 100

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Back Button */}
        <Button variant="ghost" className="mb-6" asChild>
          <Link href="/browse-jobs">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Browse Projects
          </Link>
        </Button>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Application Form */}
          <div className="lg:col-span-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Send className="h-5 w-5" />
                  <span>Submit Proposal</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Budget Proposal */}
                  <div className="space-y-4">
                    <Label className="text-base font-semibold">Your Proposed Budget</Label>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Amount ($)</Label>
                        <Input
                          type="number"
                          min={project.budgetMin}
                          max={project.budgetMax}
                          value={proposalData.proposedBudget}
                          onChange={(e) => setProposalData(prev => ({
                            ...prev,
                            proposedBudget: e.target.value
                          }))}
                          placeholder={`${project.budgetMin} - ${project.budgetMax}`}
                          required
                        />
                        <p className="text-xs text-muted-foreground">
                          Client budget: ${project.budgetMin} - ${project.budgetMax} {project.budgetType}
                        </p>
                      </div>
                      <div className="space-y-2">
                        <Label>Timeline</Label>
                        <Select 
                          value={proposalData.timeline} 
                          onValueChange={(value) => setProposalData(prev => ({
                            ...prev,
                            timeline: value
                          }))}
                          required
                        >
                          <SelectTrigger>
                            <SelectValue placeholder="Select timeline" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="1 week">1 week</SelectItem>
                            <SelectItem value="2 weeks">2 weeks</SelectItem>
                            <SelectItem value="3 weeks">3 weeks</SelectItem>
                            <SelectItem value="1 month">1 month</SelectItem>
                            <SelectItem value="2 months">2 months</SelectItem>
                            <SelectItem value="3+ months">3+ months</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>

                  <Separator />

                  {/* Cover Letter */}
                  <div className="space-y-4">
                    <Label className="text-base font-semibold">Cover Letter</Label>
                    <Textarea
                      value={proposalData.coverLetter}
                      onChange={(e) => setProposalData(prev => ({
                        ...prev,
                        coverLetter: e.target.value
                      }))}
                      placeholder="Introduce yourself and explain why you're the perfect fit for this project. Include relevant experience, approach, and what makes you stand out..."
                      className="min-h-40"
                      required
                    />
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span>{proposalData.coverLetter.length}/2000 characters</span>
                      <span>Minimum 100 characters required</span>
                    </div>
                  </div>

                  <Separator />

                  {/* Submit Button */}
                  <div className="flex items-center justify-between pt-4">
                    <div className="text-sm text-muted-foreground">
                      <div className="flex items-center space-x-2">
                        <User className="h-4 w-4" />
                        <span>Applying as: {currentUser?.displayName || 'Anonymous'}</span>
                      </div>
                    </div>
                    
                    <Button 
                      type="submit" 
                      disabled={!isValidProposal || isSubmitting}
                      className="bg-primary hover:bg-primary/90"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                          Submitting...
                        </>
                      ) : (
                        <>
                          <Send className="mr-2 h-4 w-4" />
                          Submit Proposal
                        </>
                      )}
                    </Button>
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Project Summary Sidebar */}
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Project Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h3 className="font-semibold text-base mb-2">{project.title}</h3>
                  <Badge variant="outline">{project.category}</Badge>
                </div>
                
                <div className="space-y-3 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span>Budget</span>
                    </span>
                    <span className="font-medium">
                      ${project.budgetMin} - ${project.budgetMax} {project.budgetType}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-muted-foreground" />
                      <span>Experience</span>
                    </span>
                    <span className="font-medium capitalize">
                      {project.experienceLevel}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span>Duration</span>
                    </span>
                    <span className="font-medium capitalize">
                      {project.projectLength} term
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="flex items-center space-x-2">
                      <FileText className="h-4 w-4 text-muted-foreground" />
                      <span>Proposals</span>
                    </span>
                    <span className="font-medium">
                      {project.proposals}
                    </span>
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-2">Required Skills</h4>
                  <div className="flex flex-wrap gap-1">
                    {project.skills.map((skill) => (
                      <Badge key={skill} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                </div>

                <Separator />

                <div>
                  <h4 className="font-medium mb-2">Client</h4>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <div>{project.clientName}</div>
                    <div>⭐ {project.clientRating}/5.0</div>
                    <div>{project.clientLocation}</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Tips Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Tips for Success</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm text-muted-foreground">
                <div>• Be specific about your approach</div>
                <div>• Highlight relevant experience</div>
                <div>• Ask clarifying questions</div>
                <div>• Propose realistic timelines</div>
                <div>• Include portfolio examples</div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}