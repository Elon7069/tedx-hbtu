'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Progress } from '@/components/ui/progress'
import { Separator } from '@/components/ui/separator'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog'
import { 
  Star, 
  MapPin, 
  Calendar, 
  DollarSign, 
  Briefcase,
  Award,
  Users,
  Clock,
  CheckCircle,
  Edit,
  Plus,
  ExternalLink,
  Download,
  MessageCircle,
  Heart,
  Share,
  TrendingUp
} from 'lucide-react'

interface FreelancerProfileProps {
  freelancer: {
    id: string
    name: string
    title: string
    avatar?: string
    location: string
    joinDate: string
    hourlyRate: number
    totalEarned: number
    jobsCompleted: number
    rating: number
    reviewsCount: number
    responseTime: string
    skills: string[]
    languages: { name: string; level: string }[]
    bio: string
    availability: string
    portfolio: { title: string; image: string; description: string; url: string }[]
    experience: { company: string; role: string; duration: string; description: string }[]
    education: { school: string; degree: string; year: string }[]
    certifications: { name: string; issuer: string; year: string }[]
    reviews: { id: string; client: string; rating: number; comment: string; project: string; date: string }[]
    isOnline: boolean
    verified: boolean
    topRated: boolean
  }
  isOwnProfile?: boolean
}

const mockFreelancer = {
  id: '1',
  name: 'Sarah Johnson',
  title: 'Full-Stack Developer & UI/UX Designer',
  avatar: '',
  location: 'San Francisco, CA',
  joinDate: '2022-03-15',
  hourlyRate: 85,
  totalEarned: 124500,
  jobsCompleted: 87,
  rating: 4.9,
  reviewsCount: 73,
  responseTime: '< 1 hour',
  skills: ['React', 'Node.js', 'TypeScript', 'Python', 'Figma', 'UI/UX Design', 'MongoDB', 'AWS'],
  languages: [
    { name: 'English', level: 'Native' },
    { name: 'Spanish', level: 'Conversational' },
    { name: 'French', level: 'Basic' }
  ],
  bio: "I'm a passionate full-stack developer with 6+ years of experience building scalable web applications and beautiful user interfaces. I specialize in React, Node.js, and modern web technologies, with a strong background in UI/UX design. I've helped 80+ businesses transform their digital presence and increase user engagement by up to 300%.",
  availability: 'Available now',
  portfolio: [
    {
      title: 'E-commerce Platform',
      image: '/api/placeholder/400/300',
      description: 'Modern React-based e-commerce platform with advanced filtering and checkout.',
      url: 'https://example.com'
    },
    {
      title: 'SaaS Dashboard',
      image: '/api/placeholder/400/300',
      description: 'Clean and intuitive dashboard for a B2B SaaS application.',
      url: 'https://example.com'
    },
    {
      title: 'Mobile App Design',
      image: '/api/placeholder/400/300',
      description: 'Complete mobile app design system for fitness tracking app.',
      url: 'https://example.com'
    }
  ],
  experience: [
    {
      company: 'Tech Innovations Inc.',
      role: 'Senior Full-Stack Developer',
      duration: '2021 - Present',
      description: 'Led development of customer-facing web applications serving 100K+ users'
    },
    {
      company: 'Startup Studios',
      role: 'Full-Stack Developer',
      duration: '2019 - 2021',
      description: 'Built MVPs and prototypes for various startup projects'
    }
  ],
  education: [
    {
      school: 'Stanford University',
      degree: 'B.S. Computer Science',
      year: '2019'
    }
  ],
  certifications: [
    {
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      year: '2023'
    },
    {
      name: 'Google UX Design Certificate',
      issuer: 'Google',
      year: '2022'
    }
  ],
  reviews: [
    {
      id: '1',
      client: 'Mike Chen',
      rating: 5,
      comment: 'Exceptional work! Sarah delivered beyond expectations and was very professional throughout the project.',
      project: 'E-commerce Website',
      date: '2024-01-10'
    },
    {
      id: '2',
      client: 'Emma Wilson',
      rating: 5,
      comment: 'Great communication and high-quality code. Will definitely work with Sarah again.',
      project: 'React Dashboard',
      date: '2024-01-05'
    }
  ],
  isOnline: true,
  verified: true,
  topRated: true
}

export default function FreelancerProfile({ 
  freelancer = mockFreelancer, 
  isOwnProfile = false 
}: FreelancerProfileProps) {
  const [isSaved, setIsSaved] = useState(false)

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long' 
    })
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Left Column - Profile Info */}
          <div className="lg:col-span-1 space-y-6">
            {/* Main Profile Card */}
            <Card>
              <CardContent className="p-6">
                <div className="text-center space-y-4">
                  <div className="relative inline-block">
                    <Avatar className="w-24 h-24">
                      <AvatarImage src={freelancer.avatar} alt={freelancer.name} />
                      <AvatarFallback className="bg-primary text-primary-foreground text-2xl">
                        {getInitials(freelancer.name)}
                      </AvatarFallback>
                    </Avatar>
                    {freelancer.isOnline && (
                      <div className="absolute bottom-2 right-2 w-6 h-6 bg-green-500 border-4 border-background rounded-full"></div>
                    )}
                  </div>

                  <div className="space-y-2">
                    <div className="flex items-center justify-center space-x-2">
                      <h1 className="text-2xl font-bold">{freelancer.name}</h1>
                      {freelancer.verified && (
                        <CheckCircle className="w-6 h-6 text-primary" />
                      )}
                    </div>
                    
                    {freelancer.topRated && (
                      <Badge className="bg-gradient-to-r from-yellow-500 to-orange-500 border-0">
                        <Award className="w-3 h-3 mr-1" />
                        Top Rated Plus
                      </Badge>
                    )}
                    
                    <p className="text-lg text-muted-foreground">{freelancer.title}</p>
                    
                    <div className="flex items-center justify-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <MapPin className="w-4 h-4" />
                        <span>{freelancer.location}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>Since {formatDate(freelancer.joinDate)}</span>
                      </div>
                    </div>

                    <div className="flex items-center justify-center space-x-1">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(freelancer.rating) 
                                ? 'fill-yellow-400 text-yellow-400' 
                                : 'text-gray-300'
                            }`}
                          />
                        ))}
                      </div>
                      <span className="font-medium">{freelancer.rating}</span>
                      <span className="text-muted-foreground">({freelancer.reviewsCount} reviews)</span>
                    </div>
                  </div>

                  <div className="pt-4 space-y-3">
                    {isOwnProfile ? (
                      <Button className="w-full">
                        <Edit className="w-4 h-4 mr-2" />
                        Edit Profile
                      </Button>
                    ) : (
                      <>
                        <Button className="w-full">
                          <MessageCircle className="w-4 h-4 mr-2" />
                          Contact Me
                        </Button>
                        <div className="flex space-x-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1"
                            onClick={() => setIsSaved(!isSaved)}
                          >
                            <Heart className={`w-4 h-4 mr-2 ${isSaved ? 'fill-red-500 text-red-500' : ''}`} />
                            {isSaved ? 'Saved' : 'Save'}
                          </Button>
                          <Button variant="outline" size="sm" className="flex-1">
                            <Share className="w-4 h-4 mr-2" />
                            Share
                          </Button>
                        </div>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Stats Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Hourly Rate</span>
                    </div>
                    <span className="font-medium">${freelancer.hourlyRate}/hr</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <TrendingUp className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Total Earned</span>
                    </div>
                    <span className="font-medium">${freelancer.totalEarned.toLocaleString()}+</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Briefcase className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Jobs Completed</span>
                    </div>
                    <span className="font-medium">{freelancer.jobsCompleted}</span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      <span className="text-sm">Response Time</span>
                    </div>
                    <span className="font-medium">{freelancer.responseTime}</span>
                  </div>
                </div>
                
                <Separator />
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span>Profile Completion</span>
                    <span>95%</span>
                  </div>
                  <Progress value={95} className="h-2" />
                </div>
              </CardContent>
            </Card>

            {/* Skills Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Skills</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {freelancer.skills.map((skill) => (
                    <Badge key={skill} variant="secondary">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Languages Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Languages</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  {freelancer.languages.map((lang, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <span className="font-medium">{lang.name}</span>
                      <Badge variant="outline" className="text-xs">
                        {lang.level}
                      </Badge>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column - Detailed Info */}
          <div className="lg:col-span-2">
            <Tabs defaultValue="overview" className="space-y-6">
              <TabsList>
                <TabsTrigger value="overview">Overview</TabsTrigger>
                <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
                <TabsTrigger value="experience">Experience</TabsTrigger>
                <TabsTrigger value="reviews">Reviews</TabsTrigger>
              </TabsList>

              <TabsContent value="overview" className="space-y-6">
                {/* Bio Card */}
                <Card>
                  <CardHeader>
                    <CardTitle>About Me</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground leading-relaxed">
                      {freelancer.bio}
                    </p>
                  </CardContent>
                </Card>

                {/* Availability Card */}
                <Card>
                  <CardHeader>
                    <CardTitle>Availability</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                      <span className="text-green-600 font-medium">{freelancer.availability}</span>
                    </div>
                    <p className="text-sm text-muted-foreground mt-2">
                      30+ hours per week - More than 6 months
                    </p>
                  </CardContent>
                </Card>

                {/* Certifications */}
                <Card>
                  <CardHeader>
                    <CardTitle>Certifications</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {freelancer.certifications.map((cert, index) => (
                        <div key={index} className="flex items-start space-x-3">
                          <Award className="w-5 h-5 text-primary mt-0.5" />
                          <div>
                            <h4 className="font-medium">{cert.name}</h4>
                            <p className="text-sm text-muted-foreground">{cert.issuer} • {cert.year}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="portfolio" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {freelancer.portfolio.map((item, index) => (
                    <Card key={index} className="group hover:shadow-lg transition-shadow">
                      <CardContent className="p-0">
                        <div className="aspect-video bg-muted rounded-t-lg flex items-center justify-center">
                          <span className="text-muted-foreground">Portfolio Image</span>
                        </div>
                        <div className="p-6">
                          <h3 className="font-semibold mb-2">{item.title}</h3>
                          <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                          <Button variant="outline" size="sm" className="w-full">
                            <ExternalLink className="w-4 h-4 mr-2" />
                            View Project
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>

              <TabsContent value="experience" className="space-y-6">
                {/* Work Experience */}
                <Card>
                  <CardHeader>
                    <CardTitle>Work Experience</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-6">
                      {freelancer.experience.map((exp, index) => (
                        <div key={index} className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                            <Briefcase className="w-6 h-6 text-primary" />
                          </div>
                          <div className="flex-1">
                            <h4 className="font-semibold">{exp.role}</h4>
                            <p className="text-muted-foreground">{exp.company}</p>
                            <p className="text-sm text-muted-foreground mb-2">{exp.duration}</p>
                            <p className="text-sm">{exp.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Education */}
                <Card>
                  <CardHeader>
                    <CardTitle>Education</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {freelancer.education.map((edu, index) => (
                        <div key={index} className="flex items-start space-x-4">
                          <div className="w-12 h-12 bg-secondary/10 rounded-lg flex items-center justify-center">
                            <Award className="w-6 h-6 text-secondary" />
                          </div>
                          <div>
                            <h4 className="font-semibold">{edu.degree}</h4>
                            <p className="text-muted-foreground">{edu.school}</p>
                            <p className="text-sm text-muted-foreground">{edu.year}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="reviews" className="space-y-6">
                <div className="space-y-6">
                  {freelancer.reviews.map((review) => (
                    <Card key={review.id}>
                      <CardContent className="p-6">
                        <div className="flex items-start justify-between mb-4">
                          <div className="flex items-center space-x-3">
                            <Avatar className="w-10 h-10">
                              <AvatarFallback>
                                {getInitials(review.client)}
                              </AvatarFallback>
                            </Avatar>
                            <div>
                              <h4 className="font-medium">{review.client}</h4>
                              <p className="text-sm text-muted-foreground">{review.project}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <div className="flex items-center space-x-1">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  className={`w-4 h-4 ${
                                    i < review.rating 
                                      ? 'fill-yellow-400 text-yellow-400' 
                                      : 'text-gray-300'
                                  }`}
                                />
                              ))}
                            </div>
                            <p className="text-sm text-muted-foreground">{review.date}</p>
                          </div>
                        </div>
                        <p className="text-muted-foreground">{review.comment}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}