"use client"

import { useState } from "react"
import { Header } from "@/components/header"
import { ChannelSearch } from "@/components/channel-search"
import { ChannelOverview } from "@/components/channel-overview"
import { RateEstimation } from "@/components/rate-estimation"
import { NicheBrands } from "@/components/niche-brands"
import { SimilarCreators } from "@/components/similar-creators"
import { RecentSponsors } from "@/components/recent-sponsors"
import { DashboardSkeleton } from "@/components/dashboard-skeleton"
import { StatCard } from "@/components/stat-card"

// Mock data - will be replaced with Supabase integration
const mockChannelData = {
  name: "Tech With Tim",
  handle: "TechWithTim",
  subscribers: 1_200_000,
  totalViews: 89_500_000,
  totalVideos: 842,
  niche: "Tech & Programming",
  location: "USA",
  engagementRate: 5.2,
}

const mockRates = {
  dedicatedLow: 8000,
  dedicatedHigh: 12000,
  integrationLow: 3500,
  integrationHigh: 5500,
  mentionLow: 1500,
  mentionHigh: 2500,
  confidence: "high" as const,
}

const mockBrands = [
  { name: "Brilliant", count: 12, category: "Education" },
  { name: "NordVPN", count: 8, category: "Security" },
  { name: "MongoDB", count: 5, category: "Database" },
  { name: "Hostinger", count: 4, category: "Hosting" },
  { name: "Notion", count: 3, category: "Productivity" },
]

const mockSimilarCreators = [
  { name: "Corey Schafer", handle: "cschafer", subscribers: 1_100_000, estimatedRate: 6500, sponsorsPerMonth: 2 },
  { name: "Traversy Media", handle: "TraversyMedia", subscribers: 2_200_000, estimatedRate: 9000, sponsorsPerMonth: 3 },
  { name: "sentdex", handle: "sentdex", subscribers: 1_300_000, estimatedRate: 5000, sponsorsPerMonth: 1 },
  { name: "Fireship", handle: "Fireship", subscribers: 2_800_000, estimatedRate: 15000, sponsorsPerMonth: 2 },
]

const mockSponsoredVideos = [
  { title: "Python Full Course for Beginners 2024", brand: "Brilliant", dealType: "integration" as const, date: "Jan 15, 2024", views: 245000, confidence: 95 },
  { title: "Build a REST API with FastAPI", brand: "MongoDB", dealType: "dedicated" as const, date: "Jan 8, 2024", views: 189000, confidence: 92 },
  { title: "Machine Learning Roadmap 2024", brand: "DataCamp", dealType: "integration" as const, date: "Dec 28, 2023", views: 312000, confidence: 88 },
  { title: "VS Code Setup for Python Development", brand: "Notion", dealType: "mention" as const, date: "Dec 15, 2023", views: 156000, confidence: 78 },
]

export default function Home() {
  const [isLoading, setIsLoading] = useState(false)
  const [hasSearched, setHasSearched] = useState(false)
  const [showDashboard, setShowDashboard] = useState(false)

  const handleSearch = (channelUrl: string) => {
    setIsLoading(true)
    setHasSearched(true)
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false)
      setShowDashboard(true)
    }, 2000)
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 sm:px-6 py-8">
        {/* Search Section */}
        <section className={`transition-all duration-500 ${showDashboard ? 'pt-4 pb-8' : 'py-20'}`}>
          <ChannelSearch onSearch={handleSearch} isLoading={isLoading} />
        </section>

        {/* Loading State */}
        {isLoading && (
          <section className="py-8">
            <DashboardSkeleton />
          </section>
        )}

        {/* Dashboard */}
        {showDashboard && !isLoading && (
          <section className="space-y-6 animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
            {/* Quick Stats */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <StatCard
                title="Est. Annual Revenue"
                value="$84,000"
                subtitle="Based on current sponsor frequency"
                trend={{ value: 12, label: "vs last year" }}
                accentColor="emerald"
              />
              <StatCard
                title="Avg Views / Video"
                value="152K"
                trend={{ value: 8, label: "vs avg" }}
                accentColor="indigo"
              />
              <StatCard
                title="Sponsors This Year"
                value="24"
                subtitle="~2 per month average"
                accentColor="amber"
              />
              <StatCard
                title="Niche Rank"
                value="#12"
                subtitle="in Tech & Programming"
                accentColor="violet"
              />
            </div>

            {/* Main Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <ChannelOverview channel={mockChannelData} />
              <RateEstimation rates={mockRates} />
              <NicheBrands brands={mockBrands} niche={mockChannelData.niche} />
              <SimilarCreators creators={mockSimilarCreators} />
              <RecentSponsors videos={mockSponsoredVideos} />
            </div>
          </section>
        )}

        {/* Empty State - Before Search */}
        {!hasSearched && (
          <section className="py-16">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              <div className="p-6 rounded-md border-2 border-black bg-white group shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-md border-2 border-black bg-emerald-400 flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <span className="text-lg font-black text-black">$</span>
                </div>
                <h3 className="font-bold mb-2 uppercase">Know Your Worth</h3>
                <p className="text-sm text-neutral-600 leading-relaxed font-medium">
                  Data-driven sponsorship rates based on your metrics and niche benchmarks.
                </p>
              </div>
              <div className="p-6 rounded-md border-2 border-black bg-white group shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-md border-2 border-black bg-indigo-400 flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <span className="text-lg font-black text-black">%</span>
                </div>
                <h3 className="font-bold mb-2 uppercase">Discover Sponsors</h3>
                <p className="text-sm text-neutral-600 leading-relaxed font-medium">
                  See which brands are actively sponsoring creators in your niche.
                </p>
              </div>
              <div className="p-6 rounded-md border-2 border-black bg-white group shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer">
                <div className="w-12 h-12 rounded-md border-2 border-black bg-amber-400 flex items-center justify-center mb-4 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                  <span className="text-lg font-black text-black">→</span>
                </div>
                <h3 className="font-bold mb-2 uppercase">Market Insights</h3>
                <p className="text-sm text-neutral-600 leading-relaxed font-medium">
                  Compare with similar creators and understand market trends.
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
              <div className="w-8 h-8 rounded-md border-2 border-black bg-black flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,0.3)]">
                <span className="text-white font-black text-sm">V</span>
              </div>
              <span className="text-sm text-neutral-600 font-bold">
                Vyora — Built for the Creator Economy
              </span>
            </div>
            <p className="text-xs font-bold text-neutral-500 uppercase tracking-wider">
              Powered by Nexla Express + Apify
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
