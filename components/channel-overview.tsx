"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { 
  Users, 
  Eye, 
  TrendingUp, 
  MapPin,
  Youtube,
  ExternalLink
} from "lucide-react"

interface ChannelData {
  name: string
  handle: string
  subscribers: number
  totalViews: number
  totalVideos: number
  niche: string
  location: string
  engagementRate: number
  avatarUrl?: string
}

interface ChannelOverviewProps {
  channel: ChannelData
}

function formatNumber(num: number): string {
  if (num >= 1_000_000) {
    return (num / 1_000_000).toFixed(1) + "M"
  }
  if (num >= 1_000) {
    return (num / 1_000).toFixed(1) + "K"
  }
  return num.toString()
}

export function ChannelOverview({ channel }: ChannelOverviewProps) {
  return (
    <Card className="col-span-full lg:col-span-2">
      <CardHeader>
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-md border-2 border-black bg-red-400 flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
              {channel.avatarUrl ? (
                <img 
                  src={channel.avatarUrl} 
                  alt={channel.name} 
                  className="w-full h-full rounded-md object-cover"
                />
              ) : (
                <Youtube className="w-8 h-8 text-black" />
              )}
            </div>
            <div>
              <CardTitle className="text-xl normal-case">{channel.name}</CardTitle>
              <CardDescription className="flex items-center gap-2 font-medium">
                @{channel.handle}
                <ExternalLink className="w-3 h-3" />
              </CardDescription>
            </div>
          </div>
          <Badge variant="secondary" className="capitalize">
            {channel.niche}
          </Badge>
        </div>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div className="space-y-1 p-3 border-2 border-black rounded-md bg-neutral-50">
            <p className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Subscribers</p>
            <p className="text-2xl font-black">{formatNumber(channel.subscribers)}</p>
          </div>
          <div className="space-y-1 p-3 border-2 border-black rounded-md bg-neutral-50">
            <p className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Total Views</p>
            <p className="text-2xl font-black">{formatNumber(channel.totalViews)}</p>
          </div>
          <div className="space-y-1 p-3 border-2 border-black rounded-md bg-neutral-50">
            <p className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Engagement</p>
            <p className="text-2xl font-black">{channel.engagementRate.toFixed(1)}%</p>
          </div>
          <div className="space-y-1 p-3 border-2 border-black rounded-md bg-neutral-50">
            <p className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Location</p>
            <p className="text-2xl font-black">{channel.location}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
