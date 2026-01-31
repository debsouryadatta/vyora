"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight } from "lucide-react"

interface Creator {
  name: string
  handle: string
  subscribers: number
  estimatedRate: number
  sponsorsPerMonth: number
  avatarUrl?: string
}

interface SimilarCreatorsProps {
  creators: Creator[]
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

function formatCurrency(num: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num)
}

export function SimilarCreators({ creators }: SimilarCreatorsProps) {
  return (
    <Card className="col-span-full lg:col-span-2">
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Benchmarks</span>
          <CardTitle className="text-lg mt-1 normal-case">Similar Creators</CardTitle>
        </div>
        <span className="text-xs text-neutral-500 font-bold uppercase tracking-wide">Sorted by relevance</span>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {creators.map((creator) => (
            <div
              key={creator.handle}
              className="flex items-center justify-between p-4 rounded-md border-2 border-black bg-white hover:bg-neutral-50 transition-all cursor-pointer group shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-md border-2 border-black bg-indigo-400 flex items-center justify-center text-sm font-black text-black">
                  {creator.name.substring(0, 2).toUpperCase()}
                </div>
                <div>
                  <p className="font-bold">{creator.name}</p>
                  <p className="text-sm text-neutral-500 font-medium">@{creator.handle} · {formatNumber(creator.subscribers)} subs</p>
                </div>
              </div>

              <div className="flex items-center gap-6">
                <div className="text-right">
                  <p className="font-black text-emerald-600">
                    ~{formatCurrency(creator.estimatedRate)}
                  </p>
                  <p className="text-xs text-neutral-500 font-medium">per video</p>
                </div>
                <div className="text-right hidden md:block">
                  <Badge variant="secondary">
                    {creator.sponsorsPerMonth} sponsors/mo
                  </Badge>
                </div>
                <ArrowUpRight className="w-4 h-4 text-neutral-400 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
