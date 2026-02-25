"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Building2,
  ShoppingBag,
  Stethoscope,
  Train,
  GraduationCap,
  Home,
  MapPin,
} from "lucide-react";

const nearbyPlaces = [
  {
    name: "Hinjawadi Phase 1",
    dist: "5.8 km",
    tag: "IT Park",
    icon: Building2,
    color: "#7c3aed",
    angle: 0,
  },
  {
    name: "Jupiter Hospital",
    dist: "200 m",
    tag: "Healthcare",
    icon: Stethoscope,
    color: "#db2777",
    angle: 60,
  },
  {
    name: "Westside Mall",
    dist: "350 m",
    tag: "Shopping",
    icon: ShoppingBag,
    color: "#2563eb",
    angle: 120,
  },
  {
    name: "Kasarwadi Metro Station",
    dist: "3.1 km",
    tag: "Transit",
    icon: Train,
    color: "#059669",
    angle: 180,
  },
  {
    name: "D.Y. Patil Univercity",
    dist: "9.4 km",
    tag: "Education",
    icon: GraduationCap,
    color: "#d97706",
    angle: 240,
  },
  {
    name: "Rajiv Gandhi IT Park",
    dist: "9.7 km",
    tag: "IT Hub",
    icon: Building2,
    color: "#4f46e5",
    angle: 300,
  },
];

export default function NearbyTreeSection() {
  const containerRef = useRef(null);
  const headerRef = useRef(null);

  const isInView = useInView(containerRef, { once: true });
  const headerInView = useInView(headerRef, { once: true });

  return (
    <section className="relative py-10 overflow-hidden font-sans bg-gradient-to-br from-[#f8f7ff] via-[#fdfbff] to-[#f3f0ff]">
      {/* Subtle grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "radial-gradient(#7c3aed 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* ---------------- HEADER ---------------- */}
        <motion.div
          ref={headerRef}
          initial={{ opacity: 0, y: 30 }}
          animate={headerInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-purple-500 mb-3">
            Location Advantage
          </p>

          <h2 className="text-3xl md:text-5xl font-sans font-bold text-[#1a0b2e] tracking-tight">
            Nearby Services
          </h2>

          <p className="mt-4 text-sm text-zinc-500 font-medium max-w-lg mx-auto">
            Everything you need is just minutes away from Silver Homebase PG
          </p>
        </motion.div>

        {/* ---------------- DESKTOP RADIAL ---------------- */}
        <div
          ref={containerRef}
          className="relative hidden md:flex w-full h-[600px] items-center justify-center"
        >
          {/* Central Hub */}
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            className="relative z-20"
          >
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-purple-600 to-indigo-900 shadow-xl flex flex-col items-center justify-center text-white border-4 border-white">
              <Home size={24} />
              <span className="text-[8px] font-black uppercase tracking-widest mt-1">
                Homebase
              </span>
            </div>
          </motion.div>

          {/* Orbit Nodes */}
          {nearbyPlaces.map((place, i) => {
            const radius = 260;
            const x = Math.cos((place.angle * Math.PI) / 180) * radius;
            const y = Math.sin((place.angle * Math.PI) / 180) * radius;

            return (
              <React.Fragment key={i}>
                {/* Line */}
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={isInView ? { width: radius, opacity: 0.2 } : {}}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }}
                  style={{
                    left: "50%",
                    top: "50%",
                    rotate: `${place.angle}deg`,
                    transformOrigin: "left center",
                  }}
                  className="absolute h-[1px] bg-purple-400"
                />

                {/* Card */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={isInView ? { opacity: 1, x, y } : {}}
                  transition={{ delay: 0.5 + i * 0.1 }}
                  className="absolute z-30"
                >
                  <div className="bg-white p-5 rounded-2xl shadow-lg border border-purple-50 w-60 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500">
                    <div className="flex items-center gap-3 mb-4">
                      <div
                        style={{ backgroundColor: place.color }}
                        className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
                      >
                        <place.icon size={20} />
                      </div>

                      <div>
                        <span className="text-[10px] font-bold text-purple-500 uppercase tracking-widest">
                          {place.tag}
                        </span>
                        <h3 className="text-sm font-bold text-zinc-800">
                          {place.name}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-zinc-100">
                      <MapPin size={14} className="text-zinc-400" />
                      <span className="text-sm font-semibold text-zinc-600">
                        {place.dist}
                      </span>
                    </div>
                  </div>
                </motion.div>
              </React.Fragment>
            );
          })}
        </div>

        {/* ---------------- MOBILE STACK LAYOUT ---------------- */}
        <div className="md:hidden mt-10 grid gap-6">
          {nearbyPlaces.map((place, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-white p-5 rounded-2xl shadow-md border border-purple-50"
            >
              <div className="flex items-center gap-4 mb-3">
                <div
                  style={{ backgroundColor: place.color }}
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
                >
                  <place.icon size={20} />
                </div>

                <div>
                  <span className="text-xs font-bold text-purple-500 uppercase tracking-widest">
                    {place.tag}
                  </span>
                  <h3 className="text-base font-bold text-zinc-800">
                    {place.name}
                  </h3>
                </div>
              </div>

              <div className="flex items-center gap-2 pt-3 border-t border-zinc-100">
                <MapPin size={14} className="text-zinc-400" />
                <span className="text-sm font-semibold text-zinc-600">
                  {place.dist}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
