"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { ChannelSearch } from "@/components/channel-search"
import { ChannelOverview } from "@/components/channel-overview"
import { NicheBrands } from "@/components/niche-brands"
import { SimilarCreators } from "@/components/similar-creators"
import { RecentSponsors } from "@/components/recent-sponsors"
import { DashboardSkeleton } from "@/components/dashboard-skeleton"
import { StatCard } from "@/components/stat-card"
import { fetchDashboardData } from "@/lib/api"
import type { DashboardData } from "@/lib/database.types"

export default function Home() {
  const [isLoading, setIsLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null)
  const [error, setError] = useState<string | null>(null)

  const handleSearch = async (searchQuery: string) => {
    setIsLoading(true)
    setHasSearched(true)
    setError(null)
    
    try {
      // Search query is just a trigger - we fetch all data from database
      const data = await fetchDashboardData()
      
      if (!data) {
        setError("No data found in database.")
        setDashboardData(null)
      } else {
        setDashboardData(data)
      }
    } catch (err) {
      console.error('Error fetching data:', err)
      setError("Failed to fetch data. Please try again.")
      setDashboardData(null)
    } finally {
      setIsLoading(false)
    }
  }

  // Helper to format numbers
  const formatNumber = (num: number): string => {
    if (num >= 1_000_000) return (num / 1_000_000).toFixed(1) + "M"
    if (num >= 1_000) return (num / 1_000).toFixed(1) + "K"
    return num.toString()
  }

  // Calculate stats from data
  const getStats = () => {
    if (!dashboardData) return null
    
    const { channel, sponsorships, similarChannels } = dashboardData
    
    // Calculate total estimated earnings from sponsorships
    const totalEarnings = sponsorships.reduce((sum, s) => sum + (s.estimated_amount || 0), 0)
    
    // Average views per video (using view_count / video_count if available, else use view_count)
    const avgViews = channel.video_count > 0 
      ? Math.round(channel.view_count / channel.video_count)
      : channel.view_count
    
    // Count unique sponsors
    const uniqueSponsors = new Set(sponsorships.map(s => s.sponsor_id)).size
    
    // Calculate rank among similar channels (simplified)
    const allChannelsSubs = [channel.subscriber_count, ...similarChannels.map(c => c.subscriber_count)]
      .sort((a, b) => b - a)
    const rank = allChannelsSubs.indexOf(channel.subscriber_count) + 1
    
    return {
      totalEarnings,
      avgViews,
      uniqueSponsors,
      rank,
      totalChannels: allChannelsSubs.length
    }
  }

  // Transform data for components
  const getChannelOverviewData = () => {
    if (!dashboardData) return null
    const { channel } = dashboardData
    
    return {
      name: channel.name,
      handle: channel.channel_id,
      subscribers: channel.subscriber_count,
      totalViews: channel.view_count,
      thumbnailUrl: channel.thumbnail_url,
      description: channel.description
    }
  }

  const getBrandsData = () => {
    if (!dashboardData) return []
    
    // Group sponsors by count
    return dashboardData.topSponsors.map(({ sponsor, count }) => ({
      name: sponsor.name,
      count,
      logoUrl: sponsor.logo_url
    }))
  }

  const getSimilarCreatorsData = () => {
    if (!dashboardData) return []
    
    // Show all channels from the database
    return dashboardData.similarChannels.map(channel => ({
      name: channel.name,
      handle: channel.channel_id,
      subscribers: channel.subscriber_count,
      thumbnailUrl: channel.thumbnail_url
    }))
  }

  const getRecentSponsorsData = () => {
    if (!dashboardData) return []
    
    return dashboardData.sponsorships.map(s => ({
      videoUrl: s.video_url,
      brand: s.sponsor?.name || 'Unknown',
      dealDate: s.deal_date,
      estimatedAmount: s.estimated_amount
    }))
  }

  const stats = getStats()

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 py-8">
        {/* Search Section */}
        <section className={`transition-all duration-500 ${dashboardData ? 'pt-4 pb-8' : 'py-20'}`}>
          <ChannelSearch onSearch={handleSearch} isLoading={isLoading} />
        </section>

        {/* Error State */}
        {error && !isLoading && (
          <section className="py-8">
            <div className="max-w-md mx-auto p-6 rounded-md border-2 border-black bg-red-100 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] text-center">
              <p className="font-bold text-black">{error}</p>
              <p className="text-sm text-neutral-600 mt-2">Try searching for a channel name that exists in the database.</p>
            </div>
          </section>
        )}

        {/* Loading State */}
        {isLoading && (
          <section className="py-8">
            <DashboardSkeleton />
          </section>
        )}

        {/* Dashboard */}
        {dashboardData && !isLoading && (
          <section className="space-y-6 animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
            {/* Quick Stats */}
            {stats && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                  title="Total Sponsorship Value"
                  value={stats.totalEarnings > 0 ? `$${formatNumber(stats.totalEarnings)}` : "N/A"}
                  subtitle="From detected sponsorships"
                  accentColor="emerald"
                />
                <StatCard
                  title="Total Views"
                  value={formatNumber(dashboardData.channel.view_count)}
                  subtitle="Across all videos"
                  accentColor="indigo"
                />
                <StatCard
                  title="Sponsors Detected"
                  value={stats.uniqueSponsors.toString()}
                  subtitle={`${dashboardData.sponsorships.length} total deals`}
                  accentColor="amber"
                />
                <StatCard
                  title="Subscriber Rank"
                  value={`#${stats.rank}`}
                  subtitle={`of ${stats.totalChannels} channels`}
                  accentColor="violet"
                />
              </div>
            )}

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <ChannelOverview channel={getChannelOverviewData()!} />
              <NicheBrands brands={getBrandsData()} />
              <SimilarCreators creators={getSimilarCreatorsData()} />
              <RecentSponsors sponsorships={getRecentSponsorsData()} />
            </div>
          </section>
        )}

        {/* Empty State - Before Search */}
        {!hasSearched && (
          <section className="py-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="p-6 rounded-md border-2 border-black bg-white group shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all">
                <div className="w-12 h-12 rounded-md border-2 border-black bg-emerald-400 flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <span className="text-lg font-black text-black">$</span>
                </div>
                <h3 className="font-bold mb-2 uppercase">Know Your Worth</h3>
                <p className="text-sm text-neutral-600 leading-relaxed font-medium">
                  Data-driven sponsorship insights based on real brand deals.
                </p>
              </div>
              <div className="p-6 rounded-md border-2 border-black bg-white group shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all">
                <div className="w-12 h-12 rounded-md border-2 border-black bg-indigo-400 flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <span className="text-lg font-black text-black">%</span>
                </div>
                <h3 className="font-bold mb-2 uppercase">Discover Sponsors</h3>
                <p className="text-sm text-neutral-600 leading-relaxed font-medium">
                  See which brands are actively sponsoring creators.
                </p>
              </div>
              <div className="p-6 rounded-md border-2 border-black bg-white group shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all">
                <div className="w-12 h-12 rounded-md border-2 border-black bg-amber-400 flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <span className="text-lg font-black text-black">→</span>
                </div>
                <h3 className="font-bold mb-2 uppercase">Market Insights</h3>
                <p className="text-sm text-neutral-600 leading-relaxed font-medium">
                  Compare with similar creators and find opportunities.
                </p>
              </div>
            </div>
          </section>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t-2 border-black mt-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-md bg-black border-2 border-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                <span className="text-white font-black text-xs">V</span>
              </div>
              <span className="text-sm font-bold text-neutral-600">
                Vyora — Built for the Creator Economy
              </span>
            </div>
            <p className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
              Powered by Supabase
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
