"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const paddles = [
  {
    name: "Original",
    variant: "Green/Pink",
    year: "2026",
    color: "#44D62C",
  },
  {
    name: "Stealth",
    variant: "Black",
    year: "2026",
    color: "#333333",
  },
  {
    name: "Crimson",
    variant: "Red",
    year: "2026",
    color: "#DC2626",
  },
  {
    name: "Arctic",
    variant: "White",
    year: "2026",
    color: "#F5F5F5",
  },
  {
    name: "Electric",
    variant: "Cyan",
    year: "2026",
    color: "#06B6D4",
  },
  {
    name: "Neon Burst",
    variant: "Green/Yellow",
    year: "2026",
    color: "#FACC15",
  },
];

export default function PaddlesSection() {
  return (
    <section id="products" className="relative py-16 md:py-24 bg-kyro-black">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header - Lando style */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-kyro-light">
            PADDLES
          </h2>
          <h2 className="text-5xl md:text-7xl font-bold text-kyro-green">
            HALL OF FAME
          </h2>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-kyro-light/70 max-w-2xl mb-12"
        >
          From the iconic Original Green/Pink to bold new colorways, KYRO has always been passionate about designing innovative and tournament-ready paddles.
        </motion.p>

        {/* Paddle grid - horizontal scroll carousel on mobile */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {paddles.map((paddle, index) => (
            <motion.div
              key={paddle.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-kyro-dark/50 border border-kyro-light/10 overflow-hidden hover:border-kyro-green/50 transition-colors"
            >
              {/* Paddle image placeholder with color accent */}
              <div className="relative aspect-[3/4] overflow-hidden">
                <div
                  className="absolute inset-0 opacity-20"
                  style={{ backgroundColor: paddle.color }}
                />
                <Image
                  src="/images/paddle-detail.png"
                  alt={`KYRO ${paddle.name} ${paddle.variant}`}
                  fill
                  className="object-contain p-4 group-hover:scale-105 transition-transform duration-500"
                />
                {/* Accent line */}
                <div
                  className="absolute bottom-0 left-0 w-full h-1"
                  style={{ backgroundColor: paddle.color }}
                />
              </div>

              {/* Info */}
              <div className="p-4 flex items-end justify-between">
                <div>
                  <h3 className="font-bold text-kyro-light">{paddle.name}</h3>
                  <p
                    className="text-sm font-medium"
                    style={{ color: paddle.color }}
                  >
                    {paddle.variant}
                  </p>
                </div>
                <span className="text-kyro-green text-sm font-medium">
                  {paddle.year}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-kyro-light/60 mb-4">
            See all colorways and customization options
          </p>
          <a
            href="#store"
            className="inline-flex items-center gap-2 bg-kyro-green text-kyro-black px-8 py-3 font-bold tracking-wide hover:bg-kyro-green/90 transition-colors"
          >
            VIEW ALL PADDLES
            <svg
              className="w-4 h-4"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M6 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
