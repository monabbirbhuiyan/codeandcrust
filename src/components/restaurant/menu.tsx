"use client"

import { Card } from "@/components/ui/card"
import { useEffect, useRef, useState } from "react"

const menuCategories = [
  {
    name: "Antipasti",
    items: [
      { name: "Bruschetta al Pomodoro", description: "Grilled bread with fresh tomatoes and basil", price: "$12" },
      { name: "Burrata e Prosciutto", description: "Creamy burrata with aged prosciutto", price: "$18" },
      { name: "Calamari Fritti", description: "Crispy fried calamari with lemon aioli", price: "$16" },
    ],
  },
  {
    name: "Primi Piatti",
    items: [
      { name: "Spaghetti Carbonara", description: "Classic Roman pasta with guanciale and pecorino", price: "$24" },
      { name: "Risotto ai Funghi", description: "Creamy mushroom risotto with truffle oil", price: "$26" },
      { name: "Pappardelle al Ragù", description: "Wide ribbon pasta with slow-cooked meat sauce", price: "$28" },
    ],
  },
  {
    name: "Secondi",
    items: [
      { name: "Branzino al Forno", description: "Oven-roasted sea bass with herbs", price: "$38" },
      { name: "Osso Buco", description: "Braised veal shank with saffron risotto", price: "$42" },
      { name: "Bistecca Fiorentina", description: "Grilled T-bone steak, serves 2", price: "$68" },
    ],
  },
]

export function RestaurantMenu() {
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
    <section id="menu" ref={sectionRef} className="py-24 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`text-center mb-16 transition-all duration-700 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-amber-400 text-sm font-medium mb-4 tracking-wider uppercase">Our Menu</div>
          <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mb-6 text-balance">
            Culinary excellence
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto text-pretty">
            Discover our carefully curated selection of authentic Italian dishes
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {menuCategories.map((category, categoryIndex) => (
            <Card
              key={categoryIndex}
              className={`bg-zinc-900 border-white/5 p-8 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${categoryIndex * 150}ms` }}
            >
              <h3 className="text-2xl font-serif font-bold mb-6 text-amber-400 border-b border-white/10 pb-4">
                {category.name}
              </h3>
              <div className="space-y-6">
                {category.items.map((item, itemIndex) => (
                  <div key={itemIndex}>
                    <div className="flex justify-between items-start mb-2">
                      <h4 className="text-lg font-semibold text-white">{item.name}</h4>
                      <span className="text-amber-400 font-medium">{item.price}</span>
                    </div>
                    <p className="text-gray-400 text-sm">{item.description}</p>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
