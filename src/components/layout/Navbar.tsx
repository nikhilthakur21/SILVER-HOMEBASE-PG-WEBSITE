"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-purple-100 shadow-sm">

      <div className="mx-auto max-w-7xl px-6 md:px-20  lg:md:px-20 h-20 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="flex flex-col leading-none">
          <span className="text-lg font-extrabold tracking-wider text-purple-900">
            SILVER HOMEBASE
          </span>
          <span className="text-[10px] font-semibold text-purple-800 uppercase tracking-[0.3em] mt-1">
            Executive Girls PG
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-8">
          {siteConfig.nav.map((item) => {
            const isActive = pathname === item.href;
            const isContact = item.label.toLowerCase() === "contact";

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "relative text-[14px] font-semibold transition-colors duration-200",
                  isContact
                    ? "px-5 py-2 bg-purple-600 text-white rounded-full hover:bg-purple-700 shadow-md shadow-purple-300/40"
                    : isActive
                    ? "text-purple-700"
                    : "text-gray-600 hover:text-purple-600"
                )}
              >
                {item.label}

                {/* Underline indicator for active */}
                {!isContact && isActive && (
                  <span className="absolute -bottom-2 left-0 right-0 h-[2px] bg-purple-600 rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="lg:hidden p-2 text-purple-700"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={cn(
          "lg:hidden bg-white border-t border-purple-100 transition-all duration-300 overflow-hidden shadow-lg shadow-purple-100/40",
          isOpen ? "max-h-96 py-4" : "max-h-0"
        )}
      >
        <div className="px-6 flex flex-col gap-2">
          {siteConfig.nav.map((item) => {
            const isActive = pathname === item.href;
            const isContact = item.label.toLowerCase() === "contact";

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "text-base font-semibold px-4 py-3 rounded-lg text-center",
                  isContact
                    ? "bg-purple-600 text-white mt-2 shadow-md shadow-purple-300/40"
                    : isActive
                    ? "bg-purple-50 text-purple-700"
                    : "text-gray-700 hover:bg-purple-50 hover:text-purple-600"
                )}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
      </div>
    </header>
  );
}