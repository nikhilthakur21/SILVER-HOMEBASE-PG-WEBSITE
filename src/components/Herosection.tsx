"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Lottie from "lottie-react";
import roomAnimation from "@/animations/room.json";
import { ArrowRight, ShieldCheck } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen w-full overflow-hidden flex flex-col justify-center bg-white mt-1 ">
      {/* Soft Purple Glow Top Left */}
      <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-purple-500 opacity-20 rounded-full blur-[140px]" />

      <div className="mx-auto max-w-6xl w-full px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center pt-32 lg:pt-20 flex-grow">
        {/* ================= LEFT SIDE ================= */}
        <div className="relative z-10 space-y-8 order-2 lg:order-1">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-[#2e1065] border border-purple-900 shadow-xl"
          >
            <ShieldCheck className="w-4 h-4 text-purple-300" />
            <span className="text-xs font-black uppercase tracking-[0.2em] text-purple-50">
              Premium Executive Living
            </span>
          </motion.div>

          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.7 }}
            className="space-y-4"
          >
            <h1 className="text-5xl md:text-7xl font-sans font-black tracking-tighter text-gray-8 00 leading-[0.95]">
              Experience Luxury <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-500">
                Living in Pune
              </span>
            </h1>

            <p className="max-w-lg text-lg text-zinc-500 font-medium leading-relaxed">
              Executive-grade security, designer interiors, and a warm community
              built specifically for the modern woman.
            </p>
          </motion.div>

          {/* Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="flex flex-wrap gap-4 pb-10 "
          >
            <Link href="/contact">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="group relative px-8 py-4 bg-purple-700 text-white font-bold rounded-2xl overflow-hidden shadow-lg shadow-purple-200 "
              >
                <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                <span className="relative flex items-center gap-2 font-sans uppercase text-sm tracking-wider ">
                  Explore <ArrowRight className="w-4 h-4" />
                </span>
              </motion.button>
            </Link>
          </motion.div>
        </div>

        {/* ================= RIGHT SIDE (LOTTIE) ================= */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
          className="relative order-1 lg:order-2 flex justify-center items-center"
        >
          <div className="relative w-full max-w-lg mx-auto">
            {/* Soft background glow behind animation */}
            <div className="absolute inset-0 bg-gradient-to-tr from-purple-100 to-purple-50 rounded-[40px] blur-2xl opacity-60" />

            <Lottie
              animationData={roomAnimation}
              loop={true}
              className="relative z-10"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
