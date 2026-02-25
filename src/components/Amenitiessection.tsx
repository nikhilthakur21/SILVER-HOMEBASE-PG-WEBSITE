"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Wifi,
  Shield,
  Zap,
  Car,
  UtensilsCrossed,
  Sparkles,
  Users,
  Droplets,
} from "lucide-react";

const amenities = [
  {
    icon: Wifi,
    title: "High-Speed WiFi",
    description: "100 Mbps dedicated internet",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
  },
  {
    icon: Droplets,
    title: "24/7 Hot Water",
    description: "Premium instant geysers",
    image:
      "https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=600&q=80",
  },
  {
    icon: Shield,
    title: "24/7 Security",
    description: "CCTV & trained guards",
    image:
      "https://images.unsplash.com/photo-1557597774-9d273605dfa9?w=600&q=80",
  },
  {
    icon: UtensilsCrossed,
    title: "Delicious Meals",
    description: "Home-style breakfast & dinner",
    image:
      "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=600&q=80",
  },
  {
    icon: Sparkles,
    title: "Housekeeping",
    description: "Daily cleaning service",
    image:
      "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=600&q=80",
  },
  {
    icon: Users,
    title: "Community Living",
    description: "Like-minded professionals",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&q=80",
  },
  {
    icon: Zap,
    title: "Power Backup",
    description: "24/7 uninterrupted supply",
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&q=80",
  },
  {
    icon: Car,
    title: "Parking",
    description: "Two-wheeler parking",
    image:
      "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?w=600&q=80",
  },
];

const variants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.08,
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1] as const,
    },
  }),
};

function AmenityCard({ item, index }: any) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      custom={index}
      variants={variants}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className="group relative rounded-2xl overflow-hidden shadow-md transition duration-300 hover:shadow-lg"
      style={{ height: "220px" }}
    >
      {/* Image */}
      <img
        src={item.image}
        alt={item.title}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />

      {/* Icon */}
      <div className="absolute top-4 left-4">
        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-white/40 backdrop-blur-sm border border-white/10 text-white transition">
          <item.icon size={16} strokeWidth={1.8} />
        </div>
      </div>

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-4">
        <h3 className="text-white font-semibold font-sans text-lg mb-1">
          {item.title}
        </h3>
        <p className="text-white/60 text-xs leading-relaxed">
          {item.description}
        </p>
      </div>
    </motion.div>
  );
}

export default function AmenitiesSection() {
  return (
    <section className="relative py-15 bg-[#EEF0F2] overflow-hidden">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-purple-500 mb-3">
            What We Offer
          </p>
          <h2 className="text-3xl md:text-5xl font-sans font-bold text-[#1a0b2e]">
            Premium Amenities
          </h2>
          <p className="mt-4 text-sm text-zinc-500 max-w-lg mx-auto">
            Thoughtfully curated amenities designed for modern professionals.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {amenities.map((item, index) => (
            <AmenityCard key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
