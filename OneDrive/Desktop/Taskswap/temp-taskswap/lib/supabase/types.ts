export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      users: {
        Row: {
          id: string
          firebase_uid: string
          email: string
          name: string
          role: 'CLIENT' | 'FREELANCER' | 'ADMIN'
          avatar_url: string | null
          bio: string | null
          skills: string[]
          hourly_rate: number | null
          location: string | null
          phone: string | null
          rating: number
          total_jobs_completed: number
          total_earned: number
          total_spent: number
          is_active: boolean
          email_verified: boolean
          profile_completed: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          firebase_uid: string
          email: string
          name: string
          role?: 'CLIENT' | 'FREELANCER' | 'ADMIN'
          avatar_url?: string | null
          bio?: string | null
          skills?: string[]
          hourly_rate?: number | null
          location?: string | null
          phone?: string | null
          rating?: number
          total_jobs_completed?: number
          total_earned?: number
          total_spent?: number
          is_active?: boolean
          email_verified?: boolean
          profile_completed?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          firebase_uid?: string
          email?: string
          name?: string
          role?: 'CLIENT' | 'FREELANCER' | 'ADMIN'
          avatar_url?: string | null
          bio?: string | null
          skills?: string[]
          hourly_rate?: number | null
          location?: string | null
          phone?: string | null
          rating?: number
          total_jobs_completed?: number
          total_earned?: number
          total_spent?: number
          is_active?: boolean
          email_verified?: boolean
          profile_completed?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      jobs: {
        Row: {
          id: string
          title: string
          description: string
          category: string
          subcategory: string | null
          budget_type: 'FIXED' | 'HOURLY'
          budget_min: number | null
          budget_max: number | null
          hourly_rate: number | null
          skills_required: string[]
          experience_level: 'BEGINNER' | 'INTERMEDIATE' | 'EXPERT'
          duration: string | null
          client_id: string
          status: 'DRAFT' | 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
          proposals_count: number
          deadline: string | null
          attachments: string[]
          location_required: boolean
          remote_allowed: boolean
          featured: boolean
          urgent: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          description: string
          category: string
          subcategory?: string | null
          budget_type: 'FIXED' | 'HOURLY'
          budget_min?: number | null
          budget_max?: number | null
          hourly_rate?: number | null
          skills_required?: string[]
          experience_level?: 'BEGINNER' | 'INTERMEDIATE' | 'EXPERT'
          duration?: string | null
          client_id: string
          status?: 'DRAFT' | 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
          proposals_count?: number
          deadline?: string | null
          attachments?: string[]
          location_required?: boolean
          remote_allowed?: boolean
          featured?: boolean
          urgent?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          description?: string
          category?: string
          subcategory?: string | null
          budget_type?: 'FIXED' | 'HOURLY'
          budget_min?: number | null
          budget_max?: number | null
          hourly_rate?: number | null
          skills_required?: string[]
          experience_level?: 'BEGINNER' | 'INTERMEDIATE' | 'EXPERT'
          duration?: string | null
          client_id?: string
          status?: 'DRAFT' | 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
          proposals_count?: number
          deadline?: string | null
          attachments?: string[]
          location_required?: boolean
          remote_allowed?: boolean
          featured?: boolean
          urgent?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "jobs_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      bids: {
        Row: {
          id: string
          job_id: string
          freelancer_id: string
          cover_letter: string
          bid_amount: number
          delivery_time: number
          status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'WITHDRAWN'
          attachments: string[]
          milestones: Json | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          job_id: string
          freelancer_id: string
          cover_letter: string
          bid_amount: number
          delivery_time: number
          status?: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'WITHDRAWN'
          attachments?: string[]
          milestones?: Json | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          job_id?: string
          freelancer_id?: string
          cover_letter?: string
          bid_amount?: number
          delivery_time?: number
          status?: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'WITHDRAWN'
          attachments?: string[]
          milestones?: Json | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "bids_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "bids_freelancer_id_fkey"
            columns: ["freelancer_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          }
        ]
      }
      contracts: {
        Row: {
          id: string
          job_id: string
          client_id: string
          freelancer_id: string
          bid_id: string
          title: string
          amount: number
          status: 'ACTIVE' | 'COMPLETED' | 'CANCELLED' | 'DISPUTED'
          start_date: string
          end_date: string | null
          milestones: Json | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          job_id: string
          client_id: string
          freelancer_id: string
          bid_id: string
          title: string
          amount: number
          status?: 'ACTIVE' | 'COMPLETED' | 'CANCELLED' | 'DISPUTED'
          start_date?: string
          end_date?: string | null
          milestones?: Json | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          job_id?: string
          client_id?: string
          freelancer_id?: string
          bid_id?: string
          title?: string
          amount?: number
          status?: 'ACTIVE' | 'COMPLETED' | 'CANCELLED' | 'DISPUTED'
          start_date?: string
          end_date?: string | null
          milestones?: Json | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "contracts_job_id_fkey"
            columns: ["job_id"]
            isOneToOne: false
            referencedRelation: "jobs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_freelancer_id_fkey"
            columns: ["freelancer_id"]
            isOneToOne: false
            referencedRelation: "users"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "contracts_bid_id_fkey"
            columns: ["bid_id"]
            isOneToOne: false
            referencedRelation: "bids"
            referencedColumns: ["id"]
          }
        ]
      }
      payments: {
        Row: {
          id: string
          contract_id: string
          amount: number
          type: 'UPFRONT' | 'COMPLETION' | 'MILESTONE'
          status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED'
          payment_method: string | null
          cashfree_order_id: string | null
          cashfree_payment_id: string | null
          transaction_fee: number
          net_amount: number
          metadata: Json | null
          processed_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          contract_id: string
          amount: number
          type: 'UPFRONT' | 'COMPLETION' | 'MILESTONE'
          status?: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED'
          payment_method?: string | null
          cashfree_order_id?: string | null
          cashfree_payment_id?: string | null
          transaction_fee?: number
          net_amount?: number
          metadata?: Json | null
          processed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          contract_id?: string
          amount?: number
          type?: 'UPFRONT' | 'COMPLETION' | 'MILESTONE'
          status?: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED' | 'REFUNDED'
          payment_method?: string | null
          cashfree_order_id?: string | null
          cashfree_payment_id?: string | null
          transaction_fee?: number
          net_amount?: number
          metadata?: Json | null
          processed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payments_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "contracts"
            referencedColumns: ["id"]
          }
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}