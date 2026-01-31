"use client"

import { Search, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { useState } from "react"

interface ChannelSearchProps {
  onSearch: (channelUrl: string) => void
  isLoading?: boolean
}

export function ChannelSearch({ onSearch, isLoading }: ChannelSearchProps) {
  const [url, setUrl] = useState("")

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (url.trim()) {
      onSearch(url.trim())
    }
  }

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-md border-2 border-black bg-emerald-400 text-black text-xs font-bold uppercase tracking-wider mb-6 shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
          <span className="w-2 h-2 rounded-full bg-black animate-pulse" />
          Live Market Data
        </div>
        <h1 className="text-4xl sm:text-5xl font-black tracking-tight text-black mb-4 uppercase">
          Know Your Worth
        </h1>
        <p className="text-lg text-neutral-600 max-w-md mx-auto leading-relaxed font-medium">
          Discover what brands pay creators like you. Powered by real sponsorship data.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="relative">
        <div className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-500" />
            <Input
              type="text"
              placeholder="youtube.com/@yourchannel or channel name"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="pl-12 h-14 text-base"
              disabled={isLoading}
            />
          </div>
          <Button
            type="submit"
            size="lg"
            className="h-14 px-6 gap-2"
            disabled={isLoading || !url.trim()}
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Analyzing
              </>
            ) : (
              <>
                Analyze
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </Button>
        </div>
      </form>

      <p className="text-center text-sm text-neutral-500 mt-4 font-medium">
        Works with any public YouTube channel • Analysis takes ~30 seconds
      </p>
    </div>
  )
}
