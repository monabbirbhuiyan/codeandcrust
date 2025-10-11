"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Menu, X, Dumbbell } from "lucide-react"
import { useState, useEffect } from "react"
import Link from "next/link"

export function GymNav() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const handleSmoothScroll = (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => {
    e.preventDefault()
    const element = document.querySelector(targetId)
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
    }
    setMobileMenuOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-zinc-950/95 backdrop-blur-lg border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2">
            <Dumbbell className="w-7 h-7 text-emerald-500" />
            <span className="text-2xl font-bold">Peak Performance</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="#classes"
              onClick={(e) => handleSmoothScroll(e, "#classes")}
              className="text-sm font-medium hover:text-emerald-500 transition-colors"
            >
              Classes
            </a>
            <a
              href="#trainers"
              onClick={(e) => handleSmoothScroll(e, "#trainers")}
              className="text-sm font-medium hover:text-emerald-500 transition-colors"
            >
              Trainers
            </a>
            <a
              href="#membership"
              onClick={(e) => handleSmoothScroll(e, "#membership")}
              className="text-sm font-medium hover:text-emerald-500 transition-colors"
            >
              Membership
            </a>
            <a
              href="#contact"
              onClick={(e) => handleSmoothScroll(e, "#contact")}
              className="text-sm font-medium hover:text-emerald-500 transition-colors"
            >
              Contact
            </a>
          </div>

          <div className="hidden md:block">
            <Button className="bg-emerald-600 hover:bg-emerald-700 text-white">Start Free Trial</Button>
          </div>

          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <div className="flex flex-col gap-4">
              <a
                href="#classes"
                onClick={(e) => handleSmoothScroll(e, "#classes")}
                className="text-sm font-medium hover:text-emerald-500 transition-colors"
              >
                Classes
              </a>
              <a
                href="#trainers"
                onClick={(e) => handleSmoothScroll(e, "#trainers")}
                className="text-sm font-medium hover:text-emerald-500 transition-colors"
              >
                Trainers
              </a>
              <a
                href="#membership"
                onClick={(e) => handleSmoothScroll(e, "#membership")}
                className="text-sm font-medium hover:text-emerald-500 transition-colors"
              >
                Membership
              </a>
              <a
                href="#contact"
                onClick={(e) => handleSmoothScroll(e, "#contact")}
                className="text-sm font-medium hover:text-emerald-500 transition-colors"
              >
                Contact
              </a>
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white w-full">Start Free Trial</Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
