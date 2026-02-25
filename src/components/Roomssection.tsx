"use client";

import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Users,
  User,
  Wind,
  Crown,
  Sparkles,
  Wifi,
  Zap,
  UtensilsCrossed,
  ShieldCheck,
  Bed,
  Layout,
} from "lucide-react";

const rooms = [
  {
    id: "triple",
    tag: "Most Popular",
    title: "Triple Sharing",
    subtitle: "Community Living",
    accent: "#7c3aed",
    light: "#f5f3ff",
    description:
      "Budget-friendly executive living with individual workstations and a vibrant community of like-minded women.",
    included: [
      { icon: UtensilsCrossed, label: "Meals" },
      { icon: Wifi, label: "Wi-Fi" },
      { icon: Zap, label: "Power Backup" },
      { icon: ShieldCheck, label: "Security" },
    ],
  },
  {
    id: "double",
    tag: "Best Value",
    title: "Double Sharing",
    subtitle: "Shared Comfort",
    accent: "#0284c7",
    light: "#eff6ff",
    description:
      "The perfect balance of social living and personal space. Bright, airy rooms with a single roommate.",
    included: [
      { icon: UtensilsCrossed, label: "Meals" },
      { icon: Wifi, label: "Wi-Fi" },
      { icon: ShieldCheck, label: "Security" },
      { icon: Zap, label: "Power Backup" },
    ],
  },
  {
    id: "balcony",
    tag: "Premium",
    title: "Balcony Suite",
    subtitle: "Private Terrace",
    accent: "#059669",
    light: "#ecfdf5",
    description:
      "Spacious rooms with a private outdoor relaxation zone. Wake up to fresh air and a beautiful open view.",
    included: [
      { icon: UtensilsCrossed, label: "Meals" },
      { icon: ShieldCheck, label: "Security" },
      { icon: Wifi, label: "Wi-Fi" },
      { icon: Wind, label: "Balcony" },
    ],
  },
  {
    id: "personal",
    tag: "Executive",
    title: "Personal Room",
    subtitle: "100% Privacy",
    accent: "#b45309",
    light: "#fffbeb",
    description:
      "A premium sanctuary designed for the modern professional. Your own world — fully private, fully yours.",
    included: [
      { icon: UtensilsCrossed, label: "Meals" },
      { icon: Wifi, label: "Wi-Fi" },
      { icon: Bed, label: "Premium Bed" },
      { icon: ShieldCheck, label: "Security" },
    ],
  },
];

function IconStage({
  type,
  color,
  isHovered,
}: {
  type: string;
  color: string;
  isHovered: boolean;
}) {
  return (
    <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
      {/* Background Rings */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
        className="absolute w-40 h-40 rounded-full border border-dashed opacity-10"
        style={{ borderColor: color }}
      />

      {/* Glow behind icon */}
      <motion.div
        animate={{
          scale: isHovered ? 1.4 : 1,
          opacity: isHovered ? 0.3 : 0.15,
        }}
        transition={{ duration: 0.6 }}
        className="absolute w-24 h-24 rounded-full blur-3xl"
        style={{ background: color }}
      />

      <motion.div
        animate={{ y: [0, -12, 0], rotateZ: [0, 1, -1, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
        className="relative z-10"
      >
        {type === "triple" && (
          <div className="flex items-end -space-x-3">
            <User
              size={44}
              strokeWidth={1}
              style={{ color }}
              className="opacity-70"
            />
            <User
              size={54}
              strokeWidth={1.5}
              style={{ color }}
              className="drop-shadow-xl"
            />
            <User
              size={44}
              strokeWidth={1}
              style={{ color }}
              className="opacity-70"
            />
          </div>
        )}
        {type === "double" && (
          <div className="flex items-end -space-x-2">
            <User
              size={50}
              strokeWidth={1.2}
              style={{ color }}
              className="opacity-75"
            />
            <User size={56} strokeWidth={1.5} style={{ color }} />
          </div>
        )}
        {type === "balcony" && (
          <div className="relative">
            <Layout size={64} strokeWidth={1.2} style={{ color }} />
            <motion.div
              animate={{ opacity: [0, 1, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="absolute -top-2 -right-2"
            >
              <Wind size={20} style={{ color }} />
            </motion.div>
          </div>
        )}
        {type === "personal" && (
          <div className="relative">
            <Crown
              size={64}
              strokeWidth={1.2}
              style={{ color }}
              className="drop-shadow-2xl"
            />
          </div>
        )}
      </motion.div>

      <div
        className="absolute bottom-8 w-20 h-4 rounded-full blur-xl opacity-20"
        style={{ background: color }}
      />
    </div>
  );
}

function RoomCard({ room, index }: { room: (typeof rooms)[0]; index: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        delay: index * 0.12,
        duration: 0.7,
        ease: [0.22, 1, 0.36, 1],
      }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group relative h-[480px] bg-white rounded-[2.5rem] border border-zinc-100 shadow-[0_10px_40px_-15px_rgba(0,0,0,0.06)] overflow-hidden transition-all duration-500 hover:shadow-[0_30px_60px_-15px_rgba(0,0,0,0.12)] hover:-translate-y-2 flex flex-col"
    >
      <div
        className="relative h-56 overflow-hidden transition-colors duration-500"
        style={{ background: hovered ? room.light : "#fafafa" }}
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(${room.accent} 1.5px, transparent 1.5px)`,
            backgroundSize: "20px 20px",
          }}
        />
        <IconStage type={room.id} color={room.accent} isHovered={hovered} />

        <div className="absolute top-6 left-6">
          <div className="flex items-center gap-1.5 bg-white/90 backdrop-blur-md px-3 py-1 rounded-full border border-zinc-100 shadow-sm">
            <Sparkles size={10} style={{ color: room.accent }} />
            <span className="text-[9px] font-black uppercase tracking-widest text-zinc-600">
              {room.tag}
            </span>
          </div>
        </div>
      </div>

      <div className="flex flex-col flex-1 p-8 gap-5">
        <div>
          <h3 className="text-2xl font-bold text-[#1a0b2e] leading-tight">
            {room.title}
          </h3>
          <p
            className="text-[10px] font-black uppercase tracking-widest mt-1"
            style={{ color: room.accent }}
          >
            {room.subtitle}
          </p>
        </div>

        <p className="text-sm text-zinc-400 font-medium leading-relaxed">
          {room.description}
        </p>

        <div className="mt-auto">
          <div className="h-px bg-zinc-100 mb-6" />
          <div className="flex flex-wrap gap-2">
            {room.included.map((item, i) => (
              <div
                key={i}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-zinc-50 shadow-sm text-[10px] font-bold text-zinc-600"
              >
                <item.icon size={12} style={{ color: room.accent }} />
                {item.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function RoomsSection() {
  return (
    <section className="relative py-15 bg-[#F7F9F7] overflow-hidden">
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-purple-50 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2 opacity-40 pointer-events-none" />

      <div className="relative mx-auto max-w-7xl px-6 ">
        <div className="flex flex-col md:flex-row md:items-end  justify-center mb-16 gap-6">
          <div className="text-center">
            <p className="text-[11px] font-bold  uppercase tracking-[0.4em] text-purple-500 mb-4">
              Accommodation
            </p>
            <h2 className="text-5xl font-bold font-sans  text-[#1a0b2e] ">
              Curated Spaces
            </h2>
            <p className="mt-5 text-sm text-zinc-500 max-w-xxl mx-auto">
              Elegant interiors, modern amenities, and a secure environment
              crafted for your peace of mind.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {rooms.map((room, index) => (
            <RoomCard key={room.id} room={room} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
