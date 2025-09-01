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
          role: 'CLIENT' | 'FREELANCER' | 'ADMIN'
          name: string
          email: string
          profile_image: string | null
          headline: string | null
          bio: string | null
          skills: string[]
          hourly_rate: number | null
          rating: number | null
          review_count: number
          is_active: boolean
          last_login_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          firebase_uid: string
          role?: 'CLIENT' | 'FREELANCER' | 'ADMIN'
          name: string
          email: string
          profile_image?: string | null
          headline?: string | null
          bio?: string | null
          skills?: string[]
          hourly_rate?: number | null
          rating?: number | null
          review_count?: number
          is_active?: boolean
          last_login_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          firebase_uid?: string
          role?: 'CLIENT' | 'FREELANCER' | 'ADMIN'
          name?: string
          email?: string
          profile_image?: string | null
          headline?: string | null
          bio?: string | null
          skills?: string[]
          hourly_rate?: number | null
          rating?: number | null
          review_count?: number
          is_active?: boolean
          last_login_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: []
      }
      jobs: {
        Row: {
          id: string
          client_id: string
          title: string
          description: string
          category: string
          skills_required: string[]
          budget_type: 'FIXED' | 'HOURLY'
          budget_min: number | null
          budget_max: number | null
          deadline: string | null
          status: 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          client_id: string
          title: string
          description: string
          category: string
          skills_required?: string[]
          budget_type: 'FIXED' | 'HOURLY'
          budget_min?: number | null
          budget_max?: number | null
          deadline?: string | null
          status?: 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          client_id?: string
          title?: string
          description?: string
          category?: string
          skills_required?: string[]
          budget_type?: 'FIXED' | 'HOURLY'
          budget_min?: number | null
          budget_max?: number | null
          deadline?: string | null
          status?: 'OPEN' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED'
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'jobs_client_id_fkey'
            columns: ['client_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          }
        ]
      }
      proposals: {
        Row: {
          id: string
          job_id: string
          freelancer_id: string
          cover_letter: string
          bid_amount: number
          timeline_days: number | null
          status: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'WITHDRAWN'
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          job_id: string
          freelancer_id: string
          cover_letter: string
          bid_amount: number
          timeline_days?: number | null
          status?: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'WITHDRAWN'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          job_id?: string
          freelancer_id?: string
          cover_letter?: string
          bid_amount?: number
          timeline_days?: number | null
          status?: 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'WITHDRAWN'
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'proposals_job_id_fkey'
            columns: ['job_id']
            isOneToOne: false
            referencedRelation: 'jobs'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'proposals_freelancer_id_fkey'
            columns: ['freelancer_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          }
        ]
      }
      contracts: {
        Row: {
          id: string
          job_id: string
          client_id: string
          freelancer_id: string
          agreed_amount: number
          status: 'ACTIVE' | 'COMPLETED' | 'CANCELLED' | 'DISPUTED'
          started_at: string
          completed_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          job_id: string
          client_id: string
          freelancer_id: string
          agreed_amount: number
          status?: 'ACTIVE' | 'COMPLETED' | 'CANCELLED' | 'DISPUTED'
          started_at?: string
          completed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          job_id?: string
          client_id?: string
          freelancer_id?: string
          agreed_amount?: number
          status?: 'ACTIVE' | 'COMPLETED' | 'CANCELLED' | 'DISPUTED'
          started_at?: string
          completed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'contracts_job_id_fkey'
            columns: ['job_id']
            isOneToOne: false
            referencedRelation: 'jobs'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'contracts_client_id_fkey'
            columns: ['client_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'contracts_freelancer_id_fkey'
            columns: ['freelancer_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          }
        ]
      }
      payments: {
        Row: {
          id: string
          contract_id: string
          client_id: string
          freelancer_id: string
          amount: number
          platform_fee: number
          status: 'PENDING' | 'ESCROWED' | 'RELEASED' | 'FAILED' | 'REFUNDED'
          cf_order_id: string | null
          cf_reference_id: string | null
          payment_link: string | null
          is_upfront_payment: boolean
          processed_at: string | null
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          contract_id: string
          client_id: string
          freelancer_id: string
          amount: number
          platform_fee: number
          status?: 'PENDING' | 'ESCROWED' | 'RELEASED' | 'FAILED' | 'REFUNDED'
          cf_order_id?: string | null
          cf_reference_id?: string | null
          payment_link?: string | null
          is_upfront_payment?: boolean
          processed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          contract_id?: string
          client_id?: string
          freelancer_id?: string
          amount?: number
          platform_fee?: number
          status?: 'PENDING' | 'ESCROWED' | 'RELEASED' | 'FAILED' | 'REFUNDED'
          cf_order_id?: string | null
          cf_reference_id?: string | null
          payment_link?: string | null
          is_upfront_payment?: boolean
          processed_at?: string | null
          created_at?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'payments_contract_id_fkey'
            columns: ['contract_id']
            isOneToOne: false
            referencedRelation: 'contracts'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'payments_client_id_fkey'
            columns: ['client_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'payments_freelancer_id_fkey'
            columns: ['freelancer_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          }
        ]
      }
      messages: {
        Row: {
          id: string
          contract_id: string
          sender_id: string
          receiver_id: string
          body: string
          is_read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          contract_id: string
          sender_id: string
          receiver_id: string
          body: string
          is_read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          contract_id?: string
          sender_id?: string
          receiver_id?: string
          body?: string
          is_read?: boolean
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'messages_contract_id_fkey'
            columns: ['contract_id']
            isOneToOne: false
            referencedRelation: 'contracts'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'messages_sender_id_fkey'
            columns: ['sender_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'messages_receiver_id_fkey'
            columns: ['receiver_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          }
        ]
      }
      reviews: {
        Row: {
          id: string
          contract_id: string
          author_id: string
          target_id: string
          rating: number
          comment: string | null
          created_at: string
        }
        Insert: {
          id?: string
          contract_id: string
          author_id: string
          target_id: string
          rating: number
          comment?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          contract_id?: string
          author_id?: string
          target_id?: string
          rating?: number
          comment?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'reviews_contract_id_fkey'
            columns: ['contract_id']
            isOneToOne: false
            referencedRelation: 'contracts'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'reviews_author_id_fkey'
            columns: ['author_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'reviews_target_id_fkey'
            columns: ['target_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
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