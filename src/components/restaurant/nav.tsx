"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"
import { useState, useEffect } from "react"
import Link from "next/link"

export function RestaurantNav() {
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
        scrolled ? "bg-black/90 backdrop-blur-lg border-b border-white/10" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link href="/" className="text-2xl font-serif font-bold tracking-wider">
            Bella Vista
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a
              href="#about"
              onClick={(e) => handleSmoothScroll(e, "#about")}
              className="text-sm font-medium hover:text-amber-400 transition-colors"
            >
              About
            </a>
            <a
              href="#menu"
              onClick={(e) => handleSmoothScroll(e, "#menu")}
              className="text-sm font-medium hover:text-amber-400 transition-colors"
            >
              Menu
            </a>
            <a
              href="#gallery"
              onClick={(e) => handleSmoothScroll(e, "#gallery")}
              className="text-sm font-medium hover:text-amber-400 transition-colors"
            >
              Gallery
            </a>
            <a
              href="#reservation"
              onClick={(e) => handleSmoothScroll(e, "#reservation")}
              className="text-sm font-medium hover:text-amber-400 transition-colors"
            >
              Reservations
            </a>
          </div>

          <div className="hidden md:block">
            <Button className="bg-amber-600 hover:bg-amber-700 text-white">Book a Table</Button>
          </div>

          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/10">
            <div className="flex flex-col gap-4">
              <a
                href="#about"
                onClick={(e) => handleSmoothScroll(e, "#about")}
                className="text-sm font-medium hover:text-amber-400 transition-colors"
              >
                About
              </a>
              <a
                href="#menu"
                onClick={(e) => handleSmoothScroll(e, "#menu")}
                className="text-sm font-medium hover:text-amber-400 transition-colors"
              >
                Menu
              </a>
              <a
                href="#gallery"
                onClick={(e) => handleSmoothScroll(e, "#gallery")}
                className="text-sm font-medium hover:text-amber-400 transition-colors"
              >
                Gallery
              </a>
              <a
                href="#reservation"
                onClick={(e) => handleSmoothScroll(e, "#reservation")}
                className="text-sm font-medium hover:text-amber-400 transition-colors"
              >
                Reservations
              </a>
              <Button className="bg-amber-600 hover:bg-amber-700 text-white w-full">Book a Table</Button>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
