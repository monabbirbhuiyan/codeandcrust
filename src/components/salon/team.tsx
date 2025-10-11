"use client"

import { Card } from "@/components/ui/card"
import { useEffect, useRef, useState } from "react"

const team = [
  {
    name: "Sarah Mitchell",
    role: "Master Stylist",
    specialty: "Color Specialist",
    image: "/stylist-1.jpg",
  },
  {
    name: "Marcus Chen",
    role: "Senior Stylist",
    specialty: "Precision Cuts",
    image: "/stylist-2.jpg",
  },
  {
    name: "Elena Rodriguez",
    role: "Color Expert",
    specialty: "Balayage & Highlights",
    image: "/stylist-3.jpg",
  },
  {
    name: "James Wilson",
    role: "Style Director",
    specialty: "Creative Styling",
    image: "/stylist-4.jpg",
  },
]

export function SalonTeam() {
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
    <section id="team" ref={sectionRef} className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-rose-600 text-sm font-medium mb-4 tracking-wider uppercase">Our Team</div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-balance">Meet the experts</h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto text-pretty">
            Our talented stylists bring years of experience and passion to every appointment
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((member, index) => (
            <Card
              key={index}
              className={`overflow-hidden group hover:shadow-xl transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={member.image || "/placeholder.svg"}
                  alt={member.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6 text-center">
                <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                <div className="text-rose-600 text-sm font-medium mb-2">{member.role}</div>
                <p className="text-gray-600 text-sm">{member.specialty}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
