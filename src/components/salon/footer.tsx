import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react"
import Link from "next/link"

export function SalonFooter() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">Urban Edge</h3>
            <p className="text-gray-400 text-sm mb-4">
              Premium hair salon offering cutting-edge styles and luxury treatments in a modern, welcoming environment.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-rose-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-rose-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>456 Style Avenue, Fashion District, NY 10002</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>(555) 987-6543</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>hello@urbanedge.com</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Hours</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-1 flex-shrink-0" />
                <div>
                  <p>Mon-Fri: 9:00 AM - 8:00 PM</p>
                  <p>Saturday: 9:00 AM - 6:00 PM</p>
                  <p>Sunday: 10:00 AM - 5:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#services" className="hover:text-rose-500 transition-colors">
                  Services & Pricing
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-rose-500 transition-colors">
                  Gallery
                </a>
              </li>
              <li>
                <a href="#team" className="hover:text-rose-500 transition-colors">
                  Our Team
                </a>
              </li>
              <li>
                <Link href="/" className="hover:text-rose-500 transition-colors">
                  Back to Agency
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 Urban Edge Salon. All rights reserved. | A GlowUp Agency Portfolio Project</p>
        </div>
      </div>
    </footer>
  )
}
