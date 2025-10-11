import { MapPin, Phone, Mail, Clock } from "lucide-react"
import Link from "next/link"

export function RestaurantFooter() {
  return (
    <footer className="bg-zinc-950 border-t border-white/5 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">Bella Vista</h3>
            <p className="text-gray-400 text-sm">
              Experience authentic Italian cuisine in an elegant atmosphere. Every dish is a celebration of tradition
              and flavor.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>123 Culinary Street, Downtown, NY 10001</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>info@bellavista.com</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Hours</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-1 flex-shrink-0" />
                <div>
                  <p>Mon-Thu: 5:00 PM - 10:00 PM</p>
                  <p>Fri-Sat: 5:00 PM - 11:00 PM</p>
                  <p>Sunday: 4:00 PM - 9:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#menu" className="hover:text-amber-400 transition-colors">
                  Menu
                </a>
              </li>
              <li>
                <a href="#reservation" className="hover:text-amber-400 transition-colors">
                  Reservations
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-400 transition-colors">
                  Private Events
                </a>
              </li>
              <li>
                <Link href="/" className="hover:text-amber-400 transition-colors">
                  Back to Agency
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 Bella Vista Restaurant. All rights reserved. | A GlowUp Agency Portfolio Project</p>
        </div>
      </div>
    </footer>
  )
}
