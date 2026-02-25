"use client";

import { useRef } from "react";
import { motion, useInView, useScroll, useTransform } from "framer-motion";
import { Building2, ShoppingBag, Stethoscope, Train, GraduationCap, MapPin } from "lucide-react";

const nearbyPlaces = [
  {
    name: "Rajiv Gandhi InfoTech Park",
    distance: "9.7 km",
    icon: Building2,
    image: "https://images.unsplash.com/photo-1486325212027-8081e485255e?w=600&q=80",
    tag: "IT Hub",
  },
  {
    name: "Hinjawadi Phase 1",
    distance: "5.8 km",
    icon: Building2,
    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=600&q=80",
    tag: "IT Park",
  },
  {
    name: "Jupiter Hospital",
    distance: "200 m",
    icon: Stethoscope,
    image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&q=80",
    tag: "Healthcare",
  },
  {
    name: "Westside Mall",
    distance: "350 m",
    icon: ShoppingBag,
    image: "https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a?w=600&q=80",
    tag: "Shopping",
  },
  {
    name: "Kasarwadi Railway Station",
    distance: "3.1 km",
    icon: Train,
    image: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600&q=80",
    tag: "Transit",
  },
  {
    name: "D.Y. Patil International University",
    distance: "9.4 km",
    icon: GraduationCap,
    image: "https://images.unsplash.com/photo-1562774053-701939374585?w=600&q=80",
    tag: "Education",
  },
];

function PlaceCard({ place, index }: { place: typeof nearbyPlaces[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: index * 0.1,
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative overflow-hidden rounded-2xl cursor-pointer shadow-[0_2px_16px_rgba(0,0,0,0.08)] hover:shadow-[0_12px_36px_rgba(109,40,217,0.15)] transition-shadow duration-500"
    >
      {/* Fixed height image container */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={place.image}
          alt={place.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />

        {/* Subtle dark overlay only — NO color tint */}
        <div className="absolute inset-0 bg-black/25 group-hover:bg-black/35 transition-colors duration-500" />

        {/* Tag badge — top left */}
        <div className="absolute top-3 left-3">
          <span className="inline-flex items-center gap-1.5 bg-black/40 backdrop-blur-md border border-white/15 text-white/90 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full">
            <place.icon size={10} className="text-purple-300" />
            {place.tag}
          </span>
        </div>

        {/* Distance badge — top right, always visible */}
        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center gap-1 bg-purple-600/85 backdrop-blur-md text-white text-[10px] font-black px-2.5 py-1 rounded-full border border-purple-400/30">
            <MapPin size={9} />
            {place.distance}
          </span>
        </div>
      </div>

      {/* Text content below image — always visible, no hover needed */}
      <div className="bg-white px-4 py-3.5 border-t border-purple-50 group-hover:border-purple-200/60 transition-colors duration-300">
        <h3 className="text-[#1a0b2e] font-display font-bold text-sm leading-snug group-hover:text-purple-700 transition-colors duration-300">
          {place.name}
        </h3>
        <p className="text-zinc-400 text-xs font-medium mt-0.5">
          {place.distance} from Silver Homebase PG
        </p>

        {/* Animated bottom line */}
        <div className="mt-2.5 h-[1.5px] w-0 group-hover:w-full bg-gradient-to-r from-purple-500 to-purple-200 transition-all duration-500 rounded-full" />
      </div>
    </motion.div>
  );
}

export default function NearbySection() {
  const sectionRef = useRef(null);
  const headerRef = useRef(null);
  const headerInView = useInView(headerRef, { once: true, margin: "-60px" });

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section ref={sectionRef} className="relative  bg-[#FAF9F6] overflow-hidden">

      {/* Parallax soft orb */}
      <motion.div
        style={{ y: bgY }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-100/30 rounded-full blur-[100px] pointer-events-none"
      />

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.018]"
        style={{
          backgroundImage: `radial-gradient(circle, rgba(109,40,217,1) 1px, transparent 1px)`,
          backgroundSize: "32px 32px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">

        {/* Header */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-14"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-purple-500 mb-3">
            Location Advantage
          </p>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-[#1a0b2e] leading-tight">
            Nearby Services
          </h2>
          <p className="mt-4 text-sm text-zinc-400 font-medium max-w-md mx-auto leading-relaxed">
            Everything you need is just minutes away from Silver Homebase PG
          </p>
        </motion.div>

        {/* Uniform grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {nearbyPlaces.map((place, index) => (
            <PlaceCard key={index} place={place} index={index} />
          ))}
        </div>

        {/* Separator */}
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