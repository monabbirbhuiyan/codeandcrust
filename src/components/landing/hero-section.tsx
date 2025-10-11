"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, Zap } from "lucide-react";
import { useEffect, useState } from "react";

export function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_0%,#000_70%,transparent_110%)]" />

      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className={`absolute h-[600px] w-[600px] rounded-full bg-blue-500/20 blur-[120px] transition-all duration-1000 ${
            isVisible ? "opacity-100 scale-100" : "opacity-0 scale-50"
          }`}
        />
      </div>

      <div className="container relative z-10 mx-auto px-4 py-20">
        <div
          className={`flex flex-col items-center text-center space-y-8 transition-all duration-1000 delay-200 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
          }`}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-blue-400" />
            <span className="text-sm font-medium text-blue-300">
              Website Glow-Ups for Modern Businesses
            </span>
          </div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white max-w-5xl leading-tight">
            Transform Your
            <span className="block bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-400 text-transparent bg-clip-text">
              Digital Presence
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-slate-400 max-w-3xl leading-relaxed">
            We revamp outdated websites into modern, high-converting experiences
            that drive real results for small businesses.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-blue-600 hover:bg-blue-700 text-white group transition-all duration-300 hover:scale-105"
              onClick={() =>
                document
                  .getElementById("portfolio")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              View Our Work
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-slate-700 bg-slate-900/50 hover:bg-slate-800 text-white backdrop-blur-sm transition-all duration-300 hover:scale-105"
              onClick={() =>
                document
                  .getElementById("contact")
                  ?.scrollIntoView({ behavior: "smooth" })
              }
            >
              Start Your Glow-Up
            </Button>
          </div>

          <div
            className={`flex flex-wrap justify-center gap-8 pt-12 transition-all duration-1000 delay-500 ${
              isVisible
                ? "opacity-100 translate-y-0"
                : "opacity-0 translate-y-10"
            }`}
          >
            <div className="flex items-center gap-3 text-slate-300">
              <div className="w-12 h-12 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
                <Zap className="w-6 h-6 text-blue-400" />
              </div>
              <div className="text-left">
                <div className="text-3xl font-bold text-white">240%+</div>
                <div className="text-sm text-slate-400">
                  Avg. Conversion Boost
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-slate-300">
              <div className="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-cyan-400" />
              </div>
              <div className="text-left">
                <div className="text-3xl font-bold text-white">3.5x</div>
                <div className="text-sm text-slate-400">Faster Load Times</div>
              </div>
            </div>

            <div className="flex items-center gap-3 text-slate-300">
              <div className="w-12 h-12 rounded-full bg-teal-500/10 border border-teal-500/20 flex items-center justify-center">
                <ArrowRight className="w-6 h-6 text-teal-400" />
              </div>
              <div className="text-left">
                <div className="text-3xl font-bold text-white">100%</div>
                <div className="text-sm text-slate-400">Mobile Optimized</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-slate-700 to-transparent" />
    </section>
  );
}
