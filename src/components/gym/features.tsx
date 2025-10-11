"use client"

import { Card } from "@/components/ui/card"
import { Dumbbell, Users, Clock, Trophy } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const features = [
  {
    icon: Dumbbell,
    title: "Premium Equipment",
    description: "Latest cardio and strength training machines from top brands",
  },
  {
    icon: Users,
    title: "Expert Trainers",
    description: "Certified professionals dedicated to your fitness goals",
  },
  {
    icon: Clock,
    title: "24/7 Access",
    description: "Work out on your schedule with round-the-clock facility access",
  },
  {
    icon: Trophy,
    title: "Results Driven",
    description: "Proven programs designed to help you achieve your goals",
  },
]

export function GymFeatures() {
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
    <section ref={sectionRef} className="py-24 bg-zinc-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-emerald-500 text-sm font-medium mb-4 tracking-wider uppercase">Why Choose Us</div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-balance">
            Everything you need to succeed
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon
            return (
              <Card
                key={index}
                className={`bg-zinc-800 border-white/5 p-8 text-center hover:bg-zinc-750 transition-all duration-500 ${
                  isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-600/20 text-emerald-500 mb-6">
                  <Icon className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{feature.title}</h3>
                <p className="text-gray-400">{feature.description}</p>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
