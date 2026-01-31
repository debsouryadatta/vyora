"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowUpRight, Youtube } from "lucide-react"

interface Creator {
  name: string
  handle: string
  subscribers: number
  thumbnailUrl?: string | null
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

export function SimilarCreators({ creators }: SimilarCreatorsProps) {
  if (creators.length === 0) {
    return (
      <Card className="col-span-full lg:col-span-2">
        <CardHeader>
          <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Benchmarks</span>
          <CardTitle className="text-lg mt-1 normal-case">Similar Creators</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-neutral-500 font-medium">No similar creators found</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="col-span-full lg:col-span-2">
      <CardHeader className="flex-row items-center justify-between">
        <div>
          <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Benchmarks</span>
          <CardTitle className="text-lg mt-1 normal-case">Similar Creators</CardTitle>
        </div>
        <span className="text-xs text-neutral-500 font-bold uppercase tracking-wide">By subscribers</span>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {creators.map((creator) => (
            <div
              key={creator.handle}
              className="flex items-center justify-between p-4 rounded-md border-2 border-black bg-white hover:bg-neutral-50 transition-all cursor-pointer group shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)]"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-md border-2 border-black bg-indigo-400 flex items-center justify-center overflow-hidden">
                  {creator.thumbnailUrl ? (
                    <img src={creator.thumbnailUrl} alt={creator.name} className="w-full h-full object-cover" />
                  ) : (
                    <Youtube className="w-5 h-5 text-black" />
                  )}
                </div>
                <div>
                  <p className="font-bold">{creator.name}</p>
                  <p className="text-sm text-neutral-500 font-medium">{creator.handle}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="font-black">{formatNumber(creator.subscribers)}</p>
                  <p className="text-xs text-neutral-500 font-medium">subscribers</p>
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
