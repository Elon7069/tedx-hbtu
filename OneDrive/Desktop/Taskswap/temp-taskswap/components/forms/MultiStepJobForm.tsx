'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Check,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Plus,
  X,
  Zap,
  Clock,
  DollarSign,
  MapPin,
  Users,
  Star
} from 'lucide-react'

interface FormData {
  title: string
  description: string
  category: string
  budgetType: 'fixed' | 'hourly'
  budget: string
  timeline: string
  experienceLevel: 'beginner' | 'intermediate' | 'expert'
  skills: string[]
  location: 'remote' | 'onsite' | 'hybrid'
  locationDetails?: string
}

const steps = [
  { id: 1, name: 'Project Details', description: 'Tell us about your project' },
  { id: 2, name: 'Budget & Timeline', description: 'Set your budget and timeline' },
  { id: 3, name: 'Skills & Requirements', description: 'What skills do you need?' },
  { id: 4, name: 'Review & Post', description: 'Review and publish your job' }
]

const categories = [
  'Web Development',
  'Mobile Development',
  'UI/UX Design',
  'Content Writing',
  'Digital Marketing',
  'Data Analysis',
  'Graphic Design',
  'Video Editing',
  'Translation',
  'Virtual Assistant'
]

const suggestedSkills = [
  'React', 'Vue.js', 'Angular', 'Node.js', 'Python', 'PHP', 'Laravel',
  'WordPress', 'Shopify', 'Figma', 'Adobe XD', 'Photoshop', 'Illustrator',
  'SEO', 'Google Ads', 'Facebook Ads', 'Content Marketing', 'Copywriting',
  'JavaScript', 'TypeScript', 'CSS', 'HTML', 'SQL', 'MongoDB'
]

interface MultiStepJobFormProps {
  onSubmit: (data: FormData) => void
  onCancel: () => void
}

export default function MultiStepJobForm({ onSubmit, onCancel }: MultiStepJobFormProps) {
  const [currentStep, setCurrentStep] = useState(1)
  const [formData, setFormData] = useState<FormData>({
    title: '',
    description: '',
    category: '',
    budgetType: 'fixed',
    budget: '',
    timeline: '',
    experienceLevel: 'intermediate',
    skills: [],
    location: 'remote'
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const updateFormData = (field: keyof FormData, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  const validateStep = (step: number): boolean => {
    const newErrors: Record<string, string> = {}

    switch (step) {
      case 1:
        if (!formData.title.trim()) newErrors.title = 'Project title is required'
        if (!formData.description.trim()) newErrors.description = 'Project description is required'
        if (!formData.category) newErrors.category = 'Category is required'
        break
      case 2:
        if (!formData.budget) newErrors.budget = 'Budget is required'
        if (!formData.timeline) newErrors.timeline = 'Timeline is required'
        break
      case 3:
        if (formData.skills.length === 0) newErrors.skills = 'At least one skill is required'
        break
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const nextStep = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length))
    }
  }

  const prevStep = () => {
    setCurrentStep(prev => Math.max(prev - 1, 1))
  }

  const handleSkillAdd = (skill: string) => {
    if (!formData.skills.includes(skill)) {
      updateFormData('skills', [...formData.skills, skill])
    }
  }

  const handleSkillRemove = (skill: string) => {
    updateFormData('skills', formData.skills.filter(s => s !== skill))
  }

  const generateAIDescription = () => {
    // AI suggestion logic would go here
    const suggestions = [
      `I need a professional ${formData.category.toLowerCase()} solution that delivers high-quality results within the specified timeline.`,
      `Looking for an experienced freelancer to help with ${formData.category.toLowerCase()} project. Attention to detail and good communication skills are essential.`,
      `Seeking a skilled professional for ${formData.category.toLowerCase()}. The project requires creativity and technical expertise.`
    ]
    
    const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)]
    updateFormData('description', formData.description + (formData.description ? ' ' : '') + randomSuggestion)
  }

  const handleSubmit = () => {
    if (validateStep(3)) {
      onSubmit(formData)
    }
  }

  const renderProgressBar = () => (
    <div className="mb-12">
      <div className="flex items-center justify-between mb-6 max-w-2xl mx-auto">
        {steps.map((step, index) => (
          <div key={step.id} className="flex items-center flex-1">
            <div className={`flex items-center justify-center w-12 h-12 rounded-full border-2 transition-all duration-300 ${
              currentStep > step.id 
                ? 'bg-primary border-primary text-primary-foreground shadow-lg' 
                : currentStep === step.id
                ? 'bg-primary border-primary text-primary-foreground shadow-lg ring-4 ring-primary/20'
                : 'bg-card border-border text-muted-foreground'
            }`}>
              {currentStep > step.id ? (
                <Check className="h-6 w-6" />
              ) : (
                <span className="text-sm font-bold">{step.id}</span>
              )}
            </div>
            {index < steps.length - 1 && (
              <div className={`flex-1 h-1 mx-4 rounded-full transition-all duration-300 ${
                currentStep > step.id ? 'bg-primary' : 'bg-border'
              }`} />
            )}
          </div>
        ))}
      </div>
      
      <div className="text-center">
        <h2 className="text-3xl font-bold text-foreground mb-2">
          {steps[currentStep - 1].name}
        </h2>
        <p className="text-lg text-muted-foreground">{steps[currentStep - 1].description}</p>
        
        {/* Progress indicator */}
        <div className="mt-6 max-w-md mx-auto">
          <div className="flex justify-between text-sm text-muted-foreground mb-2">
            <span>Step {currentStep} of {steps.length}</span>
            <span>{Math.round((currentStep / steps.length) * 100)}% Complete</span>
          </div>
          <div className="w-full bg-secondary h-2 rounded-full overflow-hidden">
            <div 
              className="h-full bg-primary transition-all duration-500 ease-out"
              style={{ width: `${(currentStep / steps.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto bg-card/50 backdrop-blur-xl rounded-2xl border border-border/50 shadow-2xl p-8 lg:p-12">
      {renderProgressBar()}

      <AnimatePresence mode="wait">
        {/* Step 1: Project Details */}
        {currentStep === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div>
              <label className="block text-sm font-semibold text-neutral-900 mb-2">
                Project Title *
              </label>
              <input
                type="text"
                placeholder="e.g., Build a responsive e-commerce website"
                value={formData.title}
                onChange={(e) => updateFormData('title', e.target.value)}
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors ${
                  errors.title ? 'border-danger-300' : 'border-neutral-300'
                }`}
              />
              {errors.title && <p className="text-danger-600 text-sm mt-1">{errors.title}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-neutral-900 mb-2">
                Category *
              </label>
              <select
                value={formData.category}
                onChange={(e) => updateFormData('category', e.target.value)}
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors ${
                  errors.category ? 'border-danger-300' : 'border-neutral-300'
                }`}
              >
                <option value="">Select a category</option>
                {categories.map(category => (
                  <option key={category} value={category}>{category}</option>
                ))}
              </select>
              {errors.category && <p className="text-danger-600 text-sm mt-1">{errors.category}</p>}
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-semibold text-neutral-900">
                  Project Description *
                </label>
                <button
                  onClick={generateAIDescription}
                  className="flex items-center space-x-2 px-3 py-1 bg-primary-50 text-primary-600 rounded-lg hover:bg-primary-100 transition-colors text-sm"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>AI Suggest</span>
                </button>
              </div>
              <textarea
                rows={6}
                placeholder="Describe your project in detail. What do you want to accomplish? What are your requirements?"
                value={formData.description}
                onChange={(e) => updateFormData('description', e.target.value)}
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors resize-none ${
                  errors.description ? 'border-danger-300' : 'border-neutral-300'
                }`}
              />
              {errors.description && <p className="text-danger-600 text-sm mt-1">{errors.description}</p>}
            </div>
          </motion.div>
        )}

        {/* Step 2: Budget & Timeline */}
        {currentStep === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div>
              <label className="block text-sm font-semibold text-neutral-900 mb-3">
                Budget Type *
              </label>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { value: 'fixed', label: 'Fixed Price', desc: 'Pay a set amount for the entire project', icon: DollarSign },
                  { value: 'hourly', label: 'Hourly Rate', desc: 'Pay per hour of work', icon: Clock }
                ].map((option) => (
                  <label
                    key={option.value}
                    className={`relative block p-4 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-primary-300 ${
                      formData.budgetType === option.value 
                        ? 'border-primary-500 bg-primary-50' 
                        : 'border-neutral-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="budgetType"
                      value={option.value}
                      checked={formData.budgetType === option.value}
                      onChange={(e) => updateFormData('budgetType', e.target.value as 'fixed' | 'hourly')}
                      className="sr-only"
                    />
                    <div className="flex items-center space-x-3">
                      <option.icon className="h-6 w-6 text-primary-600" />
                      <div>
                        <div className="font-semibold text-neutral-900">{option.label}</div>
                        <div className="text-sm text-neutral-600">{option.desc}</div>
                      </div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-neutral-900 mb-2">
                Budget ({formData.budgetType === 'fixed' ? 'Total' : 'Per Hour'}) *
              </label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 flex items-center pl-3">
                  <span className="text-neutral-500">$</span>
                </div>
                <input
                  type="number"
                  placeholder={formData.budgetType === 'fixed' ? '1000' : '50'}
                  value={formData.budget}
                  onChange={(e) => updateFormData('budget', e.target.value)}
                  className={`w-full pl-8 pr-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors ${
                    errors.budget ? 'border-danger-300' : 'border-neutral-300'
                  }`}
                />
              </div>
              {errors.budget && <p className="text-danger-600 text-sm mt-1">{errors.budget}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-neutral-900 mb-2">
                Timeline *
              </label>
              <select
                value={formData.timeline}
                onChange={(e) => updateFormData('timeline', e.target.value)}
                className={`w-full px-4 py-3 border rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors ${
                  errors.timeline ? 'border-danger-300' : 'border-neutral-300'
                }`}
              >
                <option value="">Select timeline</option>
                <option value="urgent">URGENT (Less than 1 week)</option>
                <option value="short">Short-term (1-4 weeks)</option>
                <option value="medium">Medium-term (1-3 months)</option>
                <option value="long">Long-term (3+ months)</option>
              </select>
              {errors.timeline && <p className="text-danger-600 text-sm mt-1">{errors.timeline}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-neutral-900 mb-3">
                Experience Level Required
              </label>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: 'beginner', label: 'Beginner', desc: 'New to this field' },
                  { value: 'intermediate', label: 'Intermediate', desc: 'Some experience' },
                  { value: 'expert', label: 'Expert', desc: 'Extensive experience' }
                ].map((level) => (
                  <label
                    key={level.value}
                    className={`block p-3 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-primary-300 ${
                      formData.experienceLevel === level.value 
                        ? 'border-primary-500 bg-primary-50' 
                        : 'border-neutral-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="experienceLevel"
                      value={level.value}
                      checked={formData.experienceLevel === level.value}
                      onChange={(e) => updateFormData('experienceLevel', e.target.value as 'beginner' | 'intermediate' | 'expert')}
                      className="sr-only"
                    />
                    <div className="text-center">
                      <div className="font-semibold text-neutral-900">{level.label}</div>
                      <div className="text-sm text-neutral-600">{level.desc}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* Step 3: Skills & Requirements */}
        {currentStep === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div>
              <label className="block text-sm font-semibold text-neutral-900 mb-2">
                Required Skills *
              </label>
              
              {/* Selected Skills */}
              {formData.skills.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-4 p-4 bg-neutral-50 rounded-xl">
                  {formData.skills.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center space-x-2 px-3 py-2 bg-primary-600 text-white rounded-lg font-medium"
                    >
                      <span>{skill}</span>
                      <button
                        onClick={() => handleSkillRemove(skill)}
                        className="hover:bg-primary-700 rounded-full p-1"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    </span>
                  ))}
                </div>
              )}

              {/* Suggested Skills */}
              <div>
                <p className="text-sm text-neutral-600 mb-3">Suggested skills based on your category:</p>
                <div className="flex flex-wrap gap-2">
                  {suggestedSkills
                    .filter(skill => !formData.skills.includes(skill))
                    .slice(0, 12)
                    .map((skill) => (
                      <button
                        key={skill}
                        onClick={() => handleSkillAdd(skill)}
                        className="inline-flex items-center space-x-1 px-3 py-2 border border-neutral-300 text-neutral-700 rounded-lg hover:border-primary-500 hover:text-primary-600 transition-colors"
                      >
                        <Plus className="h-3 w-3" />
                        <span>{skill}</span>
                      </button>
                    ))}
                </div>
              </div>

              {errors.skills && <p className="text-danger-600 text-sm mt-2">{errors.skills}</p>}
            </div>

            <div>
              <label className="block text-sm font-semibold text-neutral-900 mb-3">
                Work Location
              </label>
              <div className="grid grid-cols-3 gap-4">
                {[
                  { value: 'remote', label: 'Remote', desc: 'Work from anywhere' },
                  { value: 'onsite', label: 'On-site', desc: 'Specific location required' },
                  { value: 'hybrid', label: 'Hybrid', desc: 'Mix of remote and on-site' }
                ].map((option) => (
                  <label
                    key={option.value}
                    className={`block p-3 border-2 rounded-xl cursor-pointer transition-all duration-200 hover:border-primary-300 ${
                      formData.location === option.value 
                        ? 'border-primary-500 bg-primary-50' 
                        : 'border-neutral-200'
                    }`}
                  >
                    <input
                      type="radio"
                      name="location"
                      value={option.value}
                      checked={formData.location === option.value}
                      onChange={(e) => updateFormData('location', e.target.value as 'remote' | 'onsite' | 'hybrid')}
                      className="sr-only"
                    />
                    <div className="text-center">
                      <div className="font-semibold text-neutral-900">{option.label}</div>
                      <div className="text-sm text-neutral-600">{option.desc}</div>
                    </div>
                  </label>
                ))}
              </div>
            </div>

            {(formData.location === 'onsite' || formData.location === 'hybrid') && (
              <div>
                <label className="block text-sm font-semibold text-neutral-900 mb-2">
                  Location Details
                </label>
                <input
                  type="text"
                  placeholder="e.g., New York, NY or specify requirements"
                  value={formData.locationDetails || ''}
                  onChange={(e) => updateFormData('locationDetails', e.target.value)}
                  className="w-full px-4 py-3 border border-neutral-300 rounded-xl focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                />
              </div>
            )}
          </motion.div>
        )}

        {/* Step 4: Review & Post */}
        {currentStep === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="bg-neutral-50 rounded-2xl p-6">
              <h3 className="text-xl font-bold text-neutral-900 mb-4">Job Preview</h3>
              
              <div className="space-y-4">
                <div>
                  <h4 className="font-semibold text-neutral-900">{formData.title}</h4>
                  <p className="text-neutral-600 mt-1">{formData.description}</p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-sm text-neutral-500">Category:</span>
                    <p className="font-medium">{formData.category}</p>
                  </div>
                  <div>
                    <span className="text-sm text-neutral-500">Budget:</span>
                    <p className="font-medium">
                      ${formData.budget} {formData.budgetType === 'fixed' ? '(Fixed)' : '(Hourly)'}
                    </p>
                  </div>
                  <div>
                    <span className="text-sm text-neutral-500">Timeline:</span>
                    <p className="font-medium">{formData.timeline}</p>
                  </div>
                  <div>
                    <span className="text-sm text-neutral-500">Experience:</span>
                    <p className="font-medium">{formData.experienceLevel}</p>
                  </div>
                </div>

                <div>
                  <span className="text-sm text-neutral-500">Required Skills:</span>
                  <div className="flex flex-wrap gap-2 mt-1">
                    {formData.skills.map((skill) => (
                      <span key={skill} className="px-2 py-1 bg-primary-100 text-primary-800 rounded-md text-sm">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="text-sm text-neutral-500">Work Location:</span>
                  <p className="font-medium">
                    {formData.location} 
                    {formData.locationDetails && ` - ${formData.locationDetails}`}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navigation Buttons */}
      <div className="flex justify-between mt-8">
        <div>
          {currentStep > 1 ? (
            <button
              onClick={prevStep}
              className="inline-flex items-center space-x-2 px-6 py-3 border border-neutral-300 text-neutral-700 font-semibold rounded-xl hover:bg-neutral-50 transition-colors"
            >
              <ArrowLeft className="h-5 w-5" />
              <span>Previous</span>
            </button>
          ) : (
            <button
              onClick={onCancel}
              className="px-6 py-3 text-neutral-600 font-semibold rounded-xl hover:bg-neutral-50 transition-colors"
            >
              Cancel
            </button>
          )}
        </div>

        <div>
          {currentStep < steps.length ? (
            <button
              onClick={nextStep}
              className="inline-flex items-center space-x-2 px-6 py-3 bg-primary-600 hover:bg-primary-700 text-white font-semibold rounded-xl transition-colors"
            >
              <span>Continue</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="inline-flex items-center space-x-2 px-8 py-3 bg-gradient-to-r from-success-600 to-success-700 hover:from-success-700 hover:to-success-800 text-white font-semibold rounded-xl transition-colors shadow-lg hover:shadow-xl"
            >
              <Zap className="h-5 w-5" />
              <span>Post Job</span>
            </button>
          )}
        </div>
      </div>
    </div>
  )
}