"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Check } from "lucide-react"
import { useEffect, useRef, useState } from "react"

const plans = [
  {
    name: "Basic",
    price: "$49",
    period: "/month",
    features: ["24/7 Gym Access", "Cardio Equipment", "Locker Room Access", "Free WiFi"],
    popular: false,
  },
  {
    name: "Premium",
    price: "$89",
    period: "/month",
    features: [
      "Everything in Basic",
      "All Group Classes",
      "Personal Training (2x/month)",
      "Nutrition Consultation",
      "Guest Passes (2x/month)",
    ],
    popular: true,
  },
  {
    name: "Elite",
    price: "$149",
    period: "/month",
    features: [
      "Everything in Premium",
      "Unlimited Personal Training",
      "Priority Class Booking",
      "Massage Therapy (1x/month)",
      "Supplement Discounts",
    ],
    popular: false,
  },
]

export function GymMembership() {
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
    <section id="membership" ref={sectionRef} className="py-24 bg-zinc-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-emerald-500 text-sm font-medium mb-4 tracking-wider uppercase">Membership Plans</div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-balance">Choose your plan</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto text-pretty">
            Flexible membership options designed to fit your lifestyle and budget
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <Card
              key={index}
              className={`bg-zinc-900 border-white/5 p-8 relative transition-all duration-500 ${
                plan.popular ? "ring-2 ring-emerald-500 scale-105" : ""
              } ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-emerald-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Most Popular
                </div>
              )}
              <div className="text-center mb-8">
                <h3 className="text-2xl font-bold mb-4 text-white">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-bold text-emerald-500">{plan.price}</span>
                  <span className="text-gray-400">{plan.period}</span>
                </div>
              </div>
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-emerald-500 flex-shrink-0 mt-0.5" />
                    <span className="text-gray-300 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <Button
                className={`w-full py-6 ${
                  plan.popular
                    ? "bg-emerald-600 hover:bg-emerald-700 text-white"
                    : "bg-zinc-800 hover:bg-zinc-700 text-white"
                }`}
              >
                Get Started
              </Button>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12 text-gray-400 text-sm">
          <p>All plans include a 7-day free trial. No credit card required.</p>
        </div>
      </div>
    </section>
  )
}
