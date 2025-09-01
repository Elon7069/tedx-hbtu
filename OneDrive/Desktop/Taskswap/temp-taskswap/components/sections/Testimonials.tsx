import { Star, Shield, CheckCircle, Award, TrendingUp, Users } from 'lucide-react'
import Image from 'next/image'

const testimonials = [
  {
    id: 1,
    body: 'TaskSwap\'s AI matching is incredible. I found the perfect developer for my project in less than 24 hours. The quality of talent is outstanding.',
    author: {
      name: 'Sarah Chen',
      role: 'Startup Founder',
      imageUrl: 'https://images.unsplash.com/photo-1494790108755-2616b2e74895?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80',
    },
    rating: 5,
  },
  {
    id: 2,
    body: 'As a freelancer, TaskSwap has completely changed my business. The AI recommendations are spot-on and I\'m earning 40% more than on other platforms.',
    author: {
      name: 'Marcus Rodriguez',
      role: 'Full Stack Developer',
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=387&q=80',
    },
    rating: 5,
  },
  {
    id: 3,
    body: 'The smart proposal feature helped me win projects I never thought possible. TaskSwap truly understands what clients are looking for.',
    author: {
      name: 'Emily Johnson',
      role: 'UX/UI Designer',
      imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1170&q=80',
    },
    rating: 5,
  },
]

const trustBadges = [
  {
    icon: Shield,
    title: 'Secure Payments',
    description: 'Escrow protection'
  },
  {
    icon: CheckCircle,
    title: 'Verified Freelancers',
    description: 'Background checked'
  },
  {
    icon: Award,
    title: 'Quality Guarantee',
    description: '98% satisfaction rate'
  },
  {
    icon: TrendingUp,
    title: 'AI-Powered Matching',
    description: 'Smart recommendations'
  }
]

export default function Testimonials() {
  return (
    <div className="bg-surface-base py-6 lg:py-8">
      <div className="container mx-auto px-4">
        {/* Trust Badges Section */}
        <div className="text-center mb-6">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-ink-heading mb-3">
            Trusted by 100,000+ Global Professionals
          </h2>
          <p className="text-base text-ink-body max-w-4xl mx-auto mb-4 leading-normal">
            Join an elite community of industry-leading freelancers and Fortune 500 companies who rely on TaskSwap's AI-powered platform to accelerate their success and achieve remarkable project outcomes.
          </p>
          
          {/* Trust Badges Grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
            {trustBadges.map((badge, index) => (
              <div key={index} className="text-center">
                <div className="w-12 h-12 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-2">
                  <badge.icon className="w-6 h-6 text-brand" />
                </div>
                <h3 className="text-sm font-semibold text-ink-heading mb-1">
                  {badge.title}
                </h3>
                <p className="text-xs text-ink-sub">
                  {badge.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonials Section */}
        <div className="bg-surface-muted rounded-xl p-4 lg:p-6">
          <div className="text-center mb-4">
            <h3 className="text-xl md:text-2xl font-bold text-ink-heading mb-2">
              Success Stories from Our Elite Community
            </h3>
            <p className="text-sm text-ink-body max-w-3xl mx-auto leading-normal">
              Discover how top-tier freelancers and industry-leading companies are transforming their business outcomes through TaskSwap's revolutionary AI-powered ecosystem
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="bg-surface-card rounded-lg p-4 shadow-card">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                  ))}
                </div>
                <blockquote className="text-ink-body mb-6 leading-relaxed">
                  "{testimonial.body}"
                </blockquote>
                <div className="flex items-center">
                  <Image
                    className="h-10 w-10 rounded-full"
                    src={testimonial.author.imageUrl}
                    alt={testimonial.author.name}
                    width={40}
                    height={40}
                  />
                  <div className="ml-3">
                    <div className="text-small font-semibold text-ink-heading">
                      {testimonial.author.name}
                    </div>
                    <div className="text-small text-ink-sub">
                      {testimonial.author.role}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}