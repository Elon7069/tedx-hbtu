'use client'

import { useState, useMemo } from 'react'
import { useProjects } from '@/lib/contexts/ProjectContext'
import JobCard from '@/components/jobs/JobCard'
import JobFilters from '@/components/jobs/JobFilters'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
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
  Sparkles, 
  TrendingUp,
  Filter,
  SortAsc
} from 'lucide-react'

// Mock job data with the correct interface
const mockJobs = [
  {
    id: '1',
    title: 'Full-Stack E-commerce Website Development',
    description: 'Build a modern e-commerce platform with React, Node.js, and payment integration. Need someone with proven experience in building scalable web applications and modern UI/UX design principles. The project includes user authentication, product management, shopping cart functionality, and payment processing.',
    budget: { min: 2000, max: 3000, type: 'fixed' as const },
    client: {
      name: 'Sarah Johnson',
      avatar: '',
      rating: 4.8,
      reviewsCount: 127,
      location: 'San Francisco, CA',
      totalSpent: 45000,
      verified: true
    },
    skills: ['React', 'Node.js', 'MongoDB', 'Stripe API', 'TypeScript'],
    postedDate: '2 days ago',
    deadline: 'in 2 weeks',
    proposals: 5,
    category: 'Web Development',
    experienceLevel: 'expert' as const,
    projectLength: 'medium' as const,
    saved: false
  },
  {
    id: '2',
    title: 'Mobile App UI/UX Design',
    description: 'Design intuitive user interface and experience for a fitness tracking mobile app. Looking for creative designer with modern aesthetics and understanding of mobile design principles.',
    budget: { min: 800, max: 1200, type: 'fixed' as const },
    client: {
      name: 'Mike Chen',
      avatar: '',
      rating: 4.9,
      reviewsCount: 89,
      location: 'Seattle, WA',
      totalSpent: 25000,
      verified: true
    },
    skills: ['Figma', 'Adobe XD', 'Prototyping', 'User Research'],
    postedDate: '1 day ago',
    deadline: 'in 3 weeks',
    proposals: 12,
    category: 'Design',
    experienceLevel: 'intermediate' as const,
    projectLength: 'short' as const,
    saved: true
  },
  {
    id: '3',
    title: 'Content Writing for Tech Blog',
    description: 'Write engaging, SEO-optimized articles about emerging technologies, AI, and software development. Need 10 articles per month with thorough research and technical accuracy.',
    budget: { min: 500, max: 800, type: 'fixed' as const },
    client: {
      name: 'Emma Davis',
      avatar: '',
      rating: 4.7,
      reviewsCount: 156,
      location: 'Austin, TX',
      totalSpent: 18000,
      verified: false
    },
    skills: ['Technical Writing', 'SEO', 'Research', 'WordPress'],
    postedDate: '3 days ago',
    deadline: 'ongoing',
    proposals: 8,
    category: 'Writing',
    experienceLevel: 'intermediate' as const,
    projectLength: 'long' as const,
    saved: false
  }
]

export default function BrowseJobsPage() {
  const { projects } = useProjects()
  const [filters, setFilters] = useState({
    category: '',
    budget: '',
    experienceLevel: '',
    projectLength: '',
    skills: [] as string[]
  })
  const [sortBy, setSortBy] = useState('newest')
  const [showFilters, setShowFilters] = useState(false)

  // Use mock data for now (in real app, would use projects from context or API)
  const jobs = mockJobs

  const filteredJobs = useMemo(() => {
    return jobs.filter(job => {
      // Category filter
      if (filters.category && job.category !== filters.category) {
        return false
      }
      
      // Budget filter
      if (filters.budget) {
        const [min, max] = filters.budget.split('-').map(Number)
        if (job.budget.min < min || job.budget.max > max) {
          return false
        }
      }
      
      // Experience level filter
      if (filters.experienceLevel && job.experienceLevel !== filters.experienceLevel) {
        return false
      }
      
      // Project length filter
      if (filters.projectLength && job.projectLength !== filters.projectLength) {
        return false
      }
      
      // Skills filter
      if (filters.skills.length > 0) {
        const hasMatchingSkill = filters.skills.some(skill => 
          job.skills.some(jobSkill => 
            jobSkill.toLowerCase().includes(skill.toLowerCase())
          )
        )
        if (!hasMatchingSkill) {
          return false
        }
      }
      
      return true
    })
  }, [jobs, filters])

  const sortedJobs = useMemo(() => {
    const sorted = [...filteredJobs]
    
    switch (sortBy) {
      case 'newest':
        // Mock sorting - in real app would sort by actual date
        return sorted
      case 'budget-high':
        return sorted.sort((a, b) => b.budget.max - a.budget.max)
      case 'budget-low':
        return sorted.sort((a, b) => a.budget.max - b.budget.max)
      case 'proposals':
        return sorted.sort((a, b) => a.proposals - b.proposals)
      default:
        return sorted
    }
  }, [filteredJobs, sortBy])

  const handleFilterChange = (newFilters: any) => {
    setFilters(newFilters)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border/40 bg-card/30 backdrop-blur-xl sticky top-16 z-10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Browse Projects</h1>
              <p className="text-muted-foreground mt-2">
                Discover {jobs.length}+ opportunities across every industry
              </p>
            </div>
            
            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setShowFilters(!showFilters)}
                className="gap-2"
              >
                <Filter className="h-4 w-4" />
                Filters
              </Button>
              
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-[180px]">
                  <SortAsc className="h-4 w-4" />
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="newest">Newest First</SelectItem>
                  <SelectItem value="budget-high">Highest Budget</SelectItem>
                  <SelectItem value="budget-low">Lowest Budget</SelectItem>
                  <SelectItem value="proposals">Fewest Proposals</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Filters Sidebar */}
          <div className={`lg:col-span-1 ${showFilters ? 'block' : 'hidden lg:block'}`}>
            <div className="sticky top-32">
              <JobFilters onFiltersChange={handleFilterChange} resultsCount={sortedJobs.length} />
            </div>
          </div>

          {/* Jobs List */}
          <div className="lg:col-span-3 space-y-6">
            {/* Results Summary */}
            <Card className="border-0 bg-gradient-to-r from-primary/5 to-secondary/5 backdrop-blur-sm">
              <CardContent className="p-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <Sparkles className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold">
                      {sortedJobs.length} jobs found
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Showing results based on your filters
                    </p>
                  </div>
                  {filters.category && (
                    <Badge variant="secondary" className="ml-auto">
                      {filters.category}
                    </Badge>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4">
              <Card className="text-center p-4">
                <div className="text-2xl font-bold text-primary mb-1">25K+</div>
                <div className="text-sm text-muted-foreground">Active Jobs</div>
              </Card>
              <Card className="text-center p-4">
                <div className="text-2xl font-bold text-primary mb-1">98%</div>
                <div className="text-sm text-muted-foreground">Success Rate</div>
              </Card>
              <Card className="text-center p-4 bg-gradient-to-br from-primary/5 to-secondary/5 border-primary/20">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <TrendingUp className="h-4 w-4 text-primary" />
                  <div className="text-2xl font-bold text-primary">15%</div>
                </div>
                <div className="text-sm text-muted-foreground">More Jobs This Week</div>
              </Card>
            </div>

            <Separator className="my-6" />

            {/* Job Cards */}
            <div className="space-y-4">
              {sortedJobs.map((job) => (
                <JobCard key={job.id} job={job} />
              ))}
              
              {sortedJobs.length === 0 && (
                <Card className="p-8 text-center">
                  <div className="text-muted-foreground">
                    <p className="text-lg font-medium mb-2">No jobs found</p>
                    <p>Try adjusting your filters to see more results</p>
                  </div>
                </Card>
              )}
            </div>

            {/* Load More */}
            {sortedJobs.length > 0 && (
              <div className="text-center pt-6">
                <Button variant="outline" size="lg" className="gap-2">
                  Load More Jobs
                  <TrendingUp className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}