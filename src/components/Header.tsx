"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, ShoppingBag, ArrowRight } from "lucide-react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 z-50 px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-baseline gap-1 group">
          <span className="text-2xl font-black tracking-wider text-kyro-light font-[var(--font-playfair)]">
            KYRO
          </span>
          <span className="text-kyro-pink font-black text-lg italic">
            CR01
          </span>
        </Link>

        {/* Center - subtle tagline on desktop */}
        <div className="hidden md:block">
          <span className="text-xs uppercase tracking-[0.3em] text-kyro-light/40">
            Engineered Performance
          </span>
        </div>

        {/* Right side controls */}
        <div className="flex items-center gap-3">
          <Link
            href="#store"
            className="flex items-center gap-2 bg-kyro-green text-kyro-black px-5 py-2.5 font-bold text-sm tracking-wide hover:bg-kyro-green/90 transition-colors"
          >
            <ShoppingBag size={16} />
            STORE
          </Link>
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="w-12 h-12 flex items-center justify-center border border-kyro-light/20 hover:border-kyro-green transition-colors"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMenuOpen ? (
              <X size={20} className="text-kyro-light" />
            ) : (
              <Menu size={20} className="text-kyro-light" />
            )}
          </button>
        </div>
      </header>

      {/* Full-screen Navigation Menu */}
      <div
        className={`fixed inset-0 z-40 bg-kyro-black transition-transform duration-500 ease-out ${
          isMenuOpen ? "translate-y-0" : "-translate-y-full"
        }`}
      >
        <div className="h-full flex flex-col items-center justify-center gap-8">
          {[
            { label: "Home", href: "/" },
            { label: "Products", href: "#products" },
            { label: "Technology", href: "#technology" },
            { label: "Gallery", href: "#gallery" },
            { label: "Store", href: "#store", accent: true },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={() => setIsMenuOpen(false)}
              className={`text-4xl md:text-6xl font-bold tracking-wider hover:text-kyro-green transition-colors ${
                item.accent ? "text-kyro-green" : "text-kyro-light"
              }`}
            >
              {item.label}
            </Link>
          ))}

          <div className="mt-12 flex gap-8">
            {["Instagram", "TikTok", "YouTube"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-sm uppercase tracking-wider text-kyro-light/50 hover:text-kyro-green transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
