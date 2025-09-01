'use client'

import React, { createContext, useContext, useState, useEffect } from 'react'
import { useAuth } from '@/lib/contexts/AuthContext'
import toast from 'react-hot-toast'

export interface Project {
  id: string
  title: string
  description: string
  category: string
  skills: string[]
  experienceLevel: 'entry' | 'intermediate' | 'expert'
  projectLength: 'short' | 'medium' | 'long'
  budgetType: 'fixed' | 'hourly'
  budgetMin: number
  budgetMax: number
  location: string
  deadline?: string
  createdAt: string
  updatedAt: string
  status: 'active' | 'in_progress' | 'completed' | 'cancelled' | 'paused'
  clientId: string
  clientName: string
  clientAvatar?: string
  clientRating?: number
  clientReviewsCount?: number
  clientLocation?: string
  clientTotalSpent?: number
  clientVerified?: boolean
  proposals: number
  saved?: boolean
  postedDate: string
}

export interface Proposal {
  id: string
  projectId: string
  freelancerId: string
  freelancerName: string
  freelancerAvatar?: string
  freelancerRating?: number
  proposedBudget: number
  timeline: string
  coverLetter: string
  status: 'pending' | 'accepted' | 'rejected' | 'withdrawn'
  submittedAt: string
  updatedAt: string
}

interface ProjectContextType {
  projects: Project[]
  userProjects: Project[]
  userProposals: Proposal[]
  createProject: (projectData: any) => Promise<Project>
  updateProject: (projectId: string, updates: Partial<Project>) => void
  deleteProject: (projectId: string) => void
  submitProposal: (proposal: Omit<Proposal, 'id' | 'submittedAt' | 'updatedAt'>) => Promise<void>
  updateProposal: (proposalId: string, updates: Partial<Proposal>) => void
  toggleSaveProject: (projectId: string) => void
  loading: boolean
}

const ProjectContext = createContext<ProjectContextType | undefined>(undefined)

export const useProjects = () => {
  const context = useContext(ProjectContext)
  if (!context) {
    throw new Error('useProjects must be used within a ProjectProvider')
  }
  return context
}

// Mock initial projects
const initialProjects: Project[] = [
  {
    id: '1',
    title: 'Full-Stack E-commerce Website Development',
    description: 'Build a modern e-commerce platform with React, Node.js, and payment integration. Need someone with proven experience in building scalable web applications and modern UI/UX design principles. The project includes user authentication, product management, shopping cart functionality, and payment processing.',
    category: 'Web Development',
    skills: ['React', 'Node.js', 'MongoDB', 'Stripe API', 'TypeScript'],
    experienceLevel: 'expert',
    projectLength: 'medium',
    budgetType: 'fixed',
    budgetMin: 2000,
    budgetMax: 3000,
    location: 'remote',
    deadline: '2024-03-15',
    createdAt: '2024-01-15T10:00:00Z',
    updatedAt: '2024-01-15T10:00:00Z',
    status: 'active',
    clientId: 'client-1',
    clientName: 'Sarah Johnson',
    clientAvatar: '',
    clientRating: 4.8,
    clientReviewsCount: 127,
    clientLocation: 'San Francisco, CA',
    clientTotalSpent: 45000,
    clientVerified: true,
    proposals: 5,
    postedDate: '2 days ago'
  },
  {
    id: '2',
    title: 'Mobile App UI/UX Design',
    description: 'Need a talented designer to create modern, user-friendly mobile app designs for iOS and Android. Must have experience with design systems and prototyping. The app is for a fitness tracking platform.',
    category: 'Design & Creative',
    skills: ['UI/UX Design', 'Figma', 'Mobile Design', 'Prototyping', 'Design Systems'],
    experienceLevel: 'intermediate',
    projectLength: 'short',
    budgetType: 'hourly',
    budgetMin: 70,
    budgetMax: 90,
    location: 'remote',
    createdAt: '2024-01-16T14:00:00Z',
    updatedAt: '2024-01-16T14:00:00Z',
    status: 'active',
    clientId: 'client-2',
    clientName: 'TechStart Inc.',
    clientAvatar: '',
    clientRating: 4.9,
    clientReviewsCount: 89,
    clientLocation: 'New York, NY',
    clientTotalSpent: 28000,
    clientVerified: true,
    proposals: 12,
    postedDate: '1 day ago'
  }
]

export function ProjectProvider({ children }: { children: React.ReactNode }) {
  const { currentUser } = useAuth()
  const [projects, setProjects] = useState<Project[]>(initialProjects)
  const [userProposals, setUserProposals] = useState<Proposal[]>([])
  const [loading, setLoading] = useState(false)

  // Get user's posted projects
  const userProjects = projects.filter(project => project.clientId === currentUser?.id)

  const createProject = async (projectData: any): Promise<Project> => {
    setLoading(true)
    try {
      const newProject: Project = {
        ...projectData,
        id: Math.random().toString(36).substr(2, 9),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: 'active' as const,
        clientId: currentUser?.id || 'anonymous',
        clientName: currentUser?.displayName || currentUser?.email?.split('@')[0] || 'Anonymous Client',
        clientAvatar: currentUser?.photoURL || undefined,
        clientRating: 4.5,
        clientReviewsCount: Math.floor(Math.random() * 100) + 10,
        clientLocation: 'Remote',
        clientTotalSpent: Math.floor(Math.random() * 50000) + 5000,
        clientVerified: true,
        proposals: 0,
        postedDate: 'just now',
        budgetMin: parseFloat(projectData.budgetMin),
        budgetMax: parseFloat(projectData.budgetMax)
      }

      setProjects(prev => [newProject, ...prev])
      
      toast.success('Project created successfully!')
      return newProject
    } catch (error) {
      toast.error('Failed to create project')
      throw error
    } finally {
      setLoading(false)
    }
  }

  const updateProject = (projectId: string, updates: Partial<Project>) => {
    setProjects(prev => 
      prev.map(project => 
        project.id === projectId 
          ? { ...project, ...updates, updatedAt: new Date().toISOString() }
          : project
      )
    )
  }

  const deleteProject = (projectId: string) => {
    setProjects(prev => prev.filter(project => project.id !== projectId))
    toast.success('Project deleted successfully')
  }

  const submitProposal = async (proposalData: Omit<Proposal, 'id' | 'submittedAt' | 'updatedAt'>) => {
    setLoading(true)
    try {
      const newProposal: Proposal = {
        ...proposalData,
        id: Math.random().toString(36).substr(2, 9),
        submittedAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        status: 'pending',
        freelancerId: currentUser?.id || 'anonymous',
        freelancerName: currentUser?.displayName || currentUser?.email?.split('@')[0] || 'Anonymous Freelancer',
        freelancerAvatar: currentUser?.photoURL || undefined,
        freelancerRating: 4.5 + Math.random() * 0.5
      }

      setUserProposals(prev => [newProposal, ...prev])
      
      // Increment proposal count for the project
      updateProject(proposalData.projectId, { 
        proposals: projects.find(p => p.id === proposalData.projectId)?.proposals || 0 + 1 
      })

      toast.success('Proposal submitted successfully!')
    } catch (error) {
      toast.error('Failed to submit proposal')
      throw error
    } finally {
      setLoading(false)
    }
  }

  const updateProposal = (proposalId: string, updates: Partial<Proposal>) => {
    setUserProposals(prev =>
      prev.map(proposal =>
        proposal.id === proposalId
          ? { ...proposal, ...updates, updatedAt: new Date().toISOString() }
          : proposal
      )
    )
  }

  const toggleSaveProject = (projectId: string) => {
    setProjects(prev =>
      prev.map(project =>
        project.id === projectId
          ? { ...project, saved: !project.saved }
          : project
      )
    )
  }

  const value: ProjectContextType = {
    projects,
    userProjects,
    userProposals,
    createProject,
    updateProject,
    deleteProject,
    submitProposal,
    updateProposal,
    toggleSaveProject,
    loading
  }

  return (
    <ProjectContext.Provider value={value}>
      {children}
    </ProjectContext.Provider>
  )
}