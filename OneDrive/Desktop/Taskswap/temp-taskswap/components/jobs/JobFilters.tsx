'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { Badge } from '@/components/ui/badge'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { 
  Search, 
  Filter, 
  X, 
  DollarSign,
  Clock,
  MapPin,
  Briefcase,
  Star
} from 'lucide-react'

interface FilterState {
  search: string
  category: string
  budget: { min: string; max: string; type: 'fixed' | 'hourly' | 'any' }
  experienceLevel: string[]
  projectLength: string
  location: string
  clientRating: string
  skills: string[]
}

interface JobFiltersProps {
  onFiltersChange: (filters: FilterState) => void
  resultsCount: number
}

const categories = [
  'Web Development',
  'Mobile Development',
  'Design & Creative',
  'Writing & Translation',
  'Digital Marketing',
  'Video & Animation',
  'Music & Audio',
  'Programming & Tech',
  'Business',
  'Data Science & Analytics'
]

const popularSkills = [
  'React', 'Node.js', 'Python', 'WordPress', 'Figma',
  'Shopify', 'JavaScript', 'PHP', 'iOS', 'Android',
  'UI/UX Design', 'Content Writing', 'SEO', 'Social Media',
  'Data Analysis', 'Machine Learning', 'DevOps', 'AWS'
]

export default function JobFilters({ onFiltersChange, resultsCount }: JobFiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    search: '',
    category: '',
    budget: { min: '', max: '', type: 'any' },
    experienceLevel: [],
    projectLength: '',
    location: '',
    clientRating: '',
    skills: []
  })

  const [isOpen, setIsOpen] = useState(false)

  const updateFilters = (newFilters: Partial<FilterState>) => {
    const updatedFilters = { ...filters, ...newFilters }
    setFilters(updatedFilters)
    onFiltersChange(updatedFilters)
  }

  const toggleExperienceLevel = (level: string) => {
    const newLevels = filters.experienceLevel.includes(level)
      ? filters.experienceLevel.filter(l => l !== level)
      : [...filters.experienceLevel, level]
    updateFilters({ experienceLevel: newLevels })
  }

  const toggleSkill = (skill: string) => {
    const newSkills = filters.skills.includes(skill)
      ? filters.skills.filter(s => s !== skill)
      : [...filters.skills, skill]
    updateFilters({ skills: newSkills })
  }

  const clearAllFilters = () => {
    const clearedFilters: FilterState = {
      search: '',
      category: '',
      budget: { min: '', max: '', type: 'any' },
      experienceLevel: [],
      projectLength: '',
      location: '',
      clientRating: '',
      skills: []
    }
    setFilters(clearedFilters)
    onFiltersChange(clearedFilters)
  }

  const getActiveFiltersCount = () => {
    let count = 0
    if (filters.search) count++
    if (filters.category) count++
    if (filters.budget.min || filters.budget.max || filters.budget.type !== 'any') count++
    if (filters.experienceLevel.length > 0) count++
    if (filters.projectLength) count++
    if (filters.location) count++
    if (filters.clientRating) count++
    if (filters.skills.length > 0) count++
    return count
  }

  return (
    <div className="space-y-6">
      {/* Search and Quick Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="space-y-4">
            {/* Search Bar */}
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search projects, skills, or keywords..."
                value={filters.search}
                onChange={(e) => updateFilters({ search: e.target.value })}
                className="pl-10"
              />
            </div>

            {/* Quick Filters */}
            <div className="flex flex-wrap gap-2">
              <Button
                variant={isOpen ? "default" : "outline"}
                size="sm"
                onClick={() => setIsOpen(!isOpen)}
              >
                <Filter className="mr-2 h-4 w-4" />
                Filters
                {getActiveFiltersCount() > 0 && (
                  <Badge variant="secondary" className="ml-2 h-5 w-5 rounded-full p-0 text-xs">
                    {getActiveFiltersCount()}
                  </Badge>
                )}
              </Button>
              
              {getActiveFiltersCount() > 0 && (
                <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                  <X className="mr-2 h-4 w-4" />
                  Clear All
                </Button>
              )}
            </div>

            {/* Results Count */}
            <div className="text-sm text-muted-foreground">
              {(resultsCount || 0).toLocaleString()} jobs found
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Detailed Filters */}
      {isOpen && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center justify-between">
              Filter Jobs
              <Button variant="ghost" size="sm" onClick={() => setIsOpen(false)}>
                <X className="h-4 w-4" />
              </Button>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Accordion type="multiple" className="w-full">
              {/* Category */}
              <AccordionItem value="category">
                <AccordionTrigger>
                  <div className="flex items-center space-x-2">
                    <Briefcase className="h-4 w-4" />
                    <span>Category</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <Select value={filters.category} onValueChange={(value) => updateFilters({ category: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select a category" />
                    </SelectTrigger>
                    <SelectContent>
                      {categories.map((category) => (
                        <SelectItem key={category} value={category}>
                          {category}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </AccordionContent>
              </AccordionItem>

              {/* Budget */}
              <AccordionItem value="budget">
                <AccordionTrigger>
                  <div className="flex items-center space-x-2">
                    <DollarSign className="h-4 w-4" />
                    <span>Budget</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="space-y-4">
                  <div className="space-y-2">
                    <Label className="text-sm">Budget Type</Label>
                    <Select 
                      value={filters.budget.type} 
                      onValueChange={(value: 'fixed' | 'hourly' | 'any') => 
                        updateFilters({ budget: { ...filters.budget, type: value } })
                      }
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="any">Any</SelectItem>
                        <SelectItem value="fixed">Fixed Price</SelectItem>
                        <SelectItem value="hourly">Hourly Rate</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-sm">Min Budget ($)</Label>
                      <Input
                        type="number"
                        placeholder="0"
                        value={filters.budget.min}
                        onChange={(e) => updateFilters({ 
                          budget: { ...filters.budget, min: e.target.value } 
                        })}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-sm">Max Budget ($)</Label>
                      <Input
                        type="number"
                        placeholder="10000"
                        value={filters.budget.max}
                        onChange={(e) => updateFilters({ 
                          budget: { ...filters.budget, max: e.target.value } 
                        })}
                      />
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Experience Level */}
              <AccordionItem value="experience">
                <AccordionTrigger>Experience Level</AccordionTrigger>
                <AccordionContent>
                  <div className="space-y-2">
                    {['Entry Level', 'Intermediate', 'Expert'].map((level) => (
                      <div key={level} className="flex items-center space-x-2">
                        <input
                          type="checkbox"
                          id={level}
                          checked={filters.experienceLevel.includes(level.toLowerCase().replace(' ', ''))}
                          onChange={() => toggleExperienceLevel(level.toLowerCase().replace(' ', ''))}
                          className="rounded border-border"
                        />
                        <Label htmlFor={level} className="text-sm cursor-pointer">
                          {level}
                        </Label>
                      </div>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              {/* Project Length */}
              <AccordionItem value="length">
                <AccordionTrigger>
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span>Project Length</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <Select value={filters.projectLength} onValueChange={(value) => updateFilters({ projectLength: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select project length" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="short">Less than 1 month</SelectItem>
                      <SelectItem value="medium">1-3 months</SelectItem>
                      <SelectItem value="long">More than 3 months</SelectItem>
                    </SelectContent>
                  </Select>
                </AccordionContent>
              </AccordionItem>

              {/* Location */}
              <AccordionItem value="location">
                <AccordionTrigger>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4" />
                    <span>Client Location</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <Input
                    placeholder="Enter country or region"
                    value={filters.location}
                    onChange={(e) => updateFilters({ location: e.target.value })}
                  />
                </AccordionContent>
              </AccordionItem>

              {/* Client Rating */}
              <AccordionItem value="rating">
                <AccordionTrigger>
                  <div className="flex items-center space-x-2">
                    <Star className="h-4 w-4" />
                    <span>Client Rating</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <Select value={filters.clientRating} onValueChange={(value) => updateFilters({ clientRating: value })}>
                    <SelectTrigger>
                      <SelectValue placeholder="Minimum rating" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="4.5">4.5+ stars</SelectItem>
                      <SelectItem value="4">4+ stars</SelectItem>
                      <SelectItem value="3.5">3.5+ stars</SelectItem>
                      <SelectItem value="3">3+ stars</SelectItem>
                    </SelectContent>
                  </Select>
                </AccordionContent>
              </AccordionItem>

              {/* Skills */}
              <AccordionItem value="skills">
                <AccordionTrigger>Skills</AccordionTrigger>
                <AccordionContent className="space-y-3">
                  <div className="flex flex-wrap gap-2">
                    {popularSkills.map((skill) => (
                      <Badge
                        key={skill}
                        variant={filters.skills.includes(skill) ? "default" : "outline"}
                        className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors"
                        onClick={() => toggleSkill(skill)}
                      >
                        {skill}
                        {filters.skills.includes(skill) && (
                          <X className="ml-1 h-3 w-3" />
                        )}
                      </Badge>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>

            <Separator className="my-4" />

            <div className="flex justify-between">
              <Button variant="outline" onClick={clearAllFilters}>
                Clear All
              </Button>
              <Button onClick={() => setIsOpen(false)}>
                Apply Filters
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Active Filters Display */}
      {getActiveFiltersCount() > 0 && (
        <Card>
          <CardContent className="p-4">
            <div className="space-y-2">
              <div className="text-sm font-medium">Active Filters:</div>
              <div className="flex flex-wrap gap-2">
                {filters.category && (
                  <Badge variant="secondary" className="flex items-center gap-1">
                    {filters.category}
                    <X 
                      className="h-3 w-3 cursor-pointer" 
                      onClick={() => updateFilters({ category: '' })}
                    />
                  </Badge>
                )}
                {filters.experienceLevel.map((level) => (
                  <Badge key={level} variant="secondary" className="flex items-center gap-1">
                    {level}
                    <X 
                      className="h-3 w-3 cursor-pointer" 
                      onClick={() => toggleExperienceLevel(level)}
                    />
                  </Badge>
                ))}
                {filters.skills.map((skill) => (
                  <Badge key={skill} variant="secondary" className="flex items-center gap-1">
                    {skill}
                    <X 
                      className="h-3 w-3 cursor-pointer" 
                      onClick={() => toggleSkill(skill)}
                    />
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}