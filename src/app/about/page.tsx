"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Shield, Heart, Star, Users, Sparkles, CheckCircle, Quote, ArrowRight } from "lucide-react";
import Link from "next/link";

const values = [
  {
    icon: Shield,
    title: "Safety First",
    description: "Every decision we make starts with the safety and security of our residents. From CCTV to trained staff, we leave nothing to chance.",
    color: "bg-blue-50 text-blue-600 border-blue-100 group-hover:bg-blue-600",
  },
  {
    icon: Heart,
    title: "Feel at Home",
    description: "We believe a PG should feel like home — warm, welcoming, and filled with the comfort of family. That's the Silver promise.",
    color: "bg-rose-50 text-rose-500 border-rose-100 group-hover:bg-rose-500",
  },
  {
    icon: Sparkles,
    title: "Premium Quality",
    description: "From designer interiors to high-speed WiFi, every amenity is carefully chosen to elevate your daily living experience.",
    color: "bg-amber-50 text-amber-500 border-amber-100 group-hover:bg-amber-500",
  },
  {
    icon: Users,
    title: "Community",
    description: "Live among like-minded working women and students. Build friendships, share experiences and grow together.",
    color: "bg-purple-50 text-purple-600 border-purple-100 group-hover:bg-purple-600",
  },
];

const milestones = [
  { year: "2021", title: "Founded", desc: "Launched in, Pune as a boutique residence dedicated to professional women."},
  { year: "2022", title: "Expanded", desc: "Scaled to 280+ rooms with premium designer renovations." },
  { year: "2023", title: "Top Rated", desc: "Achieved 4.7★ on Google Reviews With 200+ five-star reviews across Google" },
  { year: "2024", title: "Recognised", desc: "Named one of Pune's top girls PG accommodations by local housing communities." },
];

const team = [
  {
    name: "Priya Joshi",
    role: "Founder & Manager",
    desc: "A Pune native with 10+ years in hospitality, Priya started Silver Homebase with one simple goal — give girls a safe, beautiful place to call home.",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=300&q=80",
  },
  {
    name: "Sunita Pawar",
    role: "Resident Warden",
    desc: "With a background in social work, Sunita ensures every resident feels heard, supported and completely at ease.",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=300&q=80",
  },
  {
    name: "Kavita Desai",
    role: "Head of Housekeeping",
    desc: "Kavita leads our in-house team to ensure Silver Homebase stays spotless, hygienic and beautiful every single day.",
    image: "https://images.unsplash.com/photo-1607746882042-944635dfe10e?w=300&q=80",
  },
];

const promises = [
  "Zero compromise on safety and security",
  "Clean, hygienic rooms and common areas daily",
  "Nutritious home-cooked meals every day",
  "Fast resolution of any resident concern within 24 hours",
  "Transparent pricing with no hidden charges",
  "A respectful, inclusive community for all women",
];

function FadeUp({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 35 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white overflow-hidden">

      {/* ── HERO — clean light, no dark bg, no glow ── */}
      <section className="relative pt-36 pb-20 bg-[#FAF9F6]">

        {/* Very subtle dot grid only */}
        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(109,40,217,1) 1px, transparent 1px)`,
            backgroundSize: "36px 36px",
          }}
        />

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 text-center px-6 max-w-3xl mx-auto"
        >
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-purple-50 border border-purple-100 text-purple-600 px-4 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-widest mb-6">
            <Sparkles size={11} />
            Our Story
          </div>

          {/* Heading — reduced size */}
          <h1 className="text-3xl md:text-5xl font-display font-bold text-[#1a0b2e] leading-tight mb-4">
            More Than a PG,
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-purple-500 to-fuchsia-500">
              It's Your Home.
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm text-zinc-400 font-medium max-w-xl mx-auto leading-relaxed">
            Silver Homebase was built on one belief — every girl deserves a safe, beautiful and nurturing space to thrive in Pune.
          </p>
        </motion.div>
      </section>

      {/* ── STORY SECTION ── */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

            {/* Left: Image collage */}
            <FadeUp>
              <div className="relative h-[480px]">
                <img
                  src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=600&q=80"
                  alt="Silver PG building"
                  className="absolute top-0 left-0 w-[70%] h-[65%] object-cover rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.12)]"
                />
                <img
                  src="https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=400&q=80"
                  alt="Room interior"
                  className="absolute bottom-0 right-0 w-[55%] h-[50%] object-cover rounded-3xl shadow-[0_20px_50px_rgba(109,40,217,0.15)] border-4 border-white"
                />
                {/* Floating badge */}
                <div className="absolute top-[58%] left-[12%] bg-white rounded-2xl px-5 py-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.12)] border border-purple-50 z-10">
                  <div className="flex items-center gap-2">
                    <Star size={16} className="text-amber-400 fill-amber-400" />
                    <span className="text-sm font-black text-zinc-800">4.7 Rating</span>
                  </div>
                  <p className="text-[10px] text-zinc-400 font-medium mt-0.5">200+ happy residents</p>
                </div>
              </div>
            </FadeUp>

            {/* Right: Story text */}
            <FadeUp delay={0.15}>
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-purple-500 mb-3">
                  Who We Are
                </p>
                <h2 className="text-4xl font-display font-bold text-[#1a0b2e] leading-tight mb-6">
                  Born from a Simple Dream
                </h2>
                <div className="space-y-4 text-sm text-zinc-500 font-medium leading-relaxed">
                  <p>
                    Founded in 2021, Silver Homebase PG began with a singular mission: to provide a secure, sophisticated, and truly homely sanctuary for women in Pune. Recognizing a need for high-end executive living, we started with a boutique facility and a focus on uncompromising quality.
                  </p>
                  <p>
                    What began as a 100-room property has rapidly evolved. By 2025, we expanded our footprint to over 280+ designer rooms, creating a thriving community of professionals and students.
                  </p>
                  <p>
                   With 300+ five-star reviews across Google and major platforms, Silver Homebase has earned its place as the No. 1 Executive Girls PG in Pune and the PCMC area. We don't just provide accommodation; we shape the lifestyle of the modern woman.
                  </p>
                </div>

              </div>
            </FadeUp>
          </div>
        </div>
      </section>

      {/* ── VALUES ── */}
      <section className="py-24 bg-[#FAF9F6]">
        <div className="mx-auto max-w-7xl px-6">
          <FadeUp>
            <div className="text-center mb-14">
              <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-purple-500 mb-3">What Drives Us</p>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-[#1a0b2e]">Our Core Values</h2>
            </div>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <FadeUp key={i} delay={i * 0.1}>
                <div className="group bg-white rounded-2xl p-7 border border-purple-50 shadow-[0_2px_16px_rgba(0,0,0,0.04)] hover:shadow-[0_12px_40px_rgba(109,40,217,0.1)] hover:-translate-y-1.5 transition-all duration-300 h-full">
                  <div className={`w-11 h-11 rounded-xl border flex items-center justify-center mb-5 transition-all duration-300 group-hover:text-white ${v.color}`}>
                    <v.icon size={20} strokeWidth={1.8} />
                  </div>
                  <h3 className="font-display font-bold text-[#1a0b2e] text-lg mb-2">{v.title}</h3>
                  <p className="text-xs text-zinc-400 font-medium leading-relaxed">{v.description}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ── */}
      <section className="py-24 bg-white">
        <div className="mx-auto max-w-4xl px-6">
          <FadeUp>
            <div className="text-center mb-16">
              <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-purple-500 mb-3">Our Journey</p>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-[#1a0b2e]">How We Grew</h2>
            </div>
          </FadeUp>
          <div className="relative">
            <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-purple-200 via-purple-300 to-purple-100 hidden md:block" />
            <div className="flex flex-col gap-10">
              {milestones.map((m, i) => (
                <FadeUp key={i} delay={i * 0.1}>
                  <div className={`flex flex-col md:flex-row items-center gap-6 md:gap-10 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}>
                    <div className={`flex-1 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                      <div className="bg-white border border-purple-100 rounded-2xl p-6 shadow-[0_2px_16px_rgba(0,0,0,0.05)] hover:border-purple-300 transition-colors duration-300">
                        <h3 className="font-display font-bold text-[#1a0b2e] text-lg mb-1">{m.title}</h3>
                        <p className="text-xs text-zinc-400 font-medium leading-relaxed">{m.desc}</p>
                      </div>
                    </div>
                    <div className="flex-shrink-0 z-10">
                      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-purple-600 to-purple-800 text-white flex items-center justify-center shadow-[0_4px_20px_rgba(109,40,217,0.35)]">
                        <span className="text-xs font-black">{m.year}</span>
                      </div>
                    </div>
                    <div className="flex-1 hidden md:block" />
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>
      
      {/* ── OUR PROMISE ── */}
      <section className="py-24 bg-[#0a0014] relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(168,85,247,1) 1px, transparent 1px)`,
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-700/20 rounded-full blur-[100px] pointer-events-none" />
        <div className="relative mx-auto max-w-4xl px-6">
          <FadeUp>
            <div className="text-center mb-12">
              <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-purple-400 mb-3">Our Commitment</p>
              <h2 className="text-4xl md:text-5xl font-display font-bold text-white">The Silver Promise</h2>
              <p className="mt-4 text-sm text-purple-200/50 font-medium max-w-md mx-auto">
                Every resident at Silver Homebase deserves the very best. Here's what we guarantee.
              </p>
            </div>
          </FadeUp>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {promises.map((promise, i) => (
              <FadeUp key={i} delay={i * 0.08}>
                <div className="flex items-start gap-3 bg-white/5 border border-white/8 rounded-xl px-5 py-4 hover:border-purple-500/30 hover:bg-white/8 transition-all duration-300">
                  <CheckCircle size={16} className="text-purple-400 flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-purple-100/70 font-medium leading-snug">{promise}</p>
                </div>
              </FadeUp>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="py-20 bg-[#FAF9F6]">
        <div className="mx-auto max-w-2xl px-6 text-center">
          <FadeUp>
            <h2 className="text-3xl md:text-4xl font-display font-bold text-[#1a0b2e] mb-4">
              Ready to Join Our Community?
            </h2>
            <p className="text-sm text-zinc-400 font-medium mb-8 leading-relaxed">
              Schedule a visit today and see why hundreds of girls call Silver Homebase their home in Pune.
            </p>
            
          </FadeUp>
        </div>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-purple-800 text-white px-8 py-4 rounded-xl font-bold text-sm hover:shadow-[0_8px_30px_rgba(109,40,217,0.35)] hover:scale-105 transition-all duration-200"
              >
                Book a Visit
                <ArrowRight size={15} />
              </Link></div>
      </section>

    </main>
  );
}