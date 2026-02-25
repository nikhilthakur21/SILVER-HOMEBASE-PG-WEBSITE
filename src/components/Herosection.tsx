"use client";

import React from "react";
import Image from "next/image";
import { ArrowRight, ShieldCheck, Star } from "lucide-react";
import { cn } from "@/lib/utils";
import StatsSection from "./StatsSection";

export default function Hero() {
  const residents = [
    "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=150&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=150&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=150&auto=format&fit=crop",
  ];

  return (
    <>
      <section className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center bg-white mt-1 lg:mt-20 md:mt-10">
        <div className="mx-auto max-w-6xl w-full px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-32 lg:pt-20 flex-grow">
          {/* --- LEFT CONTENT --- */}
          <div className="relative z-10 space-y-8 order-2 lg:order-1">
            <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#2e1065] border border-purple-900 animate-fade-in shadow-xl">
              <ShieldCheck className="w-4 h-4 text-purple-300" />
              <span className="text-xs font-black uppercase tracking-[0.2em] text-purple-50">
                Premium Executive Living
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-5xl md:text-7xl font-sans font-black tracking-tighter text-zinc-900 leading-[0.95]">
                Experience Luxury <br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-500">
                  Living in Pune
                </span>
              </h1>
              <p className="max-w-lg text-lg text-zinc-500 font-medium leading-relaxed font-sans">
                Experience the pinnacle of co-living. Silver Homebase offers
                executive-grade security, designer interiors, and a community
                built specifically for the modern woman.
              </p>
            </div>

            <div className="flex flex-wrap gap-4 pt-4">
              <button className="group relative px-8 py-4 bg-purple-700 text-white font-bold rounded-2xl overflow-hidden transition-all hover:scale-105 active:scale-95 shadow-lg shadow-purple-200">
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative flex items-center gap-2 font-sans uppercase text-sm tracking-wider">
                  Explore <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>

          {/* --- RIGHT CONTENT --- */}
          <div className="relative order-1 lg:order-2 flex justify-center items-center">
            <div className="relative w-full aspect-[4/5] max-w-md rounded-[3rem] overflow-hidden border border-zinc-100 shadow-2xl group">
              <img
                src="/SilverPg1.avif"
                alt="Luxury Executive Room"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-900/40 via-transparent to-transparent opacity-60" />
            </div>

            {/* Floating Top Rated Card */}
            <div className="absolute -left-6 bottom-20 bg-white/95 backdrop-blur-xl p-4 rounded-2xl border border-zinc-100 shadow-2xl hidden md:block">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-purple-700 rounded-xl">
                  <Star className="w-5 h-5 text-white fill-white" />
                </div>
                <div>
                  <div className="text-xs font-black text-zinc-900 uppercase tracking-tighter">
                    Top Rated
                  </div>
                  <div className="text-[10px] text-purple-700 font-bold">
                    In Local Area
                  </div>
                </div>
              </div>
            </div>

            {/* Resident Avatars */}
            <div className="absolute -right-12 top-20 bg-white/95 backdrop-blur-xl p-6 rounded-[2rem] border border-zinc-100 shadow-2xl hidden md:block">
              <div className="space-y-1">
                <div className="flex -space-x-3">
                  {residents.map((url, i) => (
                    <div
                      key={i}
                      className="w-11 h-11 rounded-full border-2 border-white bg-zinc-100 overflow-hidden shadow-sm"
                    >
                      <img
                        src={url}
                        alt="resident"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ))}
                </div>
                <div className="text-[11px] text-zinc-800 font-black uppercase tracking-widest font-sans">
                  200+ Active Residents
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
