"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Calendar, Clock, Users } from "lucide-react"

export function RestaurantReservation() {
  return (
    <section id="reservation" className="py-24 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-amber-400 text-sm font-medium mb-4 tracking-wider uppercase">Reservations</div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold mb-6 text-balance">Book your table</h2>
            <p className="text-gray-400 text-lg text-pretty">
              Reserve your spot for an unforgettable dining experience
            </p>
          </div>

          <Card className="bg-zinc-900 border-white/5 p-8">
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <Input
                    placeholder="Your name"
                    className="bg-zinc-800 border-white/10 text-white placeholder:text-gray-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Email</label>
                  <Input
                    type="email"
                    placeholder="your@email.com"
                    className="bg-zinc-800 border-white/10 text-white placeholder:text-gray-500"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-3 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <Input
                      type="date"
                      className="bg-zinc-800 border-white/10 text-white pl-10 placeholder:text-gray-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Time</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <Input
                      type="time"
                      className="bg-zinc-800 border-white/10 text-white pl-10 placeholder:text-gray-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Guests</label>
                  <div className="relative">
                    <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <Input
                      type="number"
                      min="1"
                      max="20"
                      placeholder="2"
                      className="bg-zinc-800 border-white/10 text-white pl-10 placeholder:text-gray-500"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Special Requests (Optional)</label>
                <textarea
                  rows={4}
                  placeholder="Any dietary restrictions or special occasions?"
                  className="w-full bg-zinc-800 border border-white/10 rounded-lg px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <Button className="w-full bg-amber-600 hover:bg-amber-700 text-white py-6 text-lg">
                Confirm Reservation
              </Button>
            </form>
          </Card>

          <div className="mt-8 text-center text-gray-400 text-sm">
            <p>For parties of 8 or more, please call us at (555) 123-4567</p>
          </div>
        </div>
      </div>
    </section>
  )
}
