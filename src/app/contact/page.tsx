"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Phone, Mail, MapPin, Clock, Send, CheckCircle } from "lucide-react";
import { siteConfig } from "@/config/site";

const contactInfo = [
  {
    icon: Phone,
    title: "Phone",
    value: siteConfig.contact.phone,
    sub: "Call or WhatsApp anytime",
    href: `tel:${siteConfig.contact.phone}`,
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
  const formRef = useRef(null);
  const infoRef = useRef(null);
  const formInView = useInView(formRef, { once: true, margin: "-60px" });
  const infoInView = useInView(infoRef, { once: true, margin: "-60px" });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    visitDate: "",
    roomType: "",
    budget: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500)); // simulate API call
    setLoading(false);
    setSubmitted(true);
  };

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

      {/* Main Content */}
      <section className="pb-28 mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">

          {/* ── Left: Form ── */}
          <motion.div
            ref={formRef}
            initial={{ opacity: 0, x: -40 }}
            animate={formInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="bg-white rounded-3xl p-8 shadow-[0_4px_30px_rgba(0,0,0,0.07)] border border-purple-50"
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, ease: "backOut" }}
                className="flex flex-col items-center justify-center py-16 text-center gap-4"
              >
                <div className="w-16 h-16 rounded-full bg-green-50 border border-green-100 flex items-center justify-center">
                  <CheckCircle className="text-green-500" size={32} />
                </div>
                <h3 className="text-2xl font-display font-bold text-[#1a0b2e]">Message Sent!</h3>
                <p className="text-zinc-400 text-sm max-w-xs">
                  Thank you for reaching out. We'll get back to you within 2 hours.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: "", email: "", phone: "", visitDate: "", roomType: "", budget: "", message: "" }); }}
                  className="mt-2 text-purple-600 text-sm font-bold hover:underline"
                >
                  Send another message
                </button>
              </motion.div>
            ) : (
              <>
                <h2 className="text-2xl font-display font-bold text-[#1a0b2e] mb-6">
                  Send us a Message
                </h2>
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">

                  {/* Name */}
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your Name"
                    required
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none text-sm text-zinc-700 placeholder-zinc-400 transition-all"
                  />

                  {/* Email + Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="Email Address"
                      required
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none text-sm text-zinc-700 placeholder-zinc-400 transition-all"
                    />
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="Phone Number"
                      required
                      className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none text-sm text-zinc-700 placeholder-zinc-400 transition-all"
                    />
                  </div>

                  {/* Visit Date */}
                  <input
                    type="date"
                    name="visitDate"
                    value={form.visitDate}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none text-sm text-zinc-500 transition-all"
                  />

                  {/* Room Type */}
                  <select
                    name="roomType"
                    value={form.roomType}
                    onChange={handleChange}
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none text-sm text-zinc-500 transition-all bg-white"
                  >
                    <option value="">Select Room Type</option>
                    <option value="single">Single Occupancy</option>
                    <option value="double">Double Sharing</option>
                    <option value="triple">Triple Sharing</option>
                  </select>

                  {/* Budget */}
                  <input
                    type="text"
                    name="budget"
                    value={form.budget}
                    onChange={handleChange}
                    placeholder="Monthly Budget (e.g. ₹10,000 – ₹15,000)"
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none text-sm text-zinc-700 placeholder-zinc-400 transition-all"
                  />

                  {/* Message */}
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Additional Notes (preferences, questions, etc.)"
                    rows={4}
                    className="w-full px-4 py-3.5 rounded-xl border border-gray-200 focus:border-purple-400 focus:ring-2 focus:ring-purple-100 outline-none text-sm text-zinc-700 placeholder-zinc-400 transition-all resize-none"
                  />

                  {/* Submit */}
                  <motion.button
                    type="submit"
                    disabled={loading}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-purple-600 to-purple-800 hover:from-purple-500 hover:to-purple-700 text-white py-4 rounded-xl font-bold text-sm transition-all shadow-[0_4px_20px_rgba(109,40,217,0.3)] disabled:opacity-70"
                  >
                    {loading ? (
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    ) : (
                      <>
                        <Send size={16} />
                        Send Message
                      </>
                    )}
                  </motion.button>
                </form>
              </>
            )}
          </motion.div>

          {/* ── Right: Info + Map ── */}
          <div ref={infoRef} className="flex flex-col gap-5">

            {/* Info Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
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
                  {/* Icon */}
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
                    <p className="text-sm font-bold text-[#1a0b2e] leading-snug">{item.value}</p>
                  )}

                  <p className="text-xs text-zinc-400 font-medium mt-1">{item.sub}</p>
                </motion.div>
              ))}
            </div>

            {/* Google Map */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={infoInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.45, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl overflow-hidden border border-purple-100 shadow-[0_4px_24px_rgba(0,0,0,0.07)]"
              style={{ height: "280px" }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2880.4204249463696!2d73.79551907372256!3d18.597692266816754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2b970776abb35%3A0x113a7cc6a77b2bd6!2sSilver%20Homebase%20Executive%20Girls%20PG!5e1!3m2!1sen!2sin!4v1772003113213!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Silver PG Location"
              />
            </motion.div>

          </div>
        </div>
      </section>
    </main>
  );
}