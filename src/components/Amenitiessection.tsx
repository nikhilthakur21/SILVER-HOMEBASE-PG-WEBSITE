"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Wifi, Shield, Zap, Car, UtensilsCrossed, Sparkles,
  Wind, Truck, Users, BookOpen, Droplets, Sun
} from "lucide-react";

const amenities = [
  {
    icon: Wifi,
    title: "High-Speed WiFi",
    description: "100 Mbps dedicated internet for seamless work & entertainment",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    size: "large",
  },
  {
    icon: Droplets,
    title: "24/7 Hot Water",
    description: "Instant hot water supply with premium geysers",
    image: "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80",
    size: "medium",
  },
  {
    icon: Shield,
    title: "24/7 Security",
    description: "CCTV surveillance & trained security personnel",
    image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=600&q=80",
    size: "medium",
  },
  {
    icon: UtensilsCrossed,
    title: "Delicious Meals",
    description: "Hygienic home-style breakfast & dinner included daily",
    image: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80",
    size: "medium",
  },
  {
    icon: Sparkles,
    title: "Daily Housekeeping",
    description: "Professional cleaning service for common areas",
    image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80",
    size: "medium",
  },
  
  {
    icon: Users,
    title: "Community Living",
    description: "Network with like-minded professionals",
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80",
    size: "medium",
  },
  {
    icon: Wind,
    title: "Air Conditioning",
    description: "Climate-controlled rooms for year-round comfort",
    image: "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&q=80",
    size: "medium",
  },
  {
    icon: Zap,
    title: "Power Backup",
    description: "24/7 uninterrupted power supply guaranteed",
    image: "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80",
    size: "medium",
  },
  {
    icon: Car,
    title: "Parking",
    description: "Two-wheeler parking available within premises",
    image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=600&q=80",
    size: "medium",
  },
];

const variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.8,
      // Add "as const" right here
      ease: [0.22, 1, 0.36, 1] as const, 
    },
  }),
};

function AmenityCard({ item, index }: { item: typeof amenities[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      custom={index}
      variants={variants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="group relative rounded-[1.5rem] overflow-hidden cursor-default shadow-[0_4px_24px_rgba(0,0,0,0.07)] hover:shadow-[0_20px_50px_rgba(109,40,217,0.18)] transition-shadow duration-500"
      style={{ height: item.size === "large" ? "320px" : "260px" }}
    >
      {/* Image */}
      <img
        src={item.image}
        alt={item.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

      {/* Purple hover overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-purple-900/70 via-purple-900/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

      {/* Icon top-left */}
      <div className="absolute top-4 left-4">
        <div className="flex items-center justify-center w-10 h-10 rounded-xl bg-black/30 backdrop-blur-md border border-white/15 text-purple-300 group-hover:bg-purple-600/60 group-hover:border-purple-400/40 transition-all duration-400">
          <item.icon size={18} strokeWidth={1.8} />
        </div>
      </div>

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-5">
        <h3 className="text-white font-display font-bold text-xl leading-tight mb-1.5 group-hover:text-purple-200 transition-colors duration-300">
          {item.title}
        </h3>
        <p className="text-white/55 text-xs font-medium leading-relaxed group-hover:text-purple-200/70 transition-colors duration-300 max-w-[85%]">
          {item.description}
        </p>

        {/* Animated line */}
        <motion.div
          className="mt-3 h-[1.5px] bg-gradient-to-r from-purple-400 to-purple-600/0 rounded-full"
          initial={{ width: 0 }}
          whileHover={{ width: "100%" }}
          transition={{ duration: 0.4 }}
        />
      </div>
    </motion.div>
  );
}

export default function AmenitiesSection() {
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  return (
    <section className="relative  bg-[#FAF9F6] overflow-hidden">

      {/* Dot grid background */}
      <div
        className="absolute inset-0 opacity-[0.018]"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(109,40,217,1) 1px, transparent 1px)`,
          backgroundSize: "36px 36px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-16"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-purple-500 mb-3 mt-10">
            What We Offer
          </p>
          <h2 className="text-4xl md:text-6xl font-display font-bold text-[#1a0b2e] leading-tight">
            Premium Amenities
          </h2>
          <p className="mt-4 text-sm text-zinc-400 font-medium max-w-lg mx-auto leading-relaxed">
            Experience unparalleled comfort with our thoughtfully curated amenities
            designed for modern professionals.
          </p>
        </motion.div>

        {/* Masonry-style Grid */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
          {amenities.map((item, index) => (
            <div key={index} className="break-inside-avoid">
              <AmenityCard item={item} index={index} />
            </div>
          ))}
        </div>

        {/* Bottom separator */}
        <div className="mt-20 h-[1px] w-full bg-gradient-to-r from-transparent via-purple-100 to-transparent" />
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mt-20 h-[1px] w-full bg-gradient-to-r from-transparent via-purple-200 to-transparent origin-center"
        />
      </div>
    </section>
  );
}