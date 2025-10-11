"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Clock, Users } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const classes = [
  {
    name: "HIIT Training",
    instructor: "Mike Johnson",
    duration: "45 min",
    capacity: "20",
    level: "All Levels",
    image: "/gym-hiit-class.jpg",
    schedule: "Mon, Wed, Fri - 6:00 AM",
  },
  {
    name: "Yoga Flow",
    instructor: "Sarah Chen",
    duration: "60 min",
    capacity: "15",
    level: "Beginner",
    image: "/gym-yoga-class.jpg",
    schedule: "Tue, Thu - 7:00 AM",
  },
  {
    name: "Strength & Conditioning",
    instructor: "David Martinez",
    duration: "50 min",
    capacity: "18",
    level: "Intermediate",
    image: "/gym-strength-class.jpg",
    schedule: "Mon, Wed, Fri - 5:30 PM",
  },
  {
    name: "Spin Cycle",
    instructor: "Emma Wilson",
    duration: "45 min",
    capacity: "25",
    level: "All Levels",
    image: "/gym-spin-class.jpg",
    schedule: "Tue, Thu, Sat - 6:30 AM",
  },
]

export function GymClasses() {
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
    <section id="classes" ref={sectionRef} className="py-24 bg-zinc-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-emerald-500 text-sm font-medium mb-4 tracking-wider uppercase">Our Classes</div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-balance">Find your perfect workout</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto text-pretty">
            From high-intensity training to mindful yoga, we offer classes for every fitness level
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {classes.map((classItem, index) => (
            <Card
              key={index}
              className={`bg-zinc-900 border-white/5 overflow-hidden group hover:shadow-2xl transition-all duration-500 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <img
                  src={classItem.image || "/placeholder.svg"}
                  alt={classItem.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute top-4 right-4">
                  <Badge className="bg-emerald-600 text-white">{classItem.level}</Badge>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-white">{classItem.name}</h3>
                <p className="text-emerald-500 text-sm mb-4">{classItem.instructor}</p>
                <div className="space-y-2 text-sm text-gray-400 mb-4">
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{classItem.duration}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    <span>Max {classItem.capacity} people</span>
                  </div>
                </div>
                <div className="text-xs text-gray-500 border-t border-white/5 pt-4">{classItem.schedule}</div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
