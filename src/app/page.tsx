import { ContactSection } from "@/components/landing/contact-section";
import { Footer } from "@/components/landing/footer";
import { Header } from "@/components/landing/header";
import { HeroSection } from "@/components/landing/hero-section";
import { Portfolio } from "@/components/landing/portfolio";
import { ServicesSection } from "@/components/landing/services-section";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <HeroSection />
      <ServicesSection />
      <Portfolio />
      <ContactSection />
      <Footer />
    </main>
  );
}
