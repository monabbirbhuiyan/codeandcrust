"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState, useEffect } from "react"
import Link from "next/link"

export function SalonNav() {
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
        scrolled ? "bg-white/95 backdrop-blur-lg shadow-sm" : "bg-transparent text-white"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className={`text-2xl font-bold tracking-tight ${scrolled ? "text-gray-900" : "text-white"}`}>
            Urban Edge
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="#services"
              onClick={(e) => handleSmoothScroll(e, "#services")}
              className={`text-sm font-medium transition-colors ${scrolled ? "text-gray-700 hover:text-rose-600" : "text-white/90 hover:text-white"}`}
            >
              Services
            </a>
            <a
              href="#gallery"
              onClick={(e) => handleSmoothScroll(e, "#gallery")}
              className={`text-sm font-medium transition-colors ${scrolled ? "text-gray-700 hover:text-rose-600" : "text-white/90 hover:text-white"}`}
            >
              Gallery
            </a>
            <a
              href="#team"
              onClick={(e) => handleSmoothScroll(e, "#team")}
              className={`text-sm font-medium transition-colors ${scrolled ? "text-gray-700 hover:text-rose-600" : "text-white/90 hover:text-white"}`}
            >
              Team
            </a>
            <a
              href="#booking"
              onClick={(e) => handleSmoothScroll(e, "#booking")}
              className={`text-sm font-medium transition-colors ${scrolled ? "text-gray-700 hover:text-rose-600" : "text-white/90 hover:text-white"}`}
            >
              Book Now
            </a>
          </div>

          <div className="hidden md:block">
            <Button className="bg-rose-600 hover:bg-rose-700 text-white">Book Appointment</Button>
          </div>

          <button
            className={scrolled ? "md:hidden text-gray-900" : "md:hidden text-white"}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <div className="flex flex-col gap-4">
              <a
                href="#services"
                onClick={(e) => handleSmoothScroll(e, "#services")}
                className="text-sm font-medium text-gray-700 hover:text-rose-600 transition-colors"
              >
                Services
              </a>
              <a
                href="#gallery"
                onClick={(e) => handleSmoothScroll(e, "#gallery")}
                className="text-sm font-medium text-gray-700 hover:text-rose-600 transition-colors"
              >
                Gallery
              </a>
              <a
                href="#team"
                onClick={(e) => handleSmoothScroll(e, "#team")}
                className="text-sm font-medium text-gray-700 hover:text-rose-600 transition-colors"
              >
                Team
              </a>
              <a
                href="#booking"
                onClick={(e) => handleSmoothScroll(e, "#booking")}
                className="text-sm font-medium text-gray-700 hover:text-rose-600 transition-colors"
              >
                Book Now
              </a>
              <Button className="bg-rose-600 hover:bg-rose-700 text-white w-full">Book Appointment</Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
