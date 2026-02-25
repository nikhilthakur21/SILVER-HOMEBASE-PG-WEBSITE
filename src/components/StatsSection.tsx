"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Users, Home, ShieldCheck, Star } from "lucide-react";
import { cn } from "@/lib/utils";

const stats = [
  {
    label: "Happy Residents",
    value: "200+",
    icon: Users,
    description: "Young Professionals",
  },
  {
    label: "Luxury Rooms",
    value: "280+",
    icon: Home,
    description: "Designer Interiors",
  },
  {
    label: "Enhanced Security",
    value: "24/7",
    icon: ShieldCheck,
    description: "CCTV & Warden",
  },
  {
    label: "Top Rating",
    value: "4.7",
    icon: Star,
    description: "Google Reviews",
  },
];

export default function StatsSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="relative py-15 bg-[#FAF9F6] overflow-hidden">
      <div className="mx-auto max-w-6xl px-6" ref={ref}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: index * 0.12,
                duration: 0.65,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={cn(
                "group relative p-8 rounded-[2.5rem] transition-all duration-700",
                "bg-white border border-purple-100/60",
                "hover:border-purple-400 hover:shadow-[0_20px_40px_rgba(147,51,234,0.08)] hover:-translate-y-2",
                "flex flex-col items-center text-center justify-center overflow-hidden",
              )}
            >
              {/* Hover glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Icon */}
              <motion.div
                initial={{ scale: 0.5, opacity: 0 }}
                animate={inView ? { scale: 1, opacity: 1 } : {}}
                transition={{
                  delay: index * 0.12 + 0.2,
                  duration: 0.5,
                  ease: "backOut",
                }}
                className="relative mb-6 p-4 rounded-2xl bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white transition-all duration-500 shadow-sm border border-purple-100"
              >
                <stat.icon strokeWidth={1.5} className="w-6 h-6" />
              </motion.div>

              {/* Value */}
              <div className="relative space-y-2">
                <motion.h3
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={inView ? { opacity: 1, scale: 1 } : {}}
                  transition={{
                    delay: index * 0.12 + 0.3,
                    duration: 0.5,
                    ease: "backOut",
                  }}
                  className="text-4xl md:text-5xl font-sans font-bold text-zinc-700 leading-none tracking-tight"
                >
                  {stat.value}
                </motion.h3>
                <p className="text-[11px] font-bold text-purple-500 uppercase tracking-[0.2em]">
                  {stat.label}
                </p>
              </div>

              <p className="relative mt-3 text-xs text-zinc-400 font-medium leading-relaxed">
                {stat.description}
              </p>

              {/* Corner accent */}
              <div className="absolute top-0 right-0 w-12 h-12 bg-purple-50/40 rounded-bl-[3rem] group-hover:bg-purple-100/60 transition-colors" />
            </motion.div>
          ))}
        </div>
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          viewport={{ once: true }}
          className="mt-15 h-[1px] w-full bg-gradient-to-r from-transparent via-purple-200 to-transparent origin-center"
        />
      </div>
    </section>
  );
}
