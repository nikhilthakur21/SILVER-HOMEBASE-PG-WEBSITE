"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    value: siteConfig.contact.phone,
    sub: "Call or WhatsApp anytime",
  },
  {
    icon: Mail,
    title: "Email",
    value: siteConfig.contact.email,
    sub: "We reply within 2 hours",
    href: `mailto:${siteConfig.contact.email}`,
  },
  {
    icon: MapPin,
    title: "Address",
    value: siteConfig.contact.address,
    sub: "Come visit us anytime",
    href: siteConfig.contact.mapLink,
  },
  {
    icon: Clock,
    title: "Working Hours",
    value: "Mon – Sun: 9:00 AM – 9:00 PM",
    sub: "We're available every day",
    href: null,
  },
];

export default function ContactPage() {
  const infoRef = useRef(null);
  const infoInView = useInView(infoRef, { once: true, margin: "-60px" });

  return (
    <main className="min-h-screen bg-[#FAF9F6]">

      {/* Hero Header */}
      <section className="relative pt-36 pb-20 text-center overflow-hidden">
        <div className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage: `radial-gradient(circle, rgba(109,40,217,1) 1px, transparent 1px)`,
            backgroundSize: "36px 36px",
          }}
        />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-purple-100/40 rounded-full blur-[100px] pointer-events-none" />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto max-w-2xl px-6"
        >
          <p className="text-[11px] font-bold uppercase tracking-[0.35em] text-purple-500 mb-3">
            Get In Touch
          </p>
          <h1 className="text-5xl md:text-6xl font-display font-bold text-[#1a0b2e] leading-tight mb-5">
            Contact Us
          </h1>
          <p className="text-base text-zinc-400 font-medium leading-relaxed">
            Ready to experience comfortable living? Get in touch to schedule a visit or book your room at Silver Homebase PG.
          </p>
        </motion.div>
      </section>

      {/* Contact Info + Map */}
      <section className="pb-28 mx-auto max-w-5xl px-6" ref={infoRef}>

        {/* Info Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-10">
          {contactInfo.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={infoInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                delay: index * 0.1,
                duration: 0.6,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group bg-white rounded-2xl p-5 border border-purple-50 shadow-[0_2px_16px_rgba(0,0,0,0.05)] hover:border-purple-200 hover:shadow-[0_8px_30px_rgba(109,40,217,0.1)] transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-purple-50 border border-purple-100 flex items-center justify-center text-purple-600 group-hover:bg-purple-600 group-hover:text-white group-hover:border-purple-600 transition-all duration-300 mb-4">
                <item.icon size={18} strokeWidth={1.8} />
              </div>

              <p className="text-[11px] font-bold uppercase tracking-widest text-purple-500 mb-1">
                {item.title}
              </p>

              {item.href ? (
                <a
                  href={item.href}
                  target={item.href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer"
                  className="text-sm font-bold text-[#1a0b2e] hover:text-purple-600 transition-colors leading-snug block"
                >
                  {item.value}
                </a>
              ) : (
                <p className="text-sm font-bold text-[#1a0b2e] leading-snug">
                  {item.value}
                </p>
              )}

              <p className="text-xs text-zinc-400 font-medium mt-1">
                {item.sub}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Google Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={infoInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.4, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="rounded-2xl overflow-hidden border border-purple-100 shadow-[0_4px_24px_rgba(0,0,0,0.07)]"
          style={{ height: "320px" }}
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2880.420424946367!2d73.79551907372256!3d18.597692266816754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b970776abb35%3A0x113a7cc6a77b2bd6!2sSilver%20Homebase%20Executive%20Girls%20PG!5e1!3m2!1sen!2sin!4v1772010561829!5m2!1sen!2sin"
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            title="Silver PG Location"
          />
        </motion.div>

      </section>
    </main>
  );
}