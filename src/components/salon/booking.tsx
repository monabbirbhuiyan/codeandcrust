"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Calendar, Clock } from "lucide-react"

export function SalonBooking() {
  return (
    <section id="booking" className="py-24 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-12">
            <div className="text-rose-600 text-sm font-medium mb-4 tracking-wider uppercase">Book Now</div>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 text-balance">Schedule your appointment</h2>
            <p className="text-gray-600 text-lg text-pretty">
              Ready for a transformation? Book your appointment with one of our expert stylists
            </p>
          </div>

          <Card className="p-8 shadow-xl">
            <form className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Name</label>
                  <Input placeholder="Your name" />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Phone</label>
                  <Input type="tel" placeholder="(555) 123-4567" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Email</label>
                <Input type="email" placeholder="your@email.com" />
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Service</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-600">
                  <option>Select a service</option>
                  <option>Haircut & Styling</option>
                  <option>Color Services</option>
                  <option>Treatments</option>
                  <option>Extensions</option>
                </select>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium mb-2">Preferred Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input type="date" className="pl-10" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2">Preferred Time</label>
                  <div className="relative">
                    <Clock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                    <Input type="time" className="pl-10" />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Stylist Preference (Optional)</label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-600">
                  <option>No preference</option>
                  <option>Sarah Mitchell</option>
                  <option>Marcus Chen</option>
                  <option>Elena Rodriguez</option>
                  <option>James Wilson</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Additional Notes</label>
                <textarea
                  rows={4}
                  placeholder="Any specific requests or concerns?"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-600"
                />
              </div>

              <Button className="w-full bg-rose-600 hover:bg-rose-700 text-white py-6 text-lg">Confirm Booking</Button>
            </form>
          </Card>

          <div className="mt-8 text-center text-gray-600 text-sm">
            <p>Need to reschedule? Call us at (555) 987-6543</p>
          </div>
        </div>
      </div>
    </section>
  )
}
