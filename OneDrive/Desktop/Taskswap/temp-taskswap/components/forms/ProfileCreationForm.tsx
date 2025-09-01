'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ChevronRightIcon,
  ChevronLeftIcon,
  CheckIcon,
  UserCircleIcon,
  BriefcaseIcon,
  AcademicCapIcon,
  StarIcon,
  CameraIcon,
  MapPinIcon,
  ClockIcon,
  CurrencyDollarIcon,
  PlusIcon,
  XMarkIcon,
  DocumentTextIcon,
  LinkIcon,
  GlobeAltIcon
} from '@heroicons/react/24/outline'
import { CheckCircleIcon } from '@heroicons/react/24/solid'
import confetti from 'canvas-confetti'

interface ProfileData {
  // Basic Info
  userType: 'freelancer' | 'client' | ''
  firstName: string
  lastName: string
  email: string
  phone: string
  location: string
  timezone: string
  avatar?: string
  
  // Professional Info (Freelancer)
  title?: string
  category?: string
  skills: string[]
  experience: 'entry' | 'intermediate' | 'expert' | ''
  hourlyRate?: number
  description: string
  
  // Portfolio & Work (Freelancer)
  portfolio: {
    title: string
    description: string
    url?: string
    image?: string
    skills: string[]
  }[]
  
  // Education & Certifications
  education: {
    degree: string
    institution: string
    year: string
  }[]
  certifications: {
    name: string
    issuer: string
    year: string
    url?: string
  }[]
  
  // Languages
  languages: {
    language: string
    proficiency: 'basic' | 'conversational' | 'fluent' | 'native'
  }[]
  
  // Availability (Freelancer)
  availability?: 'full-time' | 'part-time' | 'contract'
  hoursPerWeek?: number
  
  // Company Info (Client)
  companyName?: string
  companySize?: string
  industry?: string
  website?: string
}

const steps = [
  { id: 1, name: 'Account Type', description: 'Choose your role', icon: UserCircleIcon },
  { id: 2, name: 'Basic Info', description: 'Personal details', icon: UserCircleIcon },
  { id: 3, name: 'Professional', description: 'Skills & experience', icon: BriefcaseIcon },
  { id: 4, name: 'Portfolio', description: 'Showcase your work', icon: DocumentTextIcon },
  { id: 5, name: 'Complete', description: 'Review & finish', icon: CheckCircleIcon }
]

const skillOptions = [
  'JavaScript', 'TypeScript', 'React', 'Vue.js', 'Angular', 'Node.js', 'Python', 'PHP', 'Laravel',
  'UI/UX Design', 'Figma', 'Adobe Creative Suite', 'Sketch', 'Prototyping',
  'Content Writing', 'Copywriting', 'Technical Writing', 'Blog Writing', 'SEO',
  'Digital Marketing', 'Social Media Marketing', 'PPC', 'Email Marketing', 'Analytics',
  'Data Analysis', 'Machine Learning', 'Data Science', 'SQL', 'Excel',
  'Project Management', 'Agile', 'Scrum', 'Leadership', 'Strategy',
  'Video Editing', 'Animation', 'Voice Over', 'Audio Production', 'Photography'
]

const categoryOptions = [
  'Web Development', 'Mobile Development', 'UI/UX Design', 'Graphic Design',
  'Content Writing', 'Digital Marketing', 'Data Science', 'Project Management',
  'Video & Animation', 'Music & Audio', 'Photography', 'Business Consulting',
  'Virtual Assistant', 'Translation', 'Accounting', 'Legal Services'
]

const languageOptions = [
  'English', 'Spanish', 'French', 'German', 'Italian', 'Portuguese', 'Russian',
  'Chinese (Mandarin)', 'Japanese', 'Korean', 'Arabic', 'Hindi', 'Dutch', 'Polish'
]

interface ProfileCreationFormProps {
  onComplete: (profileData: ProfileData) => void
  onCancel?: () => void
}

export default function ProfileCreationForm({ onComplete, onCancel }: ProfileCreationFormProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [profileData, setProfileData] = useState<ProfileData>({
    userType: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    location: '',
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
    skills: [],
    experience: '',
    description: '',
    portfolio: [],
    education: [],
    certifications: [],
    languages: [{ language: 'English', proficiency: 'native' }]
  })

  const updateProfileData = (updates: Partial<ProfileData>) => {
    setProfileData(prev => ({ ...prev, ...updates }))
  }

  const addSkill = (skill: string) => {
    if (!profileData.skills.includes(skill)) {
      updateProfileData({ skills: [...profileData.skills, skill] })
    }
  }

  const removeSkill = (skill: string) => {
    updateProfileData({ skills: profileData.skills.filter(s => s !== skill) })
  }

  const addPortfolioItem = () => {
    updateProfileData({
      portfolio: [...profileData.portfolio, {
        title: '',
        description: '',
        url: '',
        skills: []
      }]
    })
  }

  const updatePortfolioItem = (index: number, updates: Partial<ProfileData['portfolio'][0]>) => {
    const newPortfolio = [...profileData.portfolio]
    newPortfolio[index] = { ...newPortfolio[index], ...updates }
    updateProfileData({ portfolio: newPortfolio })
  }

  const removePortfolioItem = (index: number) => {
    updateProfileData({
      portfolio: profileData.portfolio.filter((_, i) => i !== index)
    })
  }

  const addLanguage = () => {
    updateProfileData({
      languages: [...profileData.languages, { language: '', proficiency: 'conversational' }]
    })
  }

  const updateLanguage = (index: number, updates: Partial<ProfileData['languages'][0]>) => {
    const newLanguages = [...profileData.languages]
    newLanguages[index] = { ...newLanguages[index], ...updates }
    updateProfileData({ languages: newLanguages })
  }

  const removeLanguage = (index: number) => {
    if (profileData.languages.length > 1) {
      updateProfileData({
        languages: profileData.languages.filter((_, i) => i !== index)
      })
    }
  }

  const nextStep = () => {
    if (currentStep < steps.length) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleComplete = () => {
    // Trigger confetti
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#3b82f6', '#22c55e', '#f59e0b']
    })
    
    onComplete(profileData)
  }

  const isStepValid = (step: number) => {
    switch (step) {
      case 1:
        return profileData.userType !== ''
      case 2:
        return profileData.firstName && profileData.lastName && profileData.email && profileData.location
      case 3:
        if (profileData.userType === 'freelancer') {
          return profileData.title && profileData.category && profileData.skills.length > 0 && profileData.experience && profileData.description
        }
        return profileData.companyName && profileData.industry
      case 4:
        return true // Portfolio is optional
      default:
        return true
    }
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-8">
            <div className="text-center">
              <h2 className="text-2xl font-bold text-neutral-900 mb-2">Welcome to TaskSwap!</h2>
              <p className="text-neutral-600">Let's set up your profile. Are you looking to hire or work?</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <button
                onClick={() => updateProfileData({ userType: 'freelancer' })}
                className={`p-8 rounded-2xl border-2 transition-all hover:scale-105 ${
                  profileData.userType === 'freelancer'
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-neutral-200 hover:border-primary-300'
                }`}
              >
                <BriefcaseIcon className="h-12 w-12 mx-auto mb-4 text-primary-600" />
                <h3 className="text-xl font-semibold text-neutral-900 mb-2">I'm a Freelancer</h3>
                <p className="text-neutral-600">I want to find work and earn money using my skills</p>
              </button>

              <button
                onClick={() => updateProfileData({ userType: 'client' })}
                className={`p-8 rounded-2xl border-2 transition-all hover:scale-105 ${
                  profileData.userType === 'client'
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-neutral-200 hover:border-primary-300'
                }`}
              >
                <UserCircleIcon className="h-12 w-12 mx-auto mb-4 text-primary-600" />
                <h3 className="text-xl font-semibold text-neutral-900 mb-2">I'm a Client</h3>
                <p className="text-neutral-600">I want to hire talented freelancers for my projects</p>
              </button>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-bold text-neutral-900 mb-2">Basic Information</h2>
              <p className="text-neutral-600">Tell us about yourself</p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">First Name *</label>
                <input
                  type="text"
                  value={profileData.firstName}
                  onChange={(e) => updateProfileData({ firstName: e.target.value })}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="John"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Last Name *</label>
                <input
                  type="text"
                  value={profileData.lastName}
                  onChange={(e) => updateProfileData({ lastName: e.target.value })}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Doe"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2">Email Address *</label>
              <input
                type="email"
                value={profileData.email}
                onChange={(e) => updateProfileData({ email: e.target.value })}
                className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                placeholder="john@example.com"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Phone Number</label>
                <input
                  type="tel"
                  value={profileData.phone}
                  onChange={(e) => updateProfileData({ phone: e.target.value })}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="+1 (555) 123-4567"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Location *</label>
                <div className="relative">
                  <MapPinIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
                  <input
                    type="text"
                    value={profileData.location}
                    onChange={(e) => updateProfileData({ location: e.target.value })}
                    className="w-full pl-10 pr-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="New York, NY"
                  />
                </div>
              </div>
            </div>

            {profileData.userType === 'client' && (
              <>
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Company Name *</label>
                  <input
                    type="text"
                    value={profileData.companyName}
                    onChange={(e) => updateProfileData({ companyName: e.target.value })}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="Acme Inc."
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Industry *</label>
                    <select
                      value={profileData.industry}
                      onChange={(e) => updateProfileData({ industry: e.target.value })}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    >
                      <option value="">Select Industry</option>
                      <option value="technology">Technology</option>
                      <option value="finance">Finance</option>
                      <option value="healthcare">Healthcare</option>
                      <option value="education">Education</option>
                      <option value="retail">Retail</option>
                      <option value="manufacturing">Manufacturing</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-2">Company Size</label>
                    <select
                      value={profileData.companySize}
                      onChange={(e) => updateProfileData({ companySize: e.target.value })}
                      className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    >
                      <option value="">Select Size</option>
                      <option value="1-10">1-10 employees</option>
                      <option value="11-50">11-50 employees</option>
                      <option value="51-200">51-200 employees</option>
                      <option value="201-1000">201-1000 employees</option>
                      <option value="1000+">1000+ employees</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Website</label>
                  <div className="relative">
                    <GlobeAltIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
                    <input
                      type="url"
                      value={profileData.website}
                      onChange={(e) => updateProfileData({ website: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      placeholder="https://www.company.com"
                    />
                  </div>
                </div>
              </>
            )}
          </div>
        )

      case 3:
        if (profileData.userType === 'freelancer') {
          return (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-neutral-900 mb-2">Professional Information</h2>
                <p className="text-neutral-600">Tell us about your skills and experience</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Professional Title *</label>
                <input
                  type="text"
                  value={profileData.title}
                  onChange={(e) => updateProfileData({ title: e.target.value })}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Full-Stack Developer"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Category *</label>
                  <select
                    value={profileData.category}
                    onChange={(e) => updateProfileData({ category: e.target.value })}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="">Select Category</option>
                    {categoryOptions.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-2">Experience Level *</label>
                  <select
                    value={profileData.experience}
                    onChange={(e) => updateProfileData({ experience: e.target.value as any })}
                    className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  >
                    <option value="">Select Level</option>
                    <option value="entry">Entry Level (0-2 years)</option>
                    <option value="intermediate">Intermediate (2-5 years)</option>
                    <option value="expert">Expert (5+ years)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Hourly Rate (USD)</label>
                <div className="relative">
                  <CurrencyDollarIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-neutral-400" />
                  <input
                    type="number"
                    value={profileData.hourlyRate || ''}
                    onChange={(e) => updateProfileData({ hourlyRate: parseInt(e.target.value) || undefined })}
                    className="w-full pl-10 pr-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                    placeholder="50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Skills * (Select at least 3)</label>
                <div className="border border-neutral-300 rounded-xl p-4 max-h-48 overflow-y-auto">
                  <div className="flex flex-wrap gap-2 mb-3">
                    {profileData.skills.map(skill => (
                      <span
                        key={skill}
                        className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-primary-100 text-primary-800"
                      >
                        {skill}
                        <button
                          onClick={() => removeSkill(skill)}
                          className="ml-2 hover:text-primary-600"
                        >
                          <XMarkIcon className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {skillOptions
                      .filter(skill => !profileData.skills.includes(skill))
                      .slice(0, 20)
                      .map(skill => (
                        <button
                          key={skill}
                          onClick={() => addSkill(skill)}
                          className="px-3 py-1 text-sm border border-neutral-300 rounded-full hover:border-primary-500 hover:text-primary-600 transition-colors"
                        >
                          + {skill}
                        </button>
                      ))}
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Professional Description *</label>
                <textarea
                  value={profileData.description}
                  onChange={(e) => updateProfileData({ description: e.target.value })}
                  rows={4}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                  placeholder="Describe your experience, expertise, and what makes you unique..."
                />
                <p className="text-sm text-neutral-500 mt-1">{profileData.description.length}/500 characters</p>
              </div>

              <div>
                <label className="block text-sm font-medium text-neutral-700 mb-2">Languages</label>
                <div className="space-y-3">
                  {profileData.languages.map((lang, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <select
                        value={lang.language}
                        onChange={(e) => updateLanguage(index, { language: e.target.value })}
                        className="flex-1 px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      >
                        <option value="">Select Language</option>
                        {languageOptions.map(language => (
                          <option key={language} value={language}>{language}</option>
                        ))}
                      </select>
                      <select
                        value={lang.proficiency}
                        onChange={(e) => updateLanguage(index, { proficiency: e.target.value as any })}
                        className="px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                      >
                        <option value="basic">Basic</option>
                        <option value="conversational">Conversational</option>
                        <option value="fluent">Fluent</option>
                        <option value="native">Native</option>
                      </select>
                      {profileData.languages.length > 1 && (
                        <button
                          onClick={() => removeLanguage(index)}
                          className="p-2 text-danger-600 hover:bg-danger-50 rounded-lg"
                        >
                          <XMarkIcon className="h-4 w-4" />
                        </button>
                      )}
                    </div>
                  ))}
                  <button
                    onClick={addLanguage}
                    className="flex items-center space-x-2 px-3 py-2 text-primary-600 hover:bg-primary-50 rounded-lg transition-colors"
                  >
                    <PlusIcon className="h-4 w-4" />
                    <span>Add Language</span>
                  </button>
                </div>
              </div>
            </div>
          )
        } else {
          return (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-neutral-900 mb-2">You're All Set!</h2>
                <p className="text-neutral-600">Your client profile is ready. You can start posting projects right away.</p>
              </div>
              <div className="bg-success-50 border border-success-200 rounded-xl p-6">
                <CheckCircleIcon className="h-12 w-12 text-success-600 mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-success-900 text-center mb-2">Profile Complete!</h3>
                <p className="text-success-700 text-center">You can now start hiring talented freelancers for your projects.</p>
              </div>
            </div>
          )
        }

      case 4:
        if (profileData.userType === 'freelancer') {
          return (
            <div className="space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-neutral-900 mb-2">Portfolio & Work Samples</h2>
                <p className="text-neutral-600">Showcase your best work (optional but recommended)</p>
              </div>

              <div className="space-y-6">
                {profileData.portfolio.map((item, index) => (
                  <div key={index} className="border border-neutral-200 rounded-xl p-6">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="text-lg font-semibold text-neutral-900">Project {index + 1}</h3>
                      <button
                        onClick={() => removePortfolioItem(index)}
                        className="p-1 text-danger-600 hover:bg-danger-50 rounded"
                      >
                        <XMarkIcon className="h-4 w-4" />
                      </button>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-2">Project Title</label>
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) => updatePortfolioItem(index, { title: e.target.value })}
                          className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                          placeholder="E-commerce Website"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-neutral-700 mb-2">Project URL</label>
                        <input
                          type="url"
                          value={item.url}
                          onChange={(e) => updatePortfolioItem(index, { url: e.target.value })}
                          className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                          placeholder="https://example.com"
                        />
                      </div>
                    </div>

                    <div className="mt-4">
                      <label className="block text-sm font-medium text-neutral-700 mb-2">Description</label>
                      <textarea
                        value={item.description}
                        onChange={(e) => updatePortfolioItem(index, { description: e.target.value })}
                        rows={3}
                        className="w-full px-3 py-2 border border-neutral-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500"
                        placeholder="Describe the project, your role, and the technologies used..."
                      />
                    </div>
                  </div>
                ))}

                <button
                  onClick={addPortfolioItem}
                  className="w-full py-4 border-2 border-dashed border-neutral-300 rounded-xl text-neutral-600 hover:border-primary-500 hover:text-primary-600 transition-colors flex items-center justify-center space-x-2"
                >
                  <PlusIcon className="h-5 w-5" />
                  <span>Add Portfolio Item</span>
                </button>
              </div>
            </div>
          )
        } else {
          return renderStep() // This shouldn't be reached for clients
        }

      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <CheckCircleIcon className="h-16 w-16 text-success-600 mx-auto mb-4" />
              <h2 className="text-2xl font-bold text-neutral-900 mb-2">Profile Complete!</h2>
              <p className="text-neutral-600">
                {profileData.userType === 'freelancer' 
                  ? "Your freelancer profile is ready. You can now start applying for projects!"
                  : "Your client profile is ready. You can now start posting projects!"}
              </p>
            </div>

            {/* Profile Preview */}
            <div className="bg-neutral-50 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-neutral-900 mb-4">Profile Summary</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                    <span className="text-white font-bold">
                      {profileData.firstName[0]}{profileData.lastName[0]}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-neutral-900">
                      {profileData.firstName} {profileData.lastName}
                    </p>
                    <p className="text-sm text-neutral-600">
                      {profileData.userType === 'freelancer' ? profileData.title : profileData.companyName}
                    </p>
                  </div>
                </div>

                {profileData.userType === 'freelancer' && (
                  <>
                    <div className="flex items-center space-x-2 text-sm text-neutral-600">
                      <MapPinIcon className="h-4 w-4" />
                      <span>{profileData.location}</span>
                      {profileData.hourlyRate && (
                        <>
                          <span>•</span>
                          <CurrencyDollarIcon className="h-4 w-4" />
                          <span>${profileData.hourlyRate}/hr</span>
                        </>
                      )}
                    </div>

                    {profileData.skills.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {profileData.skills.slice(0, 5).map(skill => (
                          <span
                            key={skill}
                            className="px-2 py-1 bg-primary-100 text-primary-800 text-xs rounded-md"
                          >
                            {skill}
                          </span>
                        ))}
                        {profileData.skills.length > 5 && (
                          <span className="px-2 py-1 bg-neutral-100 text-neutral-600 text-xs rounded-md">
                            +{profileData.skills.length - 5} more
                          </span>
                        )}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-neutral-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.slice(0, profileData.userType === 'client' ? 3 : 5).map((step, index) => (
              <div
                key={step.id}
                className={`flex items-center ${index < steps.length - 1 ? 'flex-1' : ''}`}
              >
                <div
                  className={`flex items-center justify-center w-10 h-10 rounded-full border-2 transition-colors ${
                    currentStep > step.id
                      ? 'bg-primary-600 border-primary-600 text-white'
                      : currentStep === step.id
                      ? 'border-primary-600 text-primary-600'
                      : 'border-neutral-300 text-neutral-400'
                  }`}
                >
                  {currentStep > step.id ? (
                    <CheckIcon className="h-5 w-5" />
                  ) : (
                    <step.icon className="h-5 w-5" />
                  )}
                </div>
                {index < (profileData.userType === 'client' ? 2 : 4) && (
                  <div
                    className={`flex-1 h-0.5 mx-4 transition-colors ${
                      currentStep > step.id ? 'bg-primary-600' : 'bg-neutral-300'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
          
          <div className="text-center">
            <h1 className="text-lg font-semibold text-neutral-900">
              {steps.find(s => s.id === currentStep)?.name}
            </h1>
            <p className="text-sm text-neutral-600">
              {steps.find(s => s.id === currentStep)?.description}
            </p>
          </div>
        </div>

        {/* Form Content */}
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.3 }}
            >
              {renderStep()}
            </motion.div>
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-neutral-200">
            <div>
              {currentStep > 1 && (
                <button
                  onClick={prevStep}
                  className="flex items-center space-x-2 px-4 py-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-xl transition-colors"
                >
                  <ChevronLeftIcon className="h-4 w-4" />
                  <span>Back</span>
                </button>
              )}
            </div>

            <div className="flex items-center space-x-3">
              {onCancel && (
                <button
                  onClick={onCancel}
                  className="px-4 py-2 text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 rounded-xl transition-colors"
                >
                  Cancel
                </button>
              )}

              {currentStep < (profileData.userType === 'client' ? 3 : 5) ? (
                <button
                  onClick={nextStep}
                  disabled={!isStepValid(currentStep)}
                  className="flex items-center space-x-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 disabled:bg-neutral-300 text-white font-semibold rounded-xl transition-colors disabled:cursor-not-allowed"
                >
                  <span>Continue</span>
                  <ChevronRightIcon className="h-4 w-4" />
                </button>
              ) : (
                <button
                  onClick={handleComplete}
                  className="flex items-center space-x-2 px-6 py-3 bg-success-600 hover:bg-success-700 text-white font-semibold rounded-xl transition-all hover:scale-105 shadow-md hover:shadow-lg"
                >
                  <CheckIcon className="h-4 w-4" />
                  <span>Complete Profile</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}