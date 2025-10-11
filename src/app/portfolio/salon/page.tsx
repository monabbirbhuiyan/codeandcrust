import { SalonHero } from "@/components/salon/hero"
import { SalonServices } from "@/components/salon/services"
import { SalonGallery } from "@/components/salon/gallery"
import { SalonTeam } from "@/components/salon/team"
import { SalonBooking } from "@/components/salon/booking"
import { SalonFooter } from "@/components/salon/footer"
import { SalonNav } from "@/components/salon/nav"

export default function SalonPage() {
  return (
    <main className="min-h-screen bg-white text-gray-900">
      <SalonNav />
      <SalonHero />
      <SalonServices />
      <SalonGallery />
      <SalonTeam />
      <SalonBooking />
      <SalonFooter />
    </main>
  )
}
