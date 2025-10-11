import { GymHero } from "@/components/gym/hero"
import { GymFeatures } from "@/components/gym/features"
import { GymClasses } from "@/components/gym/classes"
import { GymTrainers } from "@/components/gym/trainers"
import { GymMembership } from "@/components/gym/membership"
import { GymFooter } from "@/components/gym/footer"
import { GymNav } from "@/components/gym/nav"

export default function GymPage() {
  return (
    <main className="min-h-screen bg-zinc-950 text-white">
      <GymNav />
      <GymHero />
      <GymFeatures />
      <GymClasses />
      <GymTrainers />
      <GymMembership />
      <GymFooter />
    </main>
  )
}
