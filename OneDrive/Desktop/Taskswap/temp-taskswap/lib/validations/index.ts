import { z } from 'zod';

// User schemas
export const updateUserProfileSchema = z.object({
  name: z.string().min(2).max(100).optional(),
  bio: z.string().max(1000).optional(),
  skills: z.array(z.string()).max(20).optional(),
  hourly_rate: z.number().min(0).max(10000).optional(),
  location: z.string().max(100).optional(),
  phone: z.string().regex(/^\+?[1-9]\d{1,14}$/).optional(),
  avatar_url: z.string().url().optional(),
});

export const changeUserRoleSchema = z.object({
  role: z.enum(['CLIENT', 'FREELANCER', 'ADMIN']),
});

// Job schemas
export const createJobSchema = z.object({
  title: z.string().min(10).max(200),
  description: z.string().min(50).max(5000),
  category: z.string().min(1).max(50),
  subcategory: z.string().max(50).optional(),
  budget_type: z.enum(['FIXED', 'HOURLY']),
  budget_min: z.number().min(0).optional(),
  budget_max: z.number().min(0).optional(),
  hourly_rate: z.number().min(0).optional(),
  skills_required: z.array(z.string()).min(1).max(20),
  experience_level: z.enum(['BEGINNER', 'INTERMEDIATE', 'EXPERT']).default('INTERMEDIATE'),
  duration: z.string().max(100).optional(),
  deadline: z.string().datetime().optional(),
  location_required: z.boolean().default(false),
  remote_allowed: z.boolean().default(true),
  attachments: z.array(z.string().url()).max(5).default([]),
});

export const updateJobSchema = createJobSchema.partial().extend({
  status: z.enum(['DRAFT', 'OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).optional(),
});

export const jobQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(50).default(20),
  category: z.string().optional(),
  subcategory: z.string().optional(),
  budget_min: z.coerce.number().min(0).optional(),
  budget_max: z.coerce.number().min(0).optional(),
  budget_type: z.enum(['FIXED', 'HOURLY']).optional(),
  experience_level: z.enum(['BEGINNER', 'INTERMEDIATE', 'EXPERT']).optional(),
  skills: z.string().optional(), // comma-separated
  remote_only: z.coerce.boolean().optional(),
  featured: z.coerce.boolean().optional(),
  urgent: z.coerce.boolean().optional(),
  search: z.string().max(100).optional(),
  sort: z.enum(['newest', 'oldest', 'budget_high', 'budget_low', 'deadline']).default('newest'),
});

// Bid schemas
export const createBidSchema = z.object({
  job_id: z.string().uuid(),
  cover_letter: z.string().min(50).max(2000),
  bid_amount: z.number().min(1).max(1000000),
  delivery_time: z.number().min(1).max(365), // days
  attachments: z.array(z.string().url()).max(3).default([]),
  milestones: z.array(z.object({
    title: z.string().min(1).max(200),
    description: z.string().max(500).optional(),
    amount: z.number().min(0),
    deadline: z.string().datetime(),
  })).max(10).optional(),
});

export const updateBidSchema = createBidSchema.partial();

export const updateBidStatusSchema = z.object({
  status: z.enum(['ACCEPTED', 'REJECTED', 'WITHDRAWN']),
  rejection_reason: z.string().max(500).optional(),
});

export const bidQuerySchema = z.object({
  job_id: z.string().uuid().optional(),
  freelancer_id: z.string().uuid().optional(),
  status: z.enum(['PENDING', 'ACCEPTED', 'REJECTED', 'WITHDRAWN']).optional(),
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(50).default(20),
});

// Contract schemas
export const updateContractSchema = z.object({
  status: z.enum(['COMPLETED', 'CANCELLED', 'DISPUTED']),
  end_date: z.string().datetime().optional(),
});

// Payment schemas
export const createPaymentSchema = z.object({
  contract_id: z.string().uuid(),
  amount: z.number().min(0),
  type: z.enum(['UPFRONT', 'COMPLETION', 'MILESTONE']),
});

export const paymentCallbackSchema = z.object({
  orderId: z.string(),
  orderAmount: z.string(),
  referenceId: z.string(),
  txStatus: z.string(),
  paymentMode: z.string(),
  txMsg: z.string(),
  txTime: z.string(),
  signature: z.string(),
});