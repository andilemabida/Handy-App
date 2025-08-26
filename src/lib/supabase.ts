import { createClient } from '@supabase/supabase-js'

let supabaseUrl = import.meta.env.VITE_SUPABASE_URL
let supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY


if (!supabaseUrl || !supabaseAnonKey) {

  console.warn('Supabase environment variables not found. Using fallback configuration.')
  console.warn('Please ensure your Supabase integration is properly connected through Lovable.')
  

  supabaseUrl = 'https://rcqmnfnphukehylivfrd.supabase.co'
  supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJjcW1uZm5waHVrZWh5bGl2ZnJkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTYxODQ0MjYsImV4cCI6MjA3MTc2MDQyNn0.E5px_WxswSrapI9K8fqJ64PvjKA12G56stXsVCcN8j0'
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          phone: string | null
          location: string | null
          province: string | null
          city: string | null
          user_type: 'customer' | 'provider'
          is_verified: boolean
          is_online: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          phone?: string | null
          location?: string | null
          province?: string | null
          city?: string | null
          user_type?: 'customer' | 'provider'
          is_verified?: boolean
          is_online?: boolean
        }
        Update: {
          full_name?: string | null
          avatar_url?: string | null
          phone?: string | null
          location?: string | null
          province?: string | null
          city?: string | null
          user_type?: 'customer' | 'provider'
          is_verified?: boolean
          is_online?: boolean
        }
      }
      service_categories: {
        Row: {
          id: string
          name: string
          description: string | null
          icon_name: string | null
          color_class: string | null
          created_at: string
        }
      }
      service_providers: {
        Row: {
          id: string
          user_id: string
          business_name: string | null
          description: string | null
          hourly_rate: number | null
          response_time: string | null
          experience_years: number | null
          portfolio_images: string[] | null
          availability: Record<string, boolean>
          created_at: string
          updated_at: string
        }
      }
      bookings: {
        Row: {
          id: string
          customer_id: string
          provider_id: string
          category_id: string
          title: string
          description: string
          location: string
          scheduled_date: string
          estimated_hours: number | null
          hourly_rate: number | null
          total_amount: number | null
          status: 'pending' | 'accepted' | 'in_progress' | 'completed' | 'cancelled'
          created_at: string
          updated_at: string
        }
      }
    }
  }
}