"use client"

import { Card } from "@/components/ui/card"
import { useEffect, useRef, useState } from "react"

const trainers = [
  {
    name: "Mike Johnson",
    specialty: "HIIT & Strength",
    certifications: "NASM-CPT, CrossFit L2",
    image: "/trainer-1.jpg",
  },
  {
    name: "Sarah Chen",
    specialty: "Yoga & Wellness",
    certifications: "RYT-500, Wellness Coach",
    image: "/trainer-2.jpg",
  },
  {
    name: "David Martinez",
    specialty: "Strength Training",
    certifications: "CSCS, Sports Nutrition",
    image: "/trainer-3.jpg",
  },
  {
    name: "Emma Wilson",
    specialty: "Cardio & Cycling",
    certifications: "ACE-CPT, Spin Instructor",
    image: "/trainer-4.jpg",
  },
]

export function GymTrainers() {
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
    <section id="trainers" ref={sectionRef} className="py-24 bg-zinc-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-emerald-500 text-sm font-medium mb-4 tracking-wider uppercase">Our Team</div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-balance">Meet your trainers</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto text-pretty">
            Certified professionals committed to helping you achieve your fitness goals
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {trainers.map((trainer, index) => (
            <Card
              key={index}
              className={`bg-zinc-800 border-white/5 overflow-hidden group hover:shadow-xl transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative aspect-[3/4] overflow-hidden">
                <img
                  src={trainer.image || "/placeholder.svg"}
                  alt={trainer.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-1 text-white">{trainer.name}</h3>
                <div className="text-emerald-500 text-sm font-medium mb-3">{trainer.specialty}</div>
                <p className="text-gray-400 text-xs">{trainer.certifications}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
