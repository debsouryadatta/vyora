import * as React from "react"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-12 w-full rounded-md border-2 border-black bg-white px-4 py-2 text-base font-medium shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all duration-150 placeholder:text-neutral-400 focus:outline-none focus:border-dashed focus:translate-x-[2px] focus:translate-y-[2px] focus:shadow-[1px_1px_0px_0px_rgba(0,0,0,1)] disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  )
}

export { Input }
