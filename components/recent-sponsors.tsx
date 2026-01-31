"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { PlayCircle, Calendar } from "lucide-react"

interface SponsoredVideo {
  title: string
  brand: string
  dealType: "dedicated" | "integration" | "mention"
  date: string
  views: number
  confidence: number
}

interface RecentSponsorsProps {
  videos: SponsoredVideo[]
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

const dealTypeColors = {
  dedicated: "bg-black text-white border-black",
  integration: "bg-indigo-400 text-black border-black",
  mention: "bg-neutral-200 text-black border-black",
}

export function RecentSponsors({ videos }: RecentSponsorsProps) {
  return (
    <Card className="col-span-full">
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Detected Sponsorships</span>
          <CardTitle className="text-lg mt-1 normal-case">Recent Brand Deals</CardTitle>
        </div>
        <Badge variant="outline" className="text-[10px]">
          AI Confidence %
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-black">
                <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wide text-neutral-600">Video</th>
                <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wide text-neutral-600">Brand</th>
                <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wide text-neutral-600">Deal Type</th>
                <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wide text-neutral-600">Date</th>
                <th className="text-right py-3 px-4 text-xs font-bold uppercase tracking-wide text-neutral-600">Views</th>
                <th className="text-right py-3 px-4 text-xs font-bold uppercase tracking-wide text-neutral-600">Confidence</th>
              </tr>
            </thead>
            <tbody>
              {videos.map((video, index) => (
                <tr 
                  key={index} 
                  className="border-b-2 border-neutral-200 hover:bg-neutral-50 transition-colors"
                >
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-md border-2 border-black bg-red-400 flex items-center justify-center">
                        <PlayCircle className="w-4 h-4 text-black" />
                      </div>
                      <span className="font-bold text-sm line-clamp-1 max-w-[200px]">
                        {video.title}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <Badge variant="secondary">{video.brand}</Badge>
                  </td>
                  <td className="py-4 px-4">
                    <span className={`px-2.5 py-1 rounded-md border-2 text-xs font-bold uppercase ${dealTypeColors[video.dealType]}`}>
                      {video.dealType}
                    </span>
                  </td>
                  <td className="py-4 px-4">
                    <div className="flex items-center gap-2 text-sm text-neutral-600 font-medium">
                      <Calendar className="w-3 h-3" />
                      {video.date}
                    </div>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <span className="text-sm font-bold">{formatNumber(video.views)}</span>
                  </td>
                  <td className="py-4 px-4 text-right">
                    <div className="inline-flex items-center gap-2">
                      <div className="w-16 h-3 border-2 border-black rounded-md overflow-hidden bg-white">
                        <div 
                          className="h-full bg-emerald-400"
                          style={{ width: `${video.confidence}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-neutral-600 w-8">{video.confidence}%</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
