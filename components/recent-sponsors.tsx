"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ExternalLink, Calendar, DollarSign } from "lucide-react"

interface Sponsorship {
  videoUrl?: string | null
  brand: string
  dealDate?: string | null
  estimatedAmount?: number | null
}

interface RecentSponsorsProps {
  sponsorships: Sponsorship[]
}

function formatCurrency(num: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num)
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr)
  return date.toLocaleDateString("en-US", { 
    month: "short", 
    day: "numeric", 
    year: "numeric" 
  })
}

export function RecentSponsors({ sponsorships }: RecentSponsorsProps) {
  if (sponsorships.length === 0) {
    return (
      <Card className="col-span-full">
        <CardHeader>
          <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Sponsorship History</span>
          <CardTitle className="text-lg mt-1 normal-case">Recent Brand Deals</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-neutral-500 font-medium">No sponsorships detected yet</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="col-span-full">
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Sponsorship History</span>
          <CardTitle className="text-lg mt-1 normal-case">Recent Brand Deals</CardTitle>
        </div>
        <Badge variant="outline" className="text-[10px]">
          {sponsorships.length} Deals
        </Badge>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b-2 border-black">
                <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wide text-neutral-600">Brand</th>
                <th className="text-left py-3 px-4 text-xs font-bold uppercase tracking-wide text-neutral-600">Date</th>
                <th className="text-right py-3 px-4 text-xs font-bold uppercase tracking-wide text-neutral-600">Amount</th>
                <th className="text-right py-3 px-4 text-xs font-bold uppercase tracking-wide text-neutral-600">Video</th>
              </tr>
            </thead>
            <tbody>
              {sponsorships.map((sponsorship, index) => (
                <tr 
                  key={index} 
                  className="border-b-2 border-neutral-200 hover:bg-neutral-50 transition-colors"
                >
                  <td className="py-4 px-4">
                    <Badge variant="secondary" className="text-sm">
                      {sponsorship.brand}
                    </Badge>
                  </td>
                  <td className="py-4 px-4">
                    {sponsorship.dealDate ? (
                      <div className="flex items-center gap-2 text-sm text-neutral-600 font-medium">
                        <Calendar className="w-3 h-3" />
                        {formatDate(sponsorship.dealDate)}
                      </div>
                    ) : (
                      <span className="text-sm text-neutral-400">—</span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-right">
                    {sponsorship.estimatedAmount ? (
                      <div className="inline-flex items-center gap-1">
                        <DollarSign className="w-3 h-3 text-emerald-600" />
                        <span className="text-sm font-black text-emerald-600">
                          {formatCurrency(sponsorship.estimatedAmount)}
                        </span>
                      </div>
                    ) : (
                      <span className="text-sm text-neutral-400">—</span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-right">
                    {sponsorship.videoUrl ? (
                      <a 
                        href={sponsorship.videoUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-sm font-bold text-black hover:text-neutral-600 transition-colors"
                      >
                        View
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ) : (
                      <span className="text-sm text-neutral-400">—</span>
                    )}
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
