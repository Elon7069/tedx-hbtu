import { 
  CpuChipIcon,
  ShieldCheckIcon,
  BoltIcon,
  UserGroupIcon,
  ChartBarIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline'

const features = [
  {
    name: 'AI-Powered Matching',
    description: 'Advanced machine learning algorithms analyze your skills, preferences, and work history to connect you with perfect opportunities.',
    icon: CpuChipIcon,
  },
  {
    name: 'Smart Proposals',
    description: 'AI-assisted proposal writing helps freelancers craft compelling pitches that win more projects and increase success rates.',
    icon: BoltIcon,
  },
  {
    name: 'Instant Payments',
    description: 'Secure, automated payments with escrow protection. Get paid fast with multiple payment options and transparent fees.',
    icon: ShieldCheckIcon,
  },
  {
    name: 'Global Talent Pool',
    description: 'Access top freelancers and premium clients worldwide. Work across time zones with built-in collaboration tools.',
    icon: GlobeAltIcon,
  },
  {
    name: 'Performance Analytics',
    description: 'Real-time insights into your earnings, project success rate, and growth opportunities powered by AI analytics.',
    icon: ChartBarIcon,
  },
  {
    name: 'Success Support',
    description: 'Dedicated support team and AI-powered guidance to help you optimize your freelancing success and career growth.',
    icon: UserGroupIcon,
  },
]

export default function Features() {
  return (
    <div className="relative bg-background py-6 sm:py-8 overflow-hidden">
      {/* Background Dots */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute left-1/2 top-0 ml-[-38rem] h-[25rem] w-[81.25rem] dark:[mask-image:linear-gradient(white,transparent)]">
          <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-secondary/30 opacity-40 [mask-image:radial-gradient(farthest-side_at_top,white,transparent)] dark:from-primary/30 dark:to-secondary/30 dark:opacity-100">
            <svg className="absolute inset-0 h-full w-full" aria-hidden="true">
              <defs>
                <pattern id="83fd4e5a-9d52-42fc-97b6-718e5d7ee527" width="200" height="200" patternUnits="userSpaceOnUse">
                  <path d="M100 200V.5M.5 100H200" stroke="currentColor" strokeWidth="1" fill="none" />
                </pattern>
              </defs>
              <svg x="50%" y="-1" className="overflow-visible fill-brand/20">
                <path d="m-100 0 200 0 0 200-200 0z" strokeWidth="0" />
              </svg>
              <rect width="100%" height="100%" strokeWidth="0" fill="url(#83fd4e5a-9d52-42fc-97b6-718e5d7ee527)" />
            </svg>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 relative">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="text-sm font-bold leading-6 text-primary mb-2">Why Industry Leaders Choose TaskSwap</h2>
          <p className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight text-foreground mb-3">
            The Future of Intelligent Freelancing
          </p>
          <p className="text-base leading-6 text-muted-foreground max-w-4xl mx-auto">
            Revolutionize your freelancing journey with cutting-edge AI technology. Experience unprecedented matching precision, proposal optimization, and seamless workflow automation that transforms how professionals connect and collaborate.
          </p>
        </div>
        <div className="mx-auto mt-6 max-w-2xl sm:mt-8 lg:max-w-4xl">
          <dl className="grid max-w-xl grid-cols-1 gap-x-6 gap-y-6 lg:max-w-none lg:grid-cols-2 lg:gap-y-8">
            {features.map((feature) => (
              <div key={feature.name} className="relative pl-12">
                <dt className="text-sm font-semibold leading-6 text-foreground">
                  <div className="absolute left-0 top-0 flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                    <feature.icon className="h-4 w-4 text-primary-foreground" aria-hidden="true" />
                  </div>
                  {feature.name}
                </dt>
                <dd className="mt-1 text-sm leading-6 text-muted-foreground">{feature.description}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </div>
  )
}