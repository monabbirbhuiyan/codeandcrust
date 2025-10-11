"use client";

import {
  Code2,
  Palette,
  Rocket,
  Smartphone,
  TrendingUp,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

const services = [
  {
    icon: Palette,
    title: "Modern Design",
    description:
      "Eye-catching, conversion-focused designs that reflect your brand and captivate your audience.",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Smartphone,
    title: "Mobile-First",
    description:
      "Responsive experiences that look stunning and perform flawlessly on every device.",
    color: "from-cyan-500 to-teal-500",
  },
  {
    icon: Zap,
    title: "Lightning Fast",
    description:
      "Optimized for speed with cutting-edge performance techniques that keep visitors engaged.",
    color: "from-teal-500 to-emerald-500",
  },
  {
    icon: TrendingUp,
    title: "SEO Optimized",
    description:
      "Built with best practices to rank higher in search results and drive organic traffic.",
    color: "from-emerald-500 to-green-500",
  },
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Maintainable, scalable codebases using modern frameworks and industry standards.",
    color: "from-green-500 to-lime-500",
  },
  {
    icon: Rocket,
    title: "Conversion Focus",
    description:
      "Strategic design decisions backed by data to turn visitors into customers.",
    color: "from-lime-500 to-yellow-500",
  },
];

export function ServicesSection() {
  const [visibleCards, setVisibleCards] = useState<number[]>([]);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            services.forEach((_, index) => {
              setTimeout(() => {
                setVisibleCards((prev) => [...prev, index]);
              }, index * 100);
            });
            observer.disconnect();
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-slate-950 relative overflow-hidden"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-4">
            What We Bring to the Table
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Every glow-up includes these essential ingredients for online
            success
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isVisible = visibleCards.includes(index);

            return (
              <div
                key={index}
                className={`group relative p-8 rounded-2xl bg-slate-900/50 border border-slate-800 backdrop-blur-sm transition-all duration-700 hover:scale-105 hover:border-slate-700 ${
                  isVisible
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-10"
                }`}
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                <div className="relative">
                  <div
                    className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} p-3 mb-6 transform group-hover:rotate-6 transition-transform duration-300`}
                  >
                    <Icon className="w-full h-full text-white" />
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-3 group-hover:text-blue-300 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-400 leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
