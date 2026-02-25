"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        isScrolled
          ? "bg-white border-b border-gray-100 shadow-sm py-3"
          : "bg-transparent py-5"
      )}
    >
      <div className="mx-auto max-w-7xl px-6 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none">
          <span className={cn(
            "text-base font-black tracking-widest leading-none transition-colors duration-300",
            isScrolled ? "text-zinc-800" : "text-zinc-800"
          )}>
            SILVER HOMEBASE
          </span>
          <span className="text-[10px] font-bold text-purple-600 uppercase tracking-[0.2em] mt-1">
            Executive Girls PG
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1 rounded-2xl p-1">
          {siteConfig.nav.map((item) => {
            const isContact = item.label.toLowerCase() === "contact";
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "px-6 py-2 rounded-xl text-[14px] font-bold transition-all duration-200",
                  isContact
                    ? "bg-zinc-800 text-white hover:bg-zinc-900 ml-2"
                    : pathname === item.href
                    ? "bg-purple-600 text-white"
                    : "text-zinc-600 hover:text-purple-600 hover:bg-purple-50"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile hamburger */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 rounded-xl text-zinc-800"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "absolute top-full left-0 right-0 bg-white border-b border-gray-100 shadow-lg px-6 py-4 flex flex-col gap-2 lg:hidden transition-all duration-300",
          isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"
        )}
      >
        {siteConfig.nav.map((item) => {
          const isContact = item.label.toLowerCase() === "contact";
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                "text-base font-bold px-4 py-3 rounded-xl transition-all text-center",
                isContact
                  ? "bg-zinc-800 text-white mt-1"
                  : pathname === item.href
                  ? "bg-purple-600 text-white"
                  : "text-zinc-700 hover:bg-purple-50 hover:text-purple-600"
              )}
            >
              {item.label}
            </Link>
          );
        })}
      </div>
    </header>
  );
}