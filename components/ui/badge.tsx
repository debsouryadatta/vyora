import * as React from "react"
import { cn } from "@/lib/utils"

function Badge({
  className,
  variant = "default",
  ...props
}: React.ComponentProps<"span"> & {
  variant?: "default" | "secondary" | "outline" | "success" | "warning" | "destructive"
}) {
  return (
    <span
      data-slot="badge"
      className={cn(
        "inline-flex items-center rounded-md border-2 border-black px-2.5 py-0.5 text-xs font-bold uppercase tracking-wide shadow-[2px_2px_0px_0px_rgba(0,0,0,1)]",
        {
          "bg-black text-white": variant === "default",
          "bg-neutral-100 text-black": variant === "secondary",
          "border-2 border-black bg-white text-black": variant === "outline",
          "bg-emerald-400 text-black": variant === "success",
          "bg-amber-400 text-black": variant === "warning",
          "bg-red-400 text-white": variant === "destructive",
        },
        className
      )}
      {...props}
    />
  )
}

export { Badge }
