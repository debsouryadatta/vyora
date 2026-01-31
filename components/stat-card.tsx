"use client"

import { Card, CardContent } from "@/components/ui/card"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

interface StatCardProps {
  title: string
  value: string
  subtitle?: string
  trend?: {
    value: number
    label: string
  }
  accentColor?: "emerald" | "indigo" | "amber" | "violet"
}

export function StatCard({ title, value, subtitle, trend, accentColor = "emerald" }: StatCardProps) {
  const getTrendIcon = () => {
    if (!trend) return null
    if (trend.value > 0) return <TrendingUp className="w-3 h-3" />
    if (trend.value < 0) return <TrendingDown className="w-3 h-3" />
    return <Minus className="w-3 h-3" />
  }

  const getTrendColor = () => {
    if (!trend) return ""
    if (trend.value > 0) return "text-emerald-600"
    if (trend.value < 0) return "text-red-500"
    return "text-neutral-500"
  }

  const accentColors = {
    emerald: "bg-emerald-400",
    indigo: "bg-indigo-400",
    amber: "bg-amber-400",
    violet: "bg-violet-400",
  }

  return (
    <Card className="overflow-hidden hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer">
      <CardContent className="pt-5 pb-5">
        <div className="flex items-start justify-between">
          <div className="space-y-1.5">
            <p className="text-xs font-bold text-neutral-500 uppercase tracking-wider">{title}</p>
            <p className="text-3xl font-black tracking-tight">{value}</p>
            {subtitle && (
              <p className="text-xs text-neutral-500 font-medium">{subtitle}</p>
            )}
            {trend && (
              <div className={`flex items-center gap-1 text-xs font-bold ${getTrendColor()}`}>
                {getTrendIcon()}
                <span>{trend.value > 0 ? "+" : ""}{trend.value}%</span>
                <span className="text-neutral-400 font-medium">{trend.label}</span>
              </div>
            )}
          </div>
          <div className={`w-3 h-16 rounded-sm border-2 border-black ${accentColors[accentColor]}`} />
        </div>
      </CardContent>
    </Card>
  )
}
