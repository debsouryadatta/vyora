"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowUpRight, FileDown } from "lucide-react"
import { Button } from "@/components/ui/button"

interface RateData {
  dedicatedLow: number
  dedicatedHigh: number
  integrationLow: number
  integrationHigh: number
  mentionLow: number
  mentionHigh: number
  confidence: "low" | "medium" | "high"
}

interface RateEstimationProps {
  rates: RateData
}

function formatCurrency(num: number): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(num)
}

export function RateEstimation({ rates }: RateEstimationProps) {
  const rateItems = [
    {
      type: "Dedicated Video",
      description: "Full video sponsored by one brand",
      low: rates.dedicatedLow,
      high: rates.dedicatedHigh,
    },
    {
      type: "Integration (60s)",
      description: "60-second sponsored segment",
      low: rates.integrationLow,
      high: rates.integrationHigh,
    },
    {
      type: "Mention (30s)",
      description: "Quick 30-second brand mention",
      low: rates.mentionLow,
      high: rates.mentionHigh,
    },
  ]

  const confidenceColors = {
    low: "warning",
    medium: "secondary",
    high: "success",
  } as const

  return (
    <Card className="col-span-full lg:col-span-1 border-l-4 border-l-emerald-400">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Est. Rates</span>
              <Badge variant={confidenceColors[rates.confidence]} className="text-[10px]">
                {rates.confidence}
              </Badge>
            </div>
            <CardTitle className="text-xl normal-case">Your Sponsorship Value</CardTitle>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {rateItems.map((item) => (
          <div
            key={item.type}
            className="flex items-center justify-between p-3 rounded-md border-2 border-black bg-neutral-50 hover:bg-neutral-100 transition-colors"
          >
            <div>
              <p className="font-bold text-sm">{item.type}</p>
              <p className="text-xs text-neutral-500 font-medium">{item.description}</p>
            </div>
            <div className="text-right">
              <p className="font-black text-lg">
                {formatCurrency(item.low)} - {formatCurrency(item.high)}
              </p>
            </div>
          </div>
        ))}

        <Button variant="outline" className="w-full mt-4 gap-2">
          <FileDown className="w-4 h-4" />
          Export Rate Card
        </Button>
      </CardContent>
    </Card>
  )
}
