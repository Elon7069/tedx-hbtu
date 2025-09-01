'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { useAuth } from '@/lib/contexts/AuthContext'
import AuthModal from '@/components/auth/AuthModal'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet'
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger 
} from '@/components/ui/dropdown-menu'
import { 
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger 
} from '@/components/ui/navigation-menu'
import {
  Search,
  Bell,
  MessageSquare,
  Plus,
  User,
  Home,
  Briefcase,
  FileText,
  List,
  Settings,
  LogOut,
  Menu,
  Zap
} from 'lucide-react'

interface ModernHeaderProps {
  className?: string
}

const navigation = [
  { name: 'Browse Projects', href: '/browse-jobs', icon: Search },
  { name: 'My Projects', href: '/my-jobs', icon: List },
]

const clientNavigation = [
  { name: 'Browse Projects', href: '/browse-jobs', icon: Search },
  { name: 'My Projects', href: '/my-jobs', icon: Briefcase },
]

export default function ModernHeader({ className }: ModernHeaderProps) {
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const router = useRouter()
  const { currentUser, logout, loading } = useAuth()

  // Debug auth state
  useEffect(() => {
    console.log('Header auth state:', { loading, currentUser: !!currentUser, userEmail: currentUser?.email })
  }, [loading, currentUser])

  // Determine user role from user metadata or default to freelancer
  const userRole = currentUser?.user_metadata?.role || 'freelancer'
  const currentNavigation = userRole === 'client' ? clientNavigation : navigation

  const handleLogout = async () => {
    try {
      await logout()
      router.push('/')
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const getInitials = (name: string) => {
    return name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2)
  }

  const getUserDisplayName = () => {
    return currentUser?.displayName || currentUser?.email?.split('@')[0] || 'User'
  }

  const getUserEmail = () => {
    return currentUser?.email || ''
  }

  return (
    <>
      <header className={`sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-all duration-300${
        scrolled ? ' shadow-lg' : ''
      }`}>
        <div className="container flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3 group">
            <div className="w-9 h-9 bg-gradient-to-br from-primary to-primary/80 rounded-xl flex items-center justify-center group-hover:scale-105 transition-transform">
              <Zap className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold">TaskSwap</span>
          </Link>

          {/* Desktop Navigation */}
          <NavigationMenu className="hidden lg:flex">
            <NavigationMenuList>
              {currentUser && currentNavigation.map((item) => (
                <NavigationMenuItem key={item.name}>
                  <NavigationMenuLink asChild>
                    <Link
                      href={item.href}
                      className={`group inline-flex h-10 w-max items-center justify-center rounded-md bg-background px-4 py-2 text-sm font-medium transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50 data-[active]:bg-accent/50 data-[state=open]:bg-accent/50 ${
                        pathname === item.href ? 'text-primary bg-accent/50' : ''
                      }`}
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      {item.name}
                    </Link>
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>

          {/* Search Bar (Desktop) */}
          {currentUser && (
            <div className="hidden lg:flex flex-1 max-w-md mx-8">
              <div className="relative w-full">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder="Search projects, freelancers..."
                  className="pl-10 w-full bg-muted/50 border-0 focus:bg-background"
                />
              </div>
            </div>
          )}

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {currentUser ? (
              <>
                {/* Post Job Button */}
                <Button asChild className="hidden md:inline-flex">
                  <Link href="/post-job">
                    <Plus className="mr-2 h-4 w-4" />
                    {userRole === 'client' ? 'Post Job' : 'Create Gig'}
                  </Link>
                </Button>

                {/* Notifications */}
                <Button variant="ghost" size="sm" className="relative">
                  <Bell className="h-5 w-5" />
                </Button>

                {/* Messages */}
                <Button variant="ghost" size="sm" className="relative">
                  <MessageSquare className="h-5 w-5" />
                </Button>

                {/* Profile Dropdown */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                      <Avatar className="h-9 w-9">
                        <AvatarImage src={currentUser.photoURL || undefined} alt={getUserDisplayName()} />
                        <AvatarFallback className="bg-primary text-primary-foreground">
                          {getInitials(getUserDisplayName())}
                        </AvatarFallback>
                      </Avatar>
                      <div className="absolute bottom-0 right-0 h-3 w-3 bg-green-500 border-2 border-background rounded-full"></div>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-64" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{getUserDisplayName()}</p>
                        <p className="text-xs leading-none text-muted-foreground">{getUserEmail()}</p>
                        <Badge variant="outline" className="w-fit mt-1 capitalize">
                          {userRole}
                        </Badge>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/profile" className="cursor-pointer">
                        <User className="mr-2 h-4 w-4" />
                        <span>Profile</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard" className="cursor-pointer">
                        <Home className="mr-2 h-4 w-4" />
                        <span>Dashboard</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/settings" className="cursor-pointer">
                        <Settings className="mr-2 h-4 w-4" />
                        <span>Settings</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem 
                      className="text-destructive focus:text-destructive cursor-pointer"
                      onClick={handleLogout}
                      disabled={loading}
                    >
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>{loading ? 'Logging out...' : 'Log out'}</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                {/* Guest Actions */}
                <AuthModal 
                  trigger={<Button variant="ghost">Log In</Button>}
                  defaultTab="login"
                />
                <AuthModal 
                  trigger={<Button>Sign Up</Button>}
                  defaultTab="signup"
                />
              </>
            )}

            {/* Mobile Menu */}
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="sm" className="lg:hidden">
                  <Menu className="h-5 w-5" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col space-y-4">
                  {/* Mobile Search */}
                  {currentUser && (
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        type="search"
                        placeholder="Search projects, freelancers..."
                        className="pl-10"
                      />
                    </div>
                  )}

                  {/* Mobile Navigation */}
                  {currentUser && (
                    <nav className="flex flex-col space-y-2">
                      {currentNavigation.map((item) => (
                        <Button
                          key={item.name}
                          variant={pathname === item.href ? "secondary" : "ghost"}
                          className="justify-start"
                          asChild
                        >
                          <Link href={item.href}>
                            <item.icon className="mr-2 h-4 w-4" />
                            {item.name}
                          </Link>
                        </Button>
                      ))}
                    </nav>
                  )}

                  {/* Mobile Post Job Button */}
                  {currentUser && (
                    <Button className="w-full" asChild>
                      <Link href="/post-job">
                        <Plus className="mr-2 h-4 w-4" />
                        {userRole === 'client' ? 'Post Job' : 'Create Gig'}
                      </Link>
                    </Button>
                  )}

                  {/* Mobile Auth Buttons */}
                  {!currentUser && (
                    <div className="flex flex-col space-y-2 pt-4 border-t">
                      <AuthModal 
                        trigger={<Button variant="outline" className="w-full">Log In</Button>}
                        defaultTab="login"
                      />
                      <AuthModal 
                        trigger={<Button className="w-full">Sign Up</Button>}
                        defaultTab="signup"
                      />
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  )
}