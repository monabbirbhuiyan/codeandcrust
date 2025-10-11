"use client"

import { Card } from "@/components/ui/card"
import { Scissors, Sparkles, Palette, Droplet } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const services = [
  {
    icon: Scissors,
    title: "Haircuts & Styling",
    description: "Precision cuts and expert styling tailored to your unique features",
    price: "From $65",
    items: ["Women's Cut", "Men's Cut", "Blow Dry", "Special Occasion Styling"],
  },
  {
    icon: Palette,
    title: "Color Services",
    description: "Transform your look with our premium coloring techniques",
    price: "From $120",
    items: ["Full Color", "Highlights", "Balayage", "Color Correction"],
  },
  {
    icon: Sparkles,
    title: "Treatments",
    description: "Restore and rejuvenate your hair with luxury treatments",
    price: "From $85",
    items: ["Keratin Treatment", "Deep Conditioning", "Scalp Treatment", "Olaplex"],
  },
  {
    icon: Droplet,
    title: "Extensions",
    description: "Add length and volume with natural-looking extensions",
    price: "From $350",
    items: ["Tape-In", "Clip-In", "Fusion", "Consultation"],
  },
]

export function SalonServices() {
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
    <section id="services" ref={sectionRef} className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-rose-600 text-sm font-medium mb-4 tracking-wider uppercase">Our Services</div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-balance">Elevate your look</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto text-pretty">
            From cuts to color, we offer a full range of premium hair services
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className={`p-6 hover:shadow-xl transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-rose-100 text-rose-600 mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                <p className="text-gray-600 text-sm mb-4">{service.description}</p>
                <div className="text-rose-600 font-bold mb-4">{service.price}</div>
                <ul className="space-y-2">
                  {service.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-sm text-gray-600 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-rose-600" />
                      {item}
                    </li>
                  ))}
                </ul>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
