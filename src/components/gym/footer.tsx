import { MapPin, Phone, Mail, Clock, Instagram, Facebook, Twitter } from "lucide-react"
import Link from "next/link"

export function GymFooter() {
  return (
    <footer id="contact" className="bg-black border-t border-white/5 py-16">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-2xl font-bold mb-4">Peak Performance</h3>
            <p className="text-gray-400 text-sm mb-4">
              Your premier fitness destination. Transform your body, elevate your mind, and achieve peak performance.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-gray-400 hover:text-emerald-500 transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-emerald-500 transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-emerald-500 transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Contact</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 flex-shrink-0" />
                <span>789 Fitness Boulevard, Athletic District, NY 10003</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 flex-shrink-0" />
                <span>(555) 456-7890</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>info@peakperformance.com</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Hours</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-emerald-500">24/7 Access</p>
                  <p className="mt-2">Staffed Hours:</p>
                  <p>Mon-Fri: 5:00 AM - 11:00 PM</p>
                  <p>Sat-Sun: 6:00 AM - 10:00 PM</p>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="#classes" className="hover:text-emerald-500 transition-colors">
                  Class Schedule
                </a>
              </li>
              <li>
                <a href="#trainers" className="hover:text-emerald-500 transition-colors">
                  Personal Training
                </a>
              </li>
              <li>
                <a href="#membership" className="hover:text-emerald-500 transition-colors">
                  Membership Plans
                </a>
              </li>
              <li>
                <Link href="/" className="hover:text-emerald-500 transition-colors">
                  Back to Agency
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 text-center text-sm text-gray-400">
          <p>&copy; 2025 Peak Performance Gym. All rights reserved. | A GlowUp Agency Portfolio Project</p>
        </div>
      </div>
    </footer>
  )
}
