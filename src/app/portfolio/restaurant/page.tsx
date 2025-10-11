import { RestaurantHero } from "@/components/restaurant/hero"
import { RestaurantMenu } from "@/components/restaurant/menu"
import { RestaurantAbout } from "@/components/restaurant/about"
import { RestaurantReservation } from "@/components/restaurant/reservation"
import { RestaurantGallery } from "@/components/restaurant/gallery"
import { RestaurantFooter } from "@/components/restaurant/footer"
import { RestaurantNav } from "@/components/restaurant/nav"

export default function RestaurantPage() {
  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white">
      <RestaurantNav />
      <RestaurantHero />
      <RestaurantAbout />
      <RestaurantMenu />
      <RestaurantGallery />
      <RestaurantReservation />
      <RestaurantFooter />
    </main>
  )
}
