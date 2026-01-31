import { supabase } from './supabase'
import type { Channel, Sponsor, Sponsorship, DashboardData } from './database.types'

/**
 * Fetch a channel by name (partial match)
 */
export async function fetchChannelByName(searchQuery: string): Promise<Channel | null> {
  const { data, error } = await supabase
    .from('channels')
    .select('*')
    .ilike('name', `%${searchQuery}%`)
    .limit(1)
    .single()

  if (error) {
    console.error('Error fetching channel:', error)
    return null
  }

  return data
}

/**
 * Fetch all channels
 */
export async function fetchAllChannels(): Promise<Channel[]> {
  const { data, error } = await supabase
    .from('channels')
    .select('*')
    .order('subscriber_count', { ascending: false })

  if (error) {
    console.error('Error fetching channels:', error)
    return []
  }

  return data || []
}

/**
 * Fetch sponsorships for a channel with sponsor details
 */
export async function fetchChannelSponsorships(channelId: string): Promise<(Sponsorship & { sponsor: Sponsor })[]> {
  const { data, error } = await supabase
    .from('sponsorships')
    .select(`
      *,
      sponsor:sponsors(*)
    `)
    .eq('channel_id', channelId)
    .order('deal_date', { ascending: false })

  if (error) {
    console.error('Error fetching sponsorships:', error)
    return []
  }

  return data || []
}

/**
 * Fetch similar channels (excluding the current one)
 */
export async function fetchSimilarChannels(currentChannelId: string, limit: number = 4): Promise<Channel[]> {
  const { data, error } = await supabase
    .from('channels')
    .select('*')
    .neq('id', currentChannelId)
    .order('subscriber_count', { ascending: false })
    .limit(limit)

  if (error) {
    console.error('Error fetching similar channels:', error)
    return []
  }

  return data || []
}

/**
 * Fetch all sponsors
 */
export async function fetchAllSponsors(): Promise<Sponsor[]> {
  const { data, error } = await supabase
    .from('sponsors')
    .select('*')
    .order('name')

  if (error) {
    console.error('Error fetching sponsors:', error)
    return []
  }

  return data || []
}

/**
 * Get top sponsors by sponsorship count
 */
export async function fetchTopSponsors(limit: number = 5): Promise<{ sponsor: Sponsor; count: number }[]> {
  // First get all sponsorships with sponsor data
  const { data: sponsorships, error } = await supabase
    .from('sponsorships')
    .select(`
      sponsor_id,
      sponsor:sponsors(*)
    `)

  if (error) {
    console.error('Error fetching top sponsors:', error)
    return []
  }

  // Count sponsorships per sponsor
  const sponsorCounts = new Map<string, { sponsor: Sponsor; count: number }>()
  
  for (const s of sponsorships || []) {
    if (s.sponsor) {
      const sponsorData = Array.isArray(s.sponsor) ? s.sponsor[0] : s.sponsor
      if (sponsorData) {
        const existing = sponsorCounts.get(s.sponsor_id)
        if (existing) {
          existing.count++
        } else {
          sponsorCounts.set(s.sponsor_id, { sponsor: sponsorData as Sponsor, count: 1 })
        }
      }
    }
  }

  // Sort by count and return top N
  return Array.from(sponsorCounts.values())
    .sort((a, b) => b.count - a.count)
    .slice(0, limit)
}

/**
 * Fetch complete dashboard data
 * Shows all channels from database regardless of search query
 */
export async function fetchDashboardData(): Promise<DashboardData | null> {
  // Fetch all channels from database
  const allChannels = await fetchAllChannels()
  
  if (allChannels.length === 0) {
    return null
  }

  // Use the first channel as the "main" channel for overview
  const channel = allChannels[0]

  // Fetch sponsorships and top sponsors
  const [sponsorships, topSponsors] = await Promise.all([
    fetchChannelSponsorships(channel.id),
    fetchTopSponsors(5)
  ])

  return {
    channel,
    sponsorships,
    similarChannels: allChannels, // Show all channels in similar creators
    topSponsors
  }
}
