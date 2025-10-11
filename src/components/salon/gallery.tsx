"use client"

import { useEffect, useRef, useState } from "react"

const galleryImages = [
  { url: "/salon-haircut-1.jpg", alt: "Modern haircut" },
  { url: "/salon-color-1.jpg", alt: "Hair coloring" },
  { url: "/salon-styling-1.jpg", alt: "Hair styling" },
  { url: "/salon-haircut-2.jpg", alt: "Precision cut" },
  { url: "/salon-color-2.jpg", alt: "Balayage color" },
  { url: "/salon-styling-2.jpg", alt: "Updo styling" },
]

export function SalonGallery() {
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
    <section id="gallery" ref={sectionRef} className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-rose-600 text-sm font-medium mb-4 tracking-wider uppercase">Portfolio</div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-balance">Our work speaks for itself</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto text-pretty">
            Browse our latest transformations and get inspired for your next look
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className={`relative aspect-[3/4] overflow-hidden rounded-lg group cursor-pointer transition-all duration-700 ${
                isVisible ? "opacity-100 scale-100" : "opacity-0 scale-95"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <img
                src={image.url || "/placeholder.svg"}
                alt={image.alt}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
