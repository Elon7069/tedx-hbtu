import { 
  Plus,
  Search, 
  CreditCard,
  ChevronRight,
  CheckCircle,
  Shield,
  Users
} from 'lucide-react'
import Link from 'next/link'

const steps = [
  {
    number: 1,
    title: 'Post',
    subtitle: 'Post your job',
    description: 'Describe your project, set your budget, and get proposals from verified freelancers within hours.',
    icon: Plus,
    features: [
      'AI-powered job posting wizard',
      'Smart budget recommendations', 
      'Instant freelancer matching'
    ],
    cta: 'Post a Job',
    ctaHref: '/post-job'
  },
  {
    number: 2,
    title: 'Bid',
    subtitle: 'Review proposals',
    description: 'Compare proposals, review portfolios, and choose the perfect freelancer for your project.',
    icon: Search,
    features: [
      'Quality-scored proposals',
      'Verified freelancer profiles',
      'AI-assisted selection'
    ],
    cta: 'Browse Talent',
    ctaHref: '/browse-jobs'
  },
  {
    number: 3,
    title: 'Pay',
    subtitle: 'Secure payment',
    description: 'Pay 10% upfront, work collaborates, then release the remaining 90% when satisfied.',
    icon: CreditCard,
    features: [
      '10% upfront, 90% on completion',
      'Escrow protection',
      'Full refund guarantee'
    ],
    cta: 'Learn More',
    ctaHref: '/how-it-works'
  }
]

const trustElements = [
  {
    icon: Shield,
    title: 'Secure Payments',
    description: 'Your money is protected with our escrow system'
  },
  {
    icon: CheckCircle,
    title: 'Verified Freelancers',
    description: 'All freelancers are pre-screened and verified'
  },
  {
    icon: Users,
    title: 'Quality Guarantee',
    description: '98% client satisfaction with money-back guarantee'
  }
]

export default function HowItWorks() {
  return (
    <div className="bg-surface-base py-16 lg:py-24">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-h1 text-ink-heading mb-4">
            How TaskSwap Works
          </h2>
          <p className="text-lg text-ink-body max-w-2xl mx-auto">
            Get your project done in three simple steps. Our AI-powered platform makes finding and working with freelancers effortless.
          </p>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12 mb-16">
          {steps.map((step, index) => (
            <div key={step.number} className="relative">
              {/* Connection Line (desktop only) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-16 -right-6 w-12 h-0.5 bg-brand/20 z-10">
                  <ChevronRight className="absolute -right-2 -top-2 h-5 w-5 text-brand/40" />
                </div>
              )}

              {/* Step Card */}
              <div className="bg-surface-card rounded-lg p-8 shadow-card hover:shadow-cardHover transition-shadow duration-ui h-full">
                {/* Step Number & Icon */}
                <div className="flex items-center mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-brand rounded-lg flex items-center justify-center text-white mr-4">
                    <step.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="flex items-center mb-1">
                      <span className="text-sm font-semibold text-brand bg-brand/10 px-2 py-1 rounded-full mr-2">
                        Step {step.number}
                      </span>
                      <h3 className="text-xl font-bold text-ink-heading">{step.title}</h3>
                    </div>
                    <p className="text-sm text-ink-sub">{step.subtitle}</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-ink-body mb-6 leading-relaxed">
                  {step.description}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {step.features.map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-center text-sm">
                      <CheckCircle className="w-4 h-4 text-success mr-3 flex-shrink-0" />
                      <span className="text-ink-body">{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <Link
                  href={step.ctaHref}
                  className="inline-flex items-center w-full justify-center px-4 py-2 bg-brand/5 hover:bg-brand/10 text-brand rounded-md transition-colors duration-ui font-medium"
                >
                  {step.cta}
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Elements */}
        <div className="border-t border-line pt-16">
          <div className="text-center mb-12">
            <h3 className="text-h2 text-ink-heading mb-4">
              Why clients trust TaskSwap
            </h3>
            <p className="text-ink-body">
              Join thousands of satisfied clients who've completed projects safely and successfully
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {trustElements.map((element, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-brand/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <element.icon className="w-8 h-8 text-brand" />
                </div>
                <h4 className="text-lg font-semibold text-ink-heading mb-2">
                  {element.title}
                </h4>
                <p className="text-ink-body">
                  {element.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 pt-16 border-t border-line">
          <h3 className="text-h2 text-ink-heading mb-4">
            Ready to get started?
          </h3>
          <p className="text-lg text-ink-body mb-8 max-w-2xl mx-auto">
            Join thousands of clients and freelancers who are already using TaskSwap to get work done.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/post-job"
              className="inline-flex items-center justify-center px-8 py-3 bg-brand text-white hover:bg-brand-hover rounded-md font-semibold transition-colors duration-ui"
            >
              <Plus className="w-5 h-5 mr-2" />
              Post Your First Job
            </Link>
            <Link
              href="/browse-jobs"
              className="inline-flex items-center justify-center px-8 py-3 bg-surface-base text-ink-heading border border-line hover:bg-surface-muted rounded-md font-semibold transition-colors duration-ui"
            >
              <Search className="w-5 h-5 mr-2" />
              Find Work as Freelancer
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}