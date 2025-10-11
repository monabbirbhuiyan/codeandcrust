"use client"

import { useEffect, useRef, useState } from "react"

const galleryImages = [
  { url: "/restaurant-dish-pasta.jpg", alt: "Signature pasta dish" },
  { url: "/restaurant-dish-steak.jpg", alt: "Grilled steak" },
  { url: "/restaurant-wine-selection.jpg", alt: "Wine selection" },
  { url: "/restaurant-dessert.jpg", alt: "Artisan dessert" },
  { url: "/restaurant-ambiance.jpg", alt: "Restaurant ambiance" },
  { url: "/restaurant-chef.jpg", alt: "Chef preparing dish" },
]

export function RestaurantGallery() {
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
    <section id="gallery" ref={sectionRef} className="py-24 bg-zinc-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-amber-400 text-sm font-medium mb-4 tracking-wider uppercase">Gallery</div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mb-6 text-balance">
            A feast for the eyes
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`relative aspect-square overflow-hidden rounded-lg group cursor-pointer transition-all duration-700 ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <img
                src={image.url || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
