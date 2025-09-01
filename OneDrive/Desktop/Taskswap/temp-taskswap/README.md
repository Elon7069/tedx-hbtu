# TaskSwap - Unified Next.js Freelancing Platform

A modern, AI-powered freelancing platform built as a full-stack Next.js application with Firebase authentication, Supabase database, and integrated Cashfree payments.

## 🏗️ Architecture

**Unified Full-Stack Next.js Application**
- **Frontend**: Next.js 14 with App Router, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes (no separate backend server)
- **Authentication**: Firebase Auth with server-side validation
- **Database**: Supabase (PostgreSQL) with real-time subscriptions
- **Payments**: Cashfree integration via API routes
- **Real-time**: Supabase real-time subscriptions for live updates

## 📁 Project Structure

```
taskswap/
├── app/                          # Next.js App Router
│   ├── api/                      # Backend API Routes
│   │   ├── auth/
│   │   │   └── verify/           # Firebase token verification
│   │   ├── users/[id]/           # User profile CRUD
│   │   ├── jobs/                 # Job posting & management
│   │   ├── bids/                 # Proposal/bidding system
│   │   ├── contracts/            # Contract management
│   │   ├── payments/             # Cashfree integration
│   │   ├── chat/                 # Real-time messaging
│   │   └── reviews/              # Rating system
│   ├── (pages)/                  # Frontend pages
│   │   ├── dashboard/
│   │   ├── jobs/
│   │   ├── profile/
│   │   └── contracts/
│   └── globals.css
├── components/                   # Reusable UI components
│   ├── ui/                       # shadcn/ui components
│   ├── forms/                    # Form components
│   ├── cards/                    # Card components
│   └── layout/                   # Layout components
├── lib/                          # Shared utilities
│   ├── auth/                     # Firebase admin & client
│   ├── db/                       # Supabase client
│   ├── server/                   # Server-side utilities
│   │   ├── middleware/           # Auth middleware
│   │   └── services/             # Business logic services
│   ├── hooks/                    # Custom React hooks
│   ├── types/                    # TypeScript definitions
│   ├── validations/              # Zod schemas
│   └── utils/                    # Helper functions
├── supabase_schema.sql           # Database schema
├── .env.example                  # Environment variables template
└── package.json
```

## 🚀 Features

### Core Functionality
- **User Authentication**: Firebase Auth with role-based access (CLIENT/FREELANCER/ADMIN)
- **Job Management**: Post, browse, filter, and manage projects
- **Bidding System**: Submit proposals, negotiate terms, accept/reject bids
- **Contract Management**: Track project lifecycle from bid acceptance to completion
- **Payment Processing**: Escrow payments via Cashfree (10% upfront, 90% on completion)
- **Real-time Chat**: Contract-based messaging between clients and freelancers
- **Review System**: Rate and review completed projects
- **Real-time Updates**: Live updates for bids, messages, payments via Supabase subscriptions

### Technical Features
- **Type Safety**: Full TypeScript implementation with Zod validation
- **Real-time**: Supabase subscriptions for live data updates
- **Security**: Firebase Admin SDK validation, Row Level Security (RLS)
- **Scalable**: Modular API routes, clean separation of concerns
- **Production Ready**: Optimized for Vercel deployment

## 🛠️ Setup & Installation

### Prerequisites
- Node.js 18+ and npm
- Firebase project with Authentication enabled
- Supabase project with PostgreSQL database
- Cashfree payment gateway account

### 1. Clone and Install

```bash
git clone <repository-url>
cd taskswap
npm install
```

### 2. Environment Configuration

```bash
cp .env.example .env.local
```

Fill in your environment variables:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
# ... other Firebase config

# Firebase Admin SDK
FIREBASE_PROJECT_ID=your_project_id
FIREBASE_CLIENT_EMAIL=your_service_account_email
FIREBASE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\n..."

# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Cashfree Payment Gateway
CASHFREE_CLIENT_ID=your_cashfree_client_id
CASHFREE_CLIENT_SECRET=your_cashfree_secret

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Database Setup

Run the Supabase schema:

```sql
-- Execute the contents of supabase_schema.sql in your Supabase SQL editor
```

The schema includes:
- All necessary tables with proper relationships
- Indexes for performance optimization
- Row Level Security (RLS) policies
- Triggers for automatic timestamp updates
- User rating calculation functions

### 4. Start Development

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 📊 API Routes

### Authentication
- `POST /api/auth/verify` - Verify Firebase token and create/update user

### Users
- `GET /api/users/[id]` - Get user profile
- `PATCH /api/users/[id]` - Update user profile

### Jobs
- `GET /api/jobs` - List jobs with filtering
- `POST /api/jobs` - Create new job (clients only)
- `GET /api/jobs/[id]` - Get job details with proposals
- `PATCH /api/jobs/[id]` - Update job
- `DELETE /api/jobs/[id]` - Delete job

### Bids (Proposals)
- `GET /api/bids` - List bids (filtered by user/job)
- `POST /api/bids` - Submit bid (freelancers only)
- `GET /api/bids/[id]` - Get bid details
- `PATCH /api/bids/[id]` - Update bid status (accept/reject/withdraw)

### Payments
- `POST /api/payments` - Create payment order
- `GET /api/payments?contract_id=...` - Get contract payments
- `POST /api/payments/webhook` - Cashfree webhook handler

### Real-time Features
- Message updates via Supabase subscriptions
- Payment status changes
- Bid status updates
- Job status changes

## 💻 Usage Examples

### Frontend API Usage

```typescript
import { api } from '@/lib/utils/api';

// Get jobs with filters
const jobs = await api.getJobs(new URLSearchParams({
  category: 'web-development',
  budget_min: '500',
  budget_max: '2000'
}));

// Submit a bid
const bid = await api.createBid({
  job_id: 'job-uuid',
  cover_letter: 'I would like to work on this project...',
  bid_amount: 1500,
  timeline_days: 14
});

// Accept a bid (creates contract)
await api.updateBidStatus('bid-uuid', 'ACCEPTED');
```

### Real-time Subscriptions

```typescript
import { useMessageUpdates } from '@/lib/hooks/useRealtimeSubscription';

function ChatComponent({ contractId }) {
  const { messages, isConnected } = useMessageUpdates(contractId);
  
  return (
    <div>
      <div>Status: {isConnected ? 'Connected' : 'Disconnected'}</div>
      {messages.map(message => (
        <div key={message.id}>{message.body}</div>
      ))}
    </div>
  );
}
```

## 🚀 Deployment

### Vercel Deployment

1. Connect your repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Environment Variables for Production

```env
NODE_ENV=production
NEXT_PUBLIC_APP_URL=https://your-domain.vercel.app
# ... all other environment variables
```

### Build Commands

```bash
npm run build        # Build for production
npm run start        # Start production server
npm run lint         # Lint code
npm run type-check   # TypeScript validation
```

## 🔒 Security

- **Authentication**: Firebase Admin SDK validates all API requests
- **Authorization**: Role-based access control (CLIENT/FREELANCER/ADMIN)
- **Database**: Row Level Security (RLS) policies in Supabase
- **Validation**: Zod schemas validate all API inputs
- **Payment Security**: Cashfree webhook signature verification

## 📈 Performance

- **Database**: Optimized indexes on frequently queried columns
- **Real-time**: Efficient Supabase subscriptions with proper cleanup
- **API**: Optimized queries with proper joins and filtering
- **Frontend**: Next.js 14 optimizations, dynamic imports

## 🤝 Development Workflow

1. **Database Changes**: Update `supabase_schema.sql` and apply to Supabase
2. **API Changes**: Update API routes in `app/api/`
3. **Frontend Changes**: Update components and pages
4. **Type Safety**: Update TypeScript types in `lib/types/`
5. **Validation**: Update Zod schemas in `lib/validations/`

## 📝 License

MIT License - see LICENSE file for details.

---

**Built with ❤️ using Next.js 14, Firebase, Supabase, and TypeScript**