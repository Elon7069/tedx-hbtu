import { Inter } from 'next/font/google'
import './globals.css'
import { AuthContextProvider } from '@/lib/contexts/AuthContext'
import { ProjectProvider } from '@/lib/contexts/ProjectContext'
import ModernHeader from '@/components/layout/ModernHeader'
import Footer from '@/components/layout/Footer'
import { Toaster } from 'react-hot-toast'
import { ThemeProvider } from '@/components/theme-provider'

const inter = Inter({ 
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})

export const metadata = {
  title: 'TaskSwap - AI-Powered Online Freelancing Platform',
  description: 'Connect with top freelancers and clients through intelligent AI matching. Post projects, find talent, and grow your business with TaskSwap.',
  keywords: 'freelancing, AI, projects, remote work, hire freelancers, find jobs',
  authors: [{ name: 'TaskSwap Team' }],
  creator: 'TaskSwap',
  publisher: 'TaskSwap',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://taskswap.com',
    title: 'TaskSwap - AI-Powered Online Freelancing Platform',
    description: 'Connect with top freelancers and clients through intelligent AI matching',
    siteName: 'TaskSwap',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'TaskSwap - AI-Powered Online Freelancing Platform',
    description: 'Connect with top freelancers and clients through intelligent AI matching',
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} font-sans`}>
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <AuthContextProvider>
            <ProjectProvider>
              <div className="min-h-screen bg-background text-foreground">
                <ModernHeader />
                <main className="relative">{children}</main>
                <Footer />
              </div>
            </ProjectProvider>
            <Toaster
              position="top-right"
              toastOptions={{
                duration: 4000,
                style: {
                  background: 'hsl(var(--card))',
                  color: 'hsl(var(--card-foreground))',
                  borderRadius: '12px',
                  padding: '16px',
                  fontSize: '14px',
                  fontWeight: '500',
                  border: '1px solid hsl(var(--border))',
                  boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
                },
                success: {
                  iconTheme: {
                    primary: '#22c55e',
                    secondary: 'hsl(var(--card-foreground))',
                  },
                },
                error: {
                  iconTheme: {
                    primary: '#ef4444',
                    secondary: 'hsl(var(--card-foreground))',
                  },
                },
              }}
            />
          </AuthContextProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}