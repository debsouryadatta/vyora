"use client"

import { Button } from "@/components/ui/button"
import { Github, Menu, X } from "lucide-react"
import { useState } from "react"

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 w-full border-b-2 border-black bg-white">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-md bg-black border-2 border-black shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] flex items-center justify-center">
              <span className="text-white font-black text-lg tracking-tighter">V</span>
            </div>
            <span className="text-xl font-black tracking-tight uppercase">Vyora</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-sm font-bold uppercase tracking-wide text-neutral-600 hover:text-black transition-colors">
              Features
            </a>
            <a href="#" className="text-sm font-bold uppercase tracking-wide text-neutral-600 hover:text-black transition-colors">
              Pricing
            </a>
            <a href="#" className="text-sm font-bold uppercase tracking-wide text-neutral-600 hover:text-black transition-colors">
              API
            </a>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            <Button variant="ghost" size="icon" className="h-10 w-10">
              <Github className="w-5 h-5" />
            </Button>
            <Button variant="outline" size="sm">
              Sign In
            </Button>
            <Button size="sm">
              Get Started
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 border-2 border-black rounded-md shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:bg-neutral-100 active:translate-x-[1px] active:translate-y-[1px] active:shadow-none transition-all"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t-2 border-black py-4 space-y-4">
            <nav className="flex flex-col gap-3">
              <a href="#" className="text-sm font-bold uppercase tracking-wide text-neutral-600 hover:text-black transition-colors py-2">
                Features
              </a>
              <a href="#" className="text-sm font-bold uppercase tracking-wide text-neutral-600 hover:text-black transition-colors py-2">
                Pricing
              </a>
              <a href="#" className="text-sm font-bold uppercase tracking-wide text-neutral-600 hover:text-black transition-colors py-2">
                API
              </a>
            </nav>
            <div className="flex flex-col gap-2 pt-2">
              <Button variant="outline" className="w-full">
                Sign In
              </Button>
              <Button className="w-full">
                Get Started
              </Button>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
