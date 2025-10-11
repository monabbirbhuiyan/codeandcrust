"use client"

import { useEffect, useRef, useState } from "react"
import { Award, Clock, Users } from "lucide-react"

export function RestaurantAbout() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section id="about" ref={sectionRef} className="py-24 bg-zinc-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div
            className={`transition-all duration-700 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-10"}`}
          >
            <div className="text-amber-400 text-sm font-medium mb-4 tracking-wider uppercase">Our Story</div>
            <h2 className="text-4xl sm:text-5xl font-serif font-bold mb-6 text-balance">
              Where passion meets perfection
            </h2>
            <p className="text-gray-400 text-lg mb-6 leading-relaxed">
              Founded in 2020, Bella Vista brings authentic Italian cuisine to the heart of the city. Our chef-driven
              menu features seasonal ingredients sourced from local farms and imported Italian specialties.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Every dish tells a story of tradition, innovation, and the love we pour into creating memorable dining
              experiences for our guests.
            </p>
          </div>

          <div
            className={`grid grid-cols-1 sm:grid-cols-2 gap-6 transition-all duration-700 ${isVisible ? "opacity-100 translate-x-0" : "opacity-0 translate-x-10"}`}
          >
            <div className="bg-zinc-900 p-8 rounded-lg border border-white/5">
              <Award className="w-10 h-10 text-amber-400 mb-4" />
              <h3 className="text-2xl font-bold mb-2">Award Winning</h3>
              <p className="text-gray-400">Recognized for culinary excellence</p>
            </div>
            <div className="bg-zinc-900 p-8 rounded-lg border border-white/5">
              <Clock className="w-10 h-10 text-amber-400 mb-4" />
              <h3 className="text-2xl font-bold mb-2">Fresh Daily</h3>
              <p className="text-gray-400">Ingredients sourced every morning</p>
            </div>
            <div className="bg-zinc-900 p-8 rounded-lg border border-white/5 sm:col-span-2">
              <Users className="w-10 h-10 text-amber-400 mb-4" />
              <h3 className="text-2xl font-bold mb-2">Private Events</h3>
              <p className="text-gray-400">Host your special occasions with us</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
