'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { 
  Search, 
  Users, 
  Briefcase, 
  Star, 
  TrendingUp, 
  Shield, 
  Zap,
  ArrowRight,
  Play,
  CheckCircle
} from 'lucide-react'

const stats = [
  { label: 'Active Freelancers', value: '25K+', icon: Users },
  { label: 'Jobs Completed', value: '100K+', icon: CheckCircle },
  { label: 'Success Rate', value: '98%', icon: Star },
  { label: 'Client Satisfaction', value: '4.9/5', icon: TrendingUp },
]

const trustMarkers = [
  'AI-Powered Matching',
  'Secure Payments',
  '24/7 Support',
  'Quality Guarantee'
]

export default function ModernHero() {
  return (
    <section className="relative overflow-hidden bg-background">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-background to-secondary/10" />
        <div className="absolute top-5 left-5 w-40 h-40 bg-primary/20 rounded-full blur-2xl animate-pulse" />
        <div className="absolute bottom-5 right-5 w-60 h-60 bg-secondary/20 rounded-full blur-2xl animate-pulse" />
        <div className="absolute top-1/2 left-1/3 w-32 h-32 bg-brand/15 rounded-full blur-xl animate-bounce" />
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-30">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8b5cf6_1px,transparent_1px),linear-gradient(to_bottom,#8b5cf6_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>
      </div>

      <div className="relative container mx-auto px-4 py-8 lg:py-12">
        <div className="grid lg:grid-cols-2 gap-6 items-center">
          {/* Left Column - Hero Content */}
          <div className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center space-x-2">
                <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                  <Zap className="w-3 h-3 mr-1" />
                  AI-Powered Platform
                </Badge>
              </div>
              
              <h1 className="text-4xl lg:text-6xl font-bold tracking-tight">
                Find the Perfect{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-primary/80">
                  Freelancer
                </span>{' '}
                for Your Project
              </h1>
              
              <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
                Connect with top-tier freelancers through our intelligent AI matching system. 
                Post projects, discover talent, and scale your business with confidence.
              </p>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="text-lg px-8 py-6" asChild>
                <Link href="/signup?type=client">
                  <Users className="mr-2 h-5 w-5" />
                  Hire Freelancers
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              
              <Button size="lg" variant="outline" className="text-lg px-8 py-6" asChild>
                <Link href="/signup?type=freelancer">
                  <Briefcase className="mr-2 h-5 w-5" />
                  Find Work
                </Link>
              </Button>
            </div>

            {/* Trust Markers */}
            <div className="flex flex-wrap gap-3 pt-4">
              {trustMarkers.map((marker) => (
                <div key={marker} className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <CheckCircle className="h-4 w-4 text-primary" />
                  <span>{marker}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Stats Cards */}
          <div className="space-y-4">
            {/* Quick Search Card */}
            <Card className="p-4 backdrop-blur-sm bg-card/70 border-border/50 shadow-xl">
              <CardContent className="p-0 space-y-3">
                <h3 className="text-base font-semibold">Quick Job Search</h3>
                <div className="flex space-x-2">
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input 
                      placeholder="What service do you need?" 
                      className="pl-10 bg-background/50 text-sm"
                    />
                  </div>
                  <Button size="sm">Search</Button>
                </div>
                <div className="flex flex-wrap gap-1 pt-1">
                  {['Web Design', 'Mobile App', 'Content Writing', 'Data Analysis'].map((tag) => (
                    <Badge key={tag} variant="outline" className="cursor-pointer hover:bg-primary hover:text-primary-foreground transition-colors text-xs">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-2">
              {stats.map((stat, index) => (
                <Card key={index} className="p-3 backdrop-blur-sm bg-card/40 border-border/50 hover:bg-card/60 transition-all duration-200">
                  <CardContent className="p-0 space-y-1">
                    <div className="flex items-center space-x-1">
                      <stat.icon className="h-4 w-4 text-primary" />
                      <span className="text-xs text-muted-foreground">{stat.label}</span>
                    </div>
                    <div className="text-lg font-bold">{stat.value}</div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Video Demo Card */}
            <Card className="p-4 backdrop-blur-sm bg-card/30 border-border/50 hover:bg-card/50 transition-all duration-200 cursor-pointer group">
              <CardContent className="p-0">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">See How It Works</h3>
                    <p className="text-sm text-muted-foreground">2-minute demo video</p>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <Play className="h-5 w-5 text-primary ml-0.5" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

      </div>
    </section>
  )
}