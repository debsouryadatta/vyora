"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"

interface Brand {
  name: string
  count: number
  logoUrl?: string | null
}

interface NicheBrandsProps {
  brands: Brand[]
}

export function NicheBrands({ brands }: NicheBrandsProps) {
  const maxCount = brands.length > 0 ? Math.max(...brands.map((b) => b.count)) : 1

  if (brands.length === 0) {
    return (
      <Card className="col-span-full lg:col-span-1">
        <CardHeader className="pb-2">
          <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Top Sponsors</span>
          <CardTitle className="text-lg mt-1 normal-case">Brand Partners</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8">
            <p className="text-neutral-500 font-medium">No sponsors found yet</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="col-span-full lg:col-span-1">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-xs font-bold text-neutral-500 uppercase tracking-wider">Top Sponsors</span>
            <CardTitle className="text-lg mt-1 normal-case">Brand Partners</CardTitle>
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
                  <div className="w-8 h-8 rounded-md border-2 border-black bg-white flex items-center justify-center overflow-hidden shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]">
                    {brand.logoUrl ? (
                      <img src={brand.logoUrl} alt={brand.name} className="w-full h-full object-cover" />
                    ) : (
                      <span className="text-xs font-black">{brand.name.charAt(0)}</span>
                    )}
                  </div>
                  <p className="font-bold text-sm">{brand.name}</p>
                </div>
                <Badge variant="outline" className="text-xs">
                  {brand.count} deals
                </Badge>
              </div>
              <Progress value={(brand.count / maxCount) * 100} />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
