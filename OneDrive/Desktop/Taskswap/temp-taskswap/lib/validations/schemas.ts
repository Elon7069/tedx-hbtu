import { z } from 'zod';

// User schemas
export const updateUserSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  headline: z.string().max(150).optional(),
  bio: z.string().max(1000).optional(),
  skills: z.array(z.string()).max(20).optional(),
  hourly_rate: z.number().min(0).max(10000).optional(),
  role: z.enum(['CLIENT', 'FREELANCER', 'ADMIN']).optional(),
});

// Job schemas
export const createJobSchema = z.object({
  title: z.string().min(1).max(200),
  description: z.string().min(10).max(5000),
  category: z.string().min(1).max(100),
  skills_required: z.array(z.string()).min(1).max(10),
  budget_type: z.enum(['FIXED', 'HOURLY']),
  budget_min: z.number().min(0).optional(),
  budget_max: z.number().min(0).optional(),
  deadline: z.string().datetime().optional(),
});

export const updateJobSchema = createJobSchema.partial().extend({
  status: z.enum(['OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).optional(),
});

export const jobQuerySchema = z.object({
  page: z.coerce.number().min(1).default(1),
  limit: z.coerce.number().min(1).max(50).default(20),
  category: z.string().optional(),
  budget_min: z.coerce.number().min(0).optional(),
  budget_max: z.coerce.number().min(0).optional(),
  budget_type: z.enum(['FIXED', 'HOURLY']).optional(),
  skills: z.string().optional(), // comma-separated string
  search: z.string().optional(),
  status: z.enum(['OPEN', 'IN_PROGRESS', 'COMPLETED', 'CANCELLED']).optional(),
});

// Proposal (Bid) schemas
export const createProposalSchema = z.object({
  job_id: z.string().uuid(),
  cover_letter: z.string().min(10).max(2000),
  bid_amount: z.number().min(0).max(1000000),
  timeline_days: z.number().min(1).max(365).optional(),
});

export const updateProposalStatusSchema = z.object({
  status: z.enum(['ACCEPTED', 'REJECTED', 'WITHDRAWN']),
});

// Contract schemas
export const updateContractStatusSchema = z.object({
  status: z.enum(['COMPLETED', 'CANCELLED', 'DISPUTED']),
});

// Payment schemas
export const createPaymentSchema = z.object({
  contract_id: z.string().uuid(),
  amount: z.number().min(0),
  is_upfront_payment: z.boolean(),
});

// Message schemas
export const createMessageSchema = z.object({
  contract_id: z.string().uuid(),
  receiver_id: z.string().uuid(),
  body: z.string().min(1).max(2000),
});

// Review schemas
export const createReviewSchema = z.object({
  contract_id: z.string().uuid(),
  target_id: z.string().uuid(),
  rating: z.number().min(1).max(5),
  comment: z.string().max(1000).optional(),
});