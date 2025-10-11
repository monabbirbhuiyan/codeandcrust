"use client"

import { Button } from "@/components/ui/button"
import { Scissors } from "lucide-react"
import { useEffect, useState } from "react"

export function SalonHero() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img src="/modern-luxury-salon-interior.jpg" alt="Salon interior" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-transparent" />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div
          className={`max-w-2xl transition-all duration-1000 ${mounted ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-rose-600/20 backdrop-blur-sm rounded-full text-white text-sm mb-6">
            <Scissors className="w-4 h-4" />
            <span>Premium Hair & Beauty</span>
          </div>
          <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold mb-6 text-white text-balance">
            Define your style
          </h1>
          <p className="text-xl sm:text-2xl text-gray-200 mb-8 leading-relaxed text-pretty">
            Experience luxury hair care and styling from award-winning professionals in a modern, relaxing atmosphere
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="bg-rose-600 hover:bg-rose-700 text-white px-8 py-6 text-lg">
              Book Your Appointment
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-white text-white hover:bg-white hover:text-gray-900 px-8 py-6 text-lg bg-transparent"
            >
              View Services
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
