'use client'

import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import {
  Clock,
  DollarSign,
  MapPin,
  Star,
  Users,
  Heart,
  Share,
  Eye,
  Calendar
} from 'lucide-react'

interface Job {
  id: string
  title: string
  description: string
  budget: {
    min: number
    max: number
    type: 'fixed' | 'hourly'
  }
  client: {
    name: string
    avatar?: string
    rating: number
    reviewsCount: number
    location: string
    totalSpent: number
    verified: boolean
  }
  skills: string[]
  postedDate: string
  deadline?: string
  proposals: number
  category: string
  experienceLevel: 'entry' | 'intermediate' | 'expert'
  projectLength: 'short' | 'medium' | 'long'
  saved?: boolean
}

interface JobCardProps {
  job: Job
  onSave?: (jobId: string) => void
  onApply?: (jobId: string) => void
}

export default function JobCard({ job, onSave, onApply }: JobCardProps) {
  const router = useRouter()
  
  const handleViewDetails = () => {
    router.push(`/projects/${job.id}`)
  }
  
  const handleApply = () => {
    if (onApply) {
      onApply(job.id)
    } else {
      // Default behavior: navigate to job details with apply intent
      router.push(`/projects/${job.id}?action=apply`)
    }
  }
  
  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const formatBudget = (budget: Job['budget']) => {
    if (budget.type === 'hourly') {
      return `$${budget.min}-${budget.max}/hr`
    }
    return `$${budget.min.toLocaleString()}-${budget.max.toLocaleString()}`
  }

  const getExperienceLevelColor = (level: string) => {
    switch (level) {
      case 'entry': return 'bg-green-500/10 text-green-500 border-green-500/20'
      case 'intermediate': return 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20'
      case 'expert': return 'bg-red-500/10 text-red-500 border-red-500/20'
      default: return 'bg-gray-500/10 text-gray-500 border-gray-500/20'
    }
  }

  const getProjectLengthText = (length: string) => {
    switch (length) {
      case 'short': return '< 1 month'
      case 'medium': return '1-3 months'
      case 'long': return '3+ months'
      default: return 'Not specified'
    }
  }

  return (
    <Card className="group hover:shadow-lg transition-all duration-300 border-border/50 hover:border-primary/20">
      <CardHeader className="space-y-4">
        <div className="flex items-start justify-between">
          <div className="space-y-2 flex-1">
            <div className="flex items-center gap-2 flex-wrap">
              <Badge variant="outline" className="text-xs">
                {job.category}
              </Badge>
              <Badge 
                variant="outline" 
                className={`text-xs ${getExperienceLevelColor(job.experienceLevel)}`}
              >
                {job.experienceLevel.charAt(0).toUpperCase() + job.experienceLevel.slice(1)}
              </Badge>
            </div>
            <h3 className="text-lg font-semibold leading-tight group-hover:text-primary transition-colors">
              {job.title}
            </h3>
          </div>
          
          <div className="flex items-center gap-2 ml-4">
            <Button
              variant="ghost"
              size="sm"
              className="h-8 w-8 p-0"
              onClick={() => onSave?.(job.id)}
            >
              <Heart 
                className={`h-4 w-4 ${job.saved ? 'fill-red-500 text-red-500' : 'text-muted-foreground'}`} 
              />
            </Button>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
              <Share className="h-4 w-4 text-muted-foreground" />
            </Button>
          </div>
        </div>

        <p className="text-muted-foreground text-sm line-clamp-3">
          {job.description}
        </p>

        <div className="flex flex-wrap gap-2">
          {job.skills.slice(0, 4).map((skill) => (
            <Badge key={skill} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
          {job.skills.length > 4 && (
            <Badge variant="secondary" className="text-xs">
              +{job.skills.length - 4} more
            </Badge>
          )}
        </div>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* Budget and Timeline */}
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-1 text-sm">
            <DollarSign className="h-4 w-4 text-primary" />
            <span className="font-semibold">{formatBudget(job.budget)}</span>
            <span className="text-muted-foreground">
              {job.budget.type === 'fixed' ? 'Fixed Price' : 'Hourly'}
            </span>
          </div>
          
          <div className="flex items-center space-x-1 text-sm text-muted-foreground">
            <Clock className="h-4 w-4" />
            <span>{getProjectLengthText(job.projectLength)}</span>
          </div>
        </div>

        {/* Client Information */}
        <div className="flex items-center justify-between py-3 border-t border-border/50">
          <div className="flex items-center space-x-3">
            <Avatar className="h-8 w-8">
              <AvatarImage src={job.client.avatar} alt={job.client.name} />
              <AvatarFallback className="bg-primary/10 text-primary text-xs">
                {getInitials(job.client.name)}
              </AvatarFallback>
            </Avatar>
            
            <div className="space-y-1">
              <div className="flex items-center space-x-2">
                <span className="text-sm font-medium">{job.client.name}</span>
                {job.client.verified && (
                  <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                    <svg className="w-2.5 h-2.5 text-primary-foreground" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                )}
              </div>
              <div className="flex items-center space-x-3 text-xs text-muted-foreground">
                <div className="flex items-center space-x-1">
                  <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                  <span>{job.client.rating}</span>
                  <span>({job.client.reviewsCount})</span>
                </div>
                <div className="flex items-center space-x-1">
                  <MapPin className="h-3 w-3" />
                  <span>{job.client.location}</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-xs text-muted-foreground text-right">
            <div>${job.client.totalSpent.toLocaleString()}+ spent</div>
          </div>
        </div>

        {/* Job Stats */}
        <div className="flex items-center justify-between text-sm">
          <div className="flex items-center space-x-4 text-muted-foreground">
            <div className="flex items-center space-x-1">
              <Users className="h-4 w-4" />
              <span>{job.proposals} proposals</span>
            </div>
            <div className="flex items-center space-x-1">
              <Calendar className="h-4 w-4" />
              <span>{job.postedDate}</span>
            </div>
          </div>
          
          {job.deadline && (
            <div className="flex items-center space-x-1 text-orange-500">
              <Clock className="h-4 w-4" />
              <span className="text-xs">Due {job.deadline}</span>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="flex items-center justify-between pt-4 border-t border-border/50">
        <Button variant="outline" size="sm" onClick={handleViewDetails}>
          <Eye className="mr-2 h-4 w-4" />
          View Details
        </Button>
        
        <Button 
          size="sm" 
          onClick={handleApply}
          className="bg-primary hover:bg-primary/90"
        >
          Apply Now
        </Button>
      </CardFooter>
    </Card>
  )
}