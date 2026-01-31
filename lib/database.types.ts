// Database types based on the Supabase schema

export interface Channel {
  id: string
  channel_id: string
  name: string
  description: string | null
  thumbnail_url: string | null
  subscriber_count: number
  video_count: number
  view_count: number
  niche: string | null
  country: string | null
  estimated_rate_min: number | null
  estimated_rate_max: number | null
  created_at: string
  updated_at: string
}

export interface Sponsor {
  id: string
  name: string
  logo_url: string | null
  website: string | null
  niche: string | null
  description: string | null
  created_at: string
}

export interface Sponsorship {
  id: string
  channel_id: string
  sponsor_id: string
  video_url: string | null
  deal_date: string | null
  estimated_amount: number | null
  created_at: string
  // Joined data
  sponsor?: Sponsor
  channel?: Channel
}

export interface User {
  id: string
  email: string
  name: string | null
  avatar_url: string | null
  created_at: string
  updated_at: string
}

export interface SavedChannel {
  id: string
  user_id: string
  channel_id: string
  created_at: string
}

// Dashboard data types
export interface DashboardData {
  channel: Channel
  sponsorships: (Sponsorship & { sponsor: Sponsor })[]
  similarChannels: Channel[]
  topSponsors: { sponsor: Sponsor; count: number }[]
}
