"use client";

import Link from "next/link";
import { Phone, Mail, MapPin, ArrowUpRight } from "lucide-react";
import { siteConfig } from "@/config/site";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-[#0a0a0b] text-zinc-400 pt-10 pb-5 overflow-hidden">
      {/* Decorative Glow Elements */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          
          {/* Brand Section */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h3 className="text-3xl font-black tracking-tighter text-white">
                SILVER <span className="text-purple-500">HOMEBASE</span>
              </h3>
              <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-zinc-500 mt-2">
                Executive Girls PG • Pune
              </p>
            </div>
            
            <p className="text-base leading-relaxed text-zinc-400 max-w-sm">
              {siteConfig.tagline}. We redefine urban living with a blend of luxury, safety, and community.
            </p>
          </div>

          {/* Links Sections */}
          <div className="lg:col-span-3 space-y-6">
            <h4 className="text-white font-bold text-xs uppercase tracking-widest border-l-2 border-purple-500 pl-3">
              Navigation
            </h4>
            <ul className="grid grid-cols-1 gap-4">
              {siteConfig.nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group flex items-center gap-3 text-zinc-400 hover:text-white transition-all duration-300"
                  >
                    <span className="h-[1px] w-0 bg-purple-500 group-hover:w-4 transition-all duration-300" />
                    <span className="text-sm font-medium">{item.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section - Fixed Alignment */}
          <div className="lg:col-span-4 space-y-6">
            <h4 className="text-white font-bold text-xs uppercase tracking-widest border-l-2 border-purple-500 pl-3">
              Get In Touch
            </h4>
            
            <div className="space-y-5">
              {/* Address */}
              <div className="flex items-start gap-4 group">
                <div className="mt-1 p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-colors duration-300">
                  <MapPin size={16} />
                </div>
                <div className="flex-1">
                  <p className="text-xs font-bold text-zinc-500 uppercase tracking-tighter mb-1">Office Location</p>
                  <p className="text-sm leading-snug text-zinc-300">{siteConfig.contact.address}</p>
                </div>
              </div>

              {/* Phone */}
              <a 
                href={`tel:${siteConfig.contact.phone}`}
                className="flex items-center gap-4 group"
              >
                <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-colors duration-300">
                  <Phone size={16} />
                </div>
                <div className="flex-1 flex items-center justify-between">
                  <span className="text-sm font-medium text-zinc-300 group-hover:text-white">{siteConfig.contact.phone}</span>
                  <ArrowUpRight size={14} className="text-zinc-600 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                </div>
              </a>

              {/* Email */}
              <a 
                href={`mailto:${siteConfig.contact.email}`}
                className="flex items-center gap-4 group"
              >
                <div className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 text-purple-500 group-hover:bg-purple-500 group-hover:text-white transition-colors duration-300">
                  <Mail size={16} />
                </div>
                <div className="flex-1 flex items-center justify-between">
                  <span className="text-sm font-medium text-zinc-300 group-hover:text-white">{siteConfig.contact.email}</span>
                  <ArrowUpRight size={14} className="text-zinc-600 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1 transition-all duration-300" />
                </div>
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-zinc-800 to-transparent mb-8" />

        {/* Footer Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-[10px] uppercase tracking-widest font-bold text-zinc-600">
            © {currentYear} Silver Homebase • Executive Living
          </p>
          
          <div className="flex gap-8 text-[10px] uppercase tracking-widest font-bold">
            <Link href="/privacy" className="text-zinc-500 hover:text-purple-500 transition-colors">Privacy Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}