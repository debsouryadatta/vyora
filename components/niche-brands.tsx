"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { ExternalLink } from "lucide-react"

interface Brand {
  name: string
  count: number
  category: string
  logoUrl?: string
}

interface NicheBrandsProps {
  brands: Brand[]
  niche: string
}

export function NicheBrands({ brands, niche }: NicheBrandsProps) {
  const maxCount = Math.max(...brands.map((b) => b.count))

  return (
    <Card className="col-span-full lg:col-span-1">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Active Sponsors</span>
            <CardTitle className="text-lg mt-1 normal-case">Brands in {niche}</CardTitle>
          </div>
          <div className="w-9 h-9 rounded-md border-2 border-black bg-amber-400 flex items-center justify-center text-sm font-black text-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
            {brands.length}
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {brands.map((brand, index) => (
            <div key={brand.name} className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-black text-neutral-400 w-5">
                    {index + 1}.
                  </span>
                  <div className="w-8 h-8 rounded-md border-2 border-black bg-white flex items-center justify-center text-xs font-black shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    {brand.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-sm">{brand.name}</p>
                    <p className="text-xs text-neutral-500 font-medium">{brand.category}</p>
                  </div>
                </div>
                <Badge variant="outline" className="text-xs">
                  {brand.count} creators
                </Badge>
              </div>
              <Progress value={(brand.count / maxCount) * 100} />
            </div>
          ))}
        </div>

        <button className="w-full mt-6 text-sm text-neutral-600 hover:text-black font-bold uppercase tracking-wide transition-colors flex items-center justify-center gap-1 py-2 border-2 border-black rounded-md hover:bg-neutral-100">
          View all brands
          <ExternalLink className="w-3 h-3" />
        </button>
      </CardContent>
    </Card>
  )
}
