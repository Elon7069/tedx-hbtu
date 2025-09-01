import Link from 'next/link'
import { Sparkles, Twitter, Github, Linkedin } from 'lucide-react'

const navigation = {
  platform: [
    { name: 'Browse Projects', href: '/browse-jobs' },
    { name: 'Post Project', href: '/post-job' },
    { name: 'How it Works', href: '/how-it-works' },
    { name: 'Success Stories', href: '/success-stories' },
  ],
  company: [
    { name: 'About Us', href: '/about' },
    { name: 'Blog', href: '/blog' },
    { name: 'Careers', href: '/careers' },
    { name: 'Press', href: '/press' },
  ],
  support: [
    { name: 'Help Center', href: '/help' },
    { name: 'Contact Us', href: '/contact' },
    { name: 'Trust & Safety', href: '/trust-safety' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Privacy Policy', href: '/privacy' },
  ],
  social: [
    {
      name: 'Twitter',
      href: '#',
      icon: Twitter,
    },
    {
      name: 'GitHub',
      href: '#',
      icon: Github,
    },
    {
      name: 'LinkedIn',
      href: '#',
      icon: Linkedin,
    },
  ],
}

export default function Footer() {
  return (
    <footer className="bg-ink text-white" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-2 mb-4">
              <div className="h-7 w-7 rounded-lg bg-brand flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-white" />
              </div>
              <span className="text-lg font-bold">TaskSwap</span>
            </div>
            <p className="text-sm text-gray-300 mb-4 leading-relaxed">
              Connect with top talent through AI-powered matching and smart collaboration tools.
            </p>
            <div className="flex space-x-4">
              {navigation.social.map((item) => (
                <Link key={item.name} href={item.href} className="text-gray-400 hover:text-brand transition-colors duration-200">
                  <span className="sr-only">{item.name}</span>
                  <item.icon className="h-4 w-4" />
                </Link>
              ))}
            </div>
          </div>
          <div className="lg:col-span-3 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Platform</h3>
              <ul className="space-y-2">
                {navigation.platform.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-sm text-gray-300 hover:text-white transition-colors duration-200">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Company</h3>
              <ul className="space-y-2">
                {navigation.company.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-sm text-gray-300 hover:text-white transition-colors duration-200">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-white mb-3">Support</h3>
              <ul className="space-y-2">
                {navigation.support.map((item) => (
                  <li key={item.name}>
                    <Link href={item.href} className="text-sm text-gray-300 hover:text-white transition-colors duration-200">
                      {item.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-gray-700">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <p className="text-xs text-gray-400">
              &copy; 2024 TaskSwap, Inc. All rights reserved.
            </p>
            <div className="flex flex-wrap gap-4 text-xs">
              <Link href="/terms" className="text-gray-300 hover:text-white transition-colors duration-200">
                Terms
              </Link>
              <Link href="/privacy" className="text-gray-300 hover:text-white transition-colors duration-200">
                Privacy
              </Link>
              <Link href="/trust-safety" className="text-gray-300 hover:text-white transition-colors duration-200">
                Trust & Safety
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}