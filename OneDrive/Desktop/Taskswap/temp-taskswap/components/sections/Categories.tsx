'use client'

import Link from 'next/link'
import {
  Code,
  Palette,
  PenTool,
  TrendingUp,
  Database,
  Headphones,
  FileText,
  Settings,
  ChevronRight
} from 'lucide-react'

const categories = [
  {
    name: 'Development',
    description: 'Web & mobile apps',
    icon: Code,
    count: '1,247 jobs',
    href: '/browse-jobs?category=development'
  },
  {
    name: 'Design',
    description: 'UI/UX & graphics',
    icon: Palette,
    count: '892 jobs',
    href: '/browse-jobs?category=design'
  },
  {
    name: 'Writing',
    description: 'Content & copywriting',
    icon: PenTool,
    count: '634 jobs',
    href: '/browse-jobs?category=writing'
  },
  {
    name: 'Marketing',
    description: 'Digital & social media',
    icon: TrendingUp,
    count: '423 jobs',
    href: '/browse-jobs?category=marketing'
  },
  {
    name: 'Data Science',
    description: 'Analytics & ML',
    icon: Database,
    count: '318 jobs',
    href: '/browse-jobs?category=data-science'
  },
  {
    name: 'Customer Service',
    description: 'Support & chat',
    icon: Headphones,
    count: '267 jobs',
    href: '/browse-jobs?category=customer-service'
  },
  {
    name: 'Administrative',
    description: 'Virtual assistance',
    icon: FileText,
    count: '201 jobs',
    href: '/browse-jobs?category=administrative'
  },
  {
    name: 'Engineering',
    description: 'CAD & technical',
    icon: Settings,
    count: '156 jobs',
    href: '/browse-jobs?category=engineering'
  }
]

export default function Categories() {
  return (
    <div className="relative bg-surface-muted py-6 lg:py-8 overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute inset-y-0 right-1/2 -z-10 mr-16 w-[200%] origin-bottom-left skew-x-[-30deg] bg-gradient-to-r from-transparent via-brand/5 to-transparent shadow-xl shadow-brand/10 ring-1 ring-inset ring-white/10 md:mr-20 lg:mr-36" />
      </div>
      <div className="container mx-auto px-4 relative">
        {/* Header */}
        <div className="text-center mb-6">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-ink-heading mb-4">
            Discover Talent Across Every Industry
          </h2>
          <p className="text-lg text-ink-body max-w-3xl mx-auto leading-relaxed">
            Connect with expert freelancers in over 50+ specialized categories. From cutting-edge development to creative design, find the perfect match for your project needs.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
          {categories.map((category, index) => (
            <Link
              key={index}
              href={category.href}
              className="group bg-surface-card rounded-lg p-4 shadow-card hover:shadow-cardHover transition-all duration-200 border border-transparent hover:border-brand/20"
            >
              <div className="flex flex-col items-center text-center">
                {/* Icon */}
                <div className="w-12 h-12 bg-brand/10 rounded-lg flex items-center justify-center mb-3 group-hover:bg-brand/15 transition-colors duration-200">
                  <category.icon className="w-6 h-6 text-brand" />
                </div>

                {/* Content */}
                <h3 className="text-base font-semibold text-ink-heading mb-1 group-hover:text-brand transition-colors duration-200">
                  {category.name}
                </h3>
                <p className="text-xs text-ink-sub mb-2">
                  {category.description}
                </p>
                <p className="text-xs text-ink-sub font-medium">
                  {category.count}
                </p>

                {/* Arrow */}
                <ChevronRight className="w-4 h-4 text-ink-sub group-hover:text-brand mt-1 transform group-hover:translate-x-1 transition-all duration-200" />
              </div>
            </Link>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center">
          <Link
            href="/browse-jobs"
            className="inline-flex items-center px-8 py-3 bg-surface-base text-ink-heading border border-line hover:bg-surface-card hover:border-brand/30 rounded-md font-semibold transition-colors duration-ui"
          >
            View All Categories
            <ChevronRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </div>
    </div>
  )
}