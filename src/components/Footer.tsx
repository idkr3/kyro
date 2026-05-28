"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-kyro-green pt-16 pb-8">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-3 gap-12 items-start">
          {/* Navigation */}
          <div>
            <p className="text-xs uppercase tracking-widest text-kyro-black/50 mb-4">
              PAGES
            </p>
            <nav className="space-y-2">
              {["Home", "Products", "Technology", "Gallery", "Store"].map((link) => (
                <Link
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="block text-lg font-bold text-kyro-black hover:text-kyro-black/70 transition-colors"
                >
                  {link}
                </Link>
              ))}
            </nav>
          </div>

          {/* Center - Large tagline with signature */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            {/* Signature */}
            <svg
              className="w-32 h-16 mx-auto mb-4"
              viewBox="0 0 150 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M20,45 Q35,15 55,30 Q75,45 70,35 Q65,25 85,20 Q105,15 120,40"
                stroke="#101B20"
                strokeWidth="3"
                strokeLinecap="round"
                fill="none"
              />
            </svg>

            <h2 className="text-3xl md:text-4xl font-bold text-kyro-black leading-tight">
              ALWAYS BRINGING
              <br />
              THE <span className="text-kyro-pink">FIGHT</span>.
            </h2>

            {/* Paddle image */}
            <div className="relative w-48 h-64 mx-auto mt-8">
              <Image
                src="/images/paddle-detail.png"
                alt="KYRO CR01"
                fill
                className="object-contain"
              />
            </div>
          </motion.div>

          {/* Social links */}
          <div className="text-right">
            <p className="text-xs uppercase tracking-widest text-kyro-black/50 mb-4">
              FOLLOW ON
            </p>
            <nav className="space-y-2">
              {["TikTok", "Instagram", "YouTube", "Twitter"].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="block text-lg font-bold text-kyro-black hover:text-kyro-black/70 transition-colors"
                >
                  {social}
                </a>
              ))}
            </nav>
          </div>
        </div>

        {/* Partner logos */}
        <div className="mt-16 pt-8 border-t border-kyro-black/10">
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16 opacity-60">
            {["USA PICKLEBALL", "TORAY CARBON", "PRO TOUR", "CERTIFIED"].map((partner) => (
              <span
                key={partner}
                className="text-kyro-black font-bold text-sm tracking-wider"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>

        {/* Business enquiries */}
        <div className="mt-12 text-center">
          <a
            href="mailto:hello@kyro.com"
            className="inline-flex items-center gap-2 bg-kyro-black text-kyro-green px-6 py-3 font-bold text-sm tracking-wide hover:bg-kyro-black/90 transition-colors"
          >
            BUSINESS ENQUIRIES
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-8 border-t border-kyro-black/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-kyro-black/60">
          <p>2026 KYRO. All rights reserved</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-kyro-black transition-colors">
              PRIVACY POLICY
            </a>
            <a href="#" className="hover:text-kyro-black transition-colors">
              TERMS
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
