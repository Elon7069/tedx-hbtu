import Link from 'next/link'
import {
  UserPlusIcon,
  MagnifyingGlassIcon,
  ChatBubbleLeftRightIcon,
  CheckCircleIcon,
  CpuChipIcon,
  LightBulbIcon,
  RocketLaunchIcon,
  ShieldCheckIcon
} from '@heroicons/react/24/outline'

const steps = [
  {
    id: 1,
    name: 'Sign Up & Create Profile',
    description: 'Join TaskSwap in seconds with Google or email. Our AI analyzes your skills and preferences to create an optimized profile.',
    icon: UserPlusIcon,
    details: [
      'Quick registration process',
      'AI-powered profile optimization',
      'Skill assessment and verification',
      'Professional portfolio setup'
    ]
  },
  {
    id: 2,
    name: 'Get Smart Matches',
    description: 'Our advanced AI instantly connects you with perfect opportunities based on your skills, experience, and preferences.',
    icon: CpuChipIcon,
    details: [
      'AI-powered project matching',
      'Personalized recommendations',
      'Real-time opportunity alerts',
      'Quality score filtering'
    ]
  },
  {
    id: 3,
    name: 'Apply with AI Assistance',
    description: 'Use our AI-powered proposal writer to craft compelling applications that stand out and win more projects.',
    icon: LightBulbIcon,
    details: [
      'AI proposal generation',
      'Custom pitch optimization',
      'Success rate analytics',
      'Competitive pricing insights'
    ]
  },
  {
    id: 4,
    name: 'Collaborate & Deliver',
    description: 'Work seamlessly with built-in tools, milestone tracking, and secure communication channels.',
    icon: ChatBubbleLeftRightIcon,
    details: [
      'Integrated messaging system',
      'Milestone-based payments',
      'File sharing and collaboration',
      'Progress tracking tools'
    ]
  },
  {
    id: 5,
    name: 'Get Paid Securely',
    description: 'Receive payments instantly with our secure escrow system and multiple payment options.',
    icon: CheckCircleIcon,
    details: [
      'Automated escrow protection',
      'Multiple payment methods',
      'Instant fund releases',
      'Transaction security'
    ]
  }
]

const benefits = [
  {
    title: 'For Freelancers',
    icon: RocketLaunchIcon,
    features: [
      'Find high-quality projects faster',
      'AI-optimized proposals increase win rates by 40%',
      'Secure payments with escrow protection',
      'Build your reputation with verified reviews',
      'Access global client network'
    ],
    cta: 'Start Freelancing',
    href: '/signup'
  },
  {
    title: 'For Clients',
    icon: ShieldCheckIcon,
    features: [
      'Get matched with pre-vetted talent',
      'AI screening saves 80% of hiring time',
      'Pay only for completed milestones',
      'Access to global talent pool',
      'Quality guarantee on all projects'
    ],
    cta: 'Post a Project',
    href: '/signup'
  }
]

const faqs = [
  {
    question: 'How does the AI matching work?',
    answer: 'Our AI analyzes your skills, work history, preferences, and project requirements to create perfect matches. It considers factors like expertise level, availability, budget, and working style to connect you with the most relevant opportunities.'
  },
  {
    question: 'Is TaskSwap free to use?',
    answer: 'Yes! Creating an account and browsing projects is completely free. We only charge a small service fee when you successfully complete a project, ensuring our interests are aligned with your success.'
  },
  {
    question: 'How does payment security work?',
    answer: 'All payments go through our secure escrow system. Funds are held safely until project milestones are completed and approved. This protects both freelancers and clients throughout the entire project lifecycle.'
  },
  {
    question: 'What makes TaskSwap different?',
    answer: 'Our AI-powered platform provides intelligent matching, smart proposal assistance, and automated workflow optimization. This means less time searching and applying, and more time doing what you do best.'
  }
]

export default function HowItWorksPage() {
  return (
    <>
      <Header />
      <main className="bg-white">
        {/* Hero Section */}
        <div className="relative isolate px-6 pt-14 lg:px-8">
          <div className="mx-auto max-w-4xl py-16 sm:py-24">
            <div className="text-center">
              <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
                How TaskSwap{' '}
                <span className="gradient-text">Works</span>
              </h1>
              <p className="mt-6 text-lg leading-8 text-gray-600 max-w-2xl mx-auto">
                Discover how our AI-powered platform revolutionizes freelancing with intelligent matching, 
                smart proposals, and seamless collaboration.
              </p>
            </div>
          </div>
        </div>

        {/* Steps Section */}
        <div className="bg-gray-50 py-24">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Simple process, powerful results
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Get started in minutes and experience the future of freelancing
              </p>
            </div>

            <div className="space-y-16">
              {steps.map((step, index) => (
                <div key={step.id} className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
                  {/* Icon and Step Number */}
                  <div className="flex-shrink-0 relative">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary-600 text-white shadow-lg">
                      <step.icon className="h-10 w-10" />
                    </div>
                    <div className="absolute -top-2 -right-2 bg-secondary-600 text-white text-sm font-bold rounded-full h-8 w-8 flex items-center justify-center">
                      {step.id}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 text-center lg:text-left">
                    <h3 className="text-2xl font-bold text-gray-900 mb-4">
                      {step.name}
                    </h3>
                    <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                      {step.description}
                    </p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {step.details.map((detail, detailIndex) => (
                        <div key={detailIndex} className="flex items-center">
                          <CheckCircleIcon className="h-5 w-5 text-green-500 mr-2 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Arrow (except for last step) */}
                  {index < steps.length - 1 && (
                    <div className="hidden lg:block absolute left-1/2 transform translate-y-20">
                      <svg className="w-8 h-16 text-primary-300" fill="none" viewBox="0 0 24 48">
                        <path
                          d="M12 4L12 44M6 38L12 44L18 38"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Benefits Section */}
        <div className="py-24 bg-white">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Built for everyone
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Whether you're a freelancer or client, TaskSwap has everything you need to succeed
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {benefits.map((benefit, index) => (
                <div key={index} className="card text-center lg:text-left">
                  <div className="flex justify-center lg:justify-start mb-6">
                    <div className="p-4 bg-primary-100 rounded-full">
                      <benefit.icon className="h-8 w-8 text-primary-600" />
                    </div>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">{benefit.title}</h3>
                  <ul className="space-y-3 mb-8">
                    {benefit.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-start">
                        <CheckCircleIcon className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-600">{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <Link href={benefit.href} className="btn-primary inline-block">
                    {benefit.cta}
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="bg-gray-50 py-24">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Frequently Asked Questions
              </h2>
              <p className="mt-4 text-lg text-gray-600">
                Got questions? We have answers.
              </p>
            </div>

            <div className="space-y-6">
              {faqs.map((faq, index) => (
                <div key={index} className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-3">
                    {faq.question}
                  </h3>
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-primary-600 py-16">
          <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
            <h2 className="text-3xl font-bold text-white mb-4">
              Ready to get started?
            </h2>
            <p className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto">
              Join thousands of freelancers and clients who are already using AI to transform their work
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/signup"
                className="bg-white text-primary-600 px-8 py-3 rounded-lg font-semibold hover:bg-gray-50 transition-colors duration-200"
              >
                Start Free Today
              </Link>
              <Link
                href="/projects"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary-600 transition-colors duration-200"
              >
                Browse Projects
              </Link>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </>
  )
}