"use client";

import React, { useRef, useState } from "react";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, ShieldCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

const heroSlides = [
  {
    id: 1,
    badge: "CCTV Sales & Installation",
    title: "High-Definition CCTV Surveillance Systems",
    subtitle:
      "Complete sales and professional installation of advanced CCTV ecosystems featuring Hikvision, Dahua, Imou, and Ezviz for absolute property visibility.",
    image: "/survillance_system.webp?height=450&width=600",
    imageAlt: "CCTV Sales & Installation",
    floatingCard: {
      title: "100% Original",
      text: "Authorized dealer of top global camera brands.",
    },
  },
  {
    id: 2,
    badge: "Perimeter Protection",
    title: "Electric Fencing Solutions",
    subtitle:
      "High-voltage security electric fencing utilizing trusted Turagg and Memtex hardware to secure perimeters against unauthorized intrusions.",
    image: "/electric-fencing.webp?height=450&width=600",
    imageAlt: "Electric Fencing Systems",
    floatingCard: {
      title: "Active Deterrence",
      text: "Maximum perimeter security fortification.",
    },
  },
  {
    id: 3,
    badge: "Life Safety & Protection",
    title: "Fire & Safety Solutions",
    subtitle:
      "Comprehensive fire detection panels, smoke sensors, and alarm systems utilizing Awas, Anagni, and Global Fire Equipment for instant emergency response.",
    image: "/fire_safety.webp?height=450&width=600",
    imageAlt: "Fire & Safety Solutions",
    floatingCard: {
      title: "Early Warning",
      text: "Certified life safety compliance systems.",
    },
  },
  {
    id: 5,
    badge: "Secure Access Management",
    title: "Advanced Access Control",
    subtitle:
      "Enterprise-grade access control terminals and security barriers powered by ZKTeco, Dahua, and Hikvision to monitor and restrict entry points.",
    image: "/advanced_access_control.webp?height=450&width=600",
    imageAlt: "Access Control Systems",
    floatingCard: {
      title: "Smart Entry",
      text: "Secure your corporate workspace efficiently.",
    },
  },
  {
    id: 6,
    badge: "Vehicle Security",
    title: "Automated Barriers",
    subtitle:
      "Heavy-duty automated boom barriers by ZKTeco designed for parking lots, gated communities, and commercial vehicle checkpoints.",
    image: "/Boom_barriers.webp?height=450&width=600",
    imageAlt: "Automated Barriers",
    floatingCard: {
      title: "Traffic Control",
      text: "Smooth and reliable vehicular management.",
    },
  },
];

export default function HeroSection() {
  const containerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Automatically maps scroll progress chunks evenly across all 9 slides
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const slideIndex = Math.min(
      Math.floor(latest * heroSlides.length),
      heroSlides.length - 1,
    );
    setActiveIndex(slideIndex);
  });

  const currentSlide = heroSlides[activeIndex];

  return (
    // Set to 1000vh so each of the 9 slides gets ample, smooth scroll duration
    <div ref={containerRef} className="relative h-[1000vh] bg-slate-950">
      <div className="sticky top-0 h-screen flex items-center bg-gradient-to-br from-slate-950 via-blue-950 to-slate-900 text-white overflow-hidden">
        {/* Ambient background lighting */}
        <div className="absolute top-10 left-10 w-72 h-72 bg-blue-600/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-indigo-600/15 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute inset-0 opacity-[0.05] pointer-events-none bg-[radial-gradient(#ffffff_1px,transparent_1px)] [background-size:32px_32px]"></div>

        <div className="container mx-auto px-6 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-0 lg:gap-16 items-center mt-[100px] sm:mt-0">
            {/* Left Side: Content Slides with smooth cinematic transition */}
            <div className="relative min-h-[300px] flex items-center">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-6 max-w-2xl w-full"
              >
                <Badge className="bg-blue-600/20 text-blue-400 border border-blue-500/30 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider rounded-full w-fit flex items-center gap-2">
                  <ShieldCheck className="h-4 w-4 text-blue-400" />
                  {currentSlide.badge}
                </Badge>

                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold leading-[1.1] tracking-tight bg-gradient-to-r from-white via-slate-100 to-slate-400 bg-clip-text text-transparent">
                  {currentSlide.title}
                </h1>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {currentSlide.subtitle}
                </p>

                <div className="flex flex-col sm:flex-row gap-4 pt-2">
                  <Link href="/quote">
                    <Button
                      size="lg"
                      className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-xl h-12 px-7 shadow-lg shadow-blue-600/20 w-fit"
                    >
                      Get a Quote <ChevronRight className="ml-2 h-4 w-4" />
                    </Button>
                  </Link>
                </div>
              </motion.div>
            </div>

            {/* Right Side: Organic blob shapes with smooth fade & scale transition */}
            <div className="relative w-full lg:max-w-xl mx-auto h-[320px] sm:h-[380px] lg:h-[420px] flex items-center justify-center">
              <div className="absolute w-64 h-64 bg-blue-600/30 rounded-[40%_60%_70%_30%/40%_50%_60%_50%] blur-2xl -top-4 right-10 animate-pulse pointer-events-none"></div>
              <div className="absolute w-72 h-72 bg-emerald-500/20 rounded-[60%_40%_30%_70%/50%_60%_40%_50%] blur-2xl bottom-0 right-0 pointer-events-none"></div>
              <div className="absolute w-48 h-48 bg-amber-400/20 rounded-[50%_50%_20%_80%/60%_30%_70%_40%] blur-2xl top-1/3 right-1/4 pointer-events-none"></div>

              <motion.div
                key={`img-${currentSlide.id}`}
                initial={{ opacity: 0, scale: 0.93 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className="relative w-full h-full flex items-center justify-center md:p-4 sm:p-0"
              >
                <Image
                  src={currentSlide.image}
                  alt={currentSlide.imageAlt}
                  width={600}
                  height={450}
                  priority
                  className="object-contain max-h-[320px] sm:max-h-[360px] drop-shadow-2xl z-10"
                />

                {currentSlide.floatingCard && (
                  <div className="hidden sm:flex absolute bottom-2 left-2 z-20 bg-slate-950/90 border border-slate-800/80 backdrop-blur-md p-3.5 rounded-2xl shadow-2xl flex items-center gap-3 max-w-[260px]">
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center font-bold text-white text-xs shrink-0">
                      {currentSlide.floatingCard.title.charAt(0)}
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold text-white">
                        {currentSlide.floatingCard.title}
                      </h4>
                      <p className="text-[11px] text-slate-300 leading-tight">
                        {currentSlide.floatingCard.text}
                      </p>
                    </div>
                  </div>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
