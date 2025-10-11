"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ExternalLink } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

// Animation constants
const INTERSECTION_THRESHOLD = 0.1;
const ANIMATION_DELAY_INCREMENT = 150;

// Types
interface PortfolioItem {
  title: string;
  category: string;
  description: string;
  image: string;
  link: string;
  tags: string[];
}

const portfolioItems: PortfolioItem[] = [
  {
    title: "Bella Vista Restaurant",
    category: "Restaurant",
    description:
      "A modern dining experience with online reservations and menu showcase",
    image: "/modern-elegant-restaurant-interior.jpg",
    link: "/portfolio/restaurant",
    tags: ["Online Ordering", "Reservations", "Menu Display"],
  },
  {
    title: "Urban Edge Salon",
    category: "Salon & Barber",
    description:
      "Sleek booking system with portfolio gallery and service showcase",
    image: "/modern-luxury-salon-interior.jpg",
    link: "/portfolio/salon",
    tags: ["Online Booking", "Gallery", "Service Menu"],
  },
  {
    title: "Peak Performance Gym",
    category: "Fitness & Wellness",
    description:
      "Dynamic membership platform with class schedules and trainer profiles",
    image: "/modern-gym-fitness-center.jpg",
    link: "/portfolio/gym",
    tags: ["Memberships", "Class Booking", "Trainer Profiles"],
  },
];

export function Portfolio() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: INTERSECTION_THRESHOLD }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="py-24 bg-slate-950 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            Our recent <span className="text-blue-400">transformations</span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            See how we've helped small businesses elevate their online presence
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {portfolioItems.map((item, index) => (
            <Card
              key={item.title}
              className={`group relative overflow-hidden hover:scale-105 transition-all duration-700 bg-slate-900/50 border border-slate-800 backdrop-blur-sm hover:border-slate-700 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              }`}
              style={{
                transitionDelay: `${index * ANIMATION_DELAY_INCREMENT}ms`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              <Link href={item.link} className="block">
                <article className="h-full relative">
                  <div className="relative overflow-hidden aspect-[4/3]">
                    <Image
                      src={item.image}
                      alt={`${item.title} - ${item.category} project showcase`}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <div
                        className="bg-blue-500 text-white rounded-full p-2"
                        aria-hidden="true"
                      >
                        <ExternalLink className="w-5 h-5" />
                      </div>
                    </div>
                  </div>
                  <div className="p-6 relative">
                    <div className="text-sm text-blue-400 font-medium mb-2">
                      {item.category}
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold mb-2 text-white group-hover:text-blue-300 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-slate-400 mb-4 text-sm sm:text-base leading-relaxed">
                      {item.description}
                    </p>
                    <div
                      className="flex flex-wrap gap-2"
                      role="list"
                      aria-label="Project features"
                    >
                      {item.tags.map((tag) => (
                        <span
                          key={tag}
                          role="listitem"
                          className="text-xs px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </article>
              </Link>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
