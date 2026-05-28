"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const galleryItems = [
  {
    src: "/images/paddle-detail.png",
    caption: "Original Green/Pink",
    size: "large",
  },
  {
    quote: "It doesn&apos;t matter where you start, it&apos;s how you dominate from there.",
    isQuote: true,
  },
  {
    src: "/images/paddle-specs.png",
    caption: "Technical Specs",
    size: "medium",
  },
  {
    src: "/images/paddle-showcase.png",
    caption: "CR01 Series Lineup",
    size: "large",
  },
  {
    src: "/images/production-files.png",
    caption: "Production Quality",
    size: "medium",
  },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="relative py-16 md:py-24 px-6 bg-kyro-light organic-bg">
      <div className="max-w-7xl mx-auto">
        {/* Bento grid layout */}
        <div className="grid grid-cols-12 gap-4 md:gap-6">
          {/* First row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="col-span-12 md:col-span-5 relative"
          >
            <span className="text-xs uppercase tracking-widest text-kyro-black/50 mb-2 block">
              Original, 2026
            </span>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="/images/paddle-detail.png"
                alt="KYRO CR01 Original Green/Pink"
                fill
                className="object-contain bg-kyro-black/5"
              />
            </div>
          </motion.div>

          {/* Quote box */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="col-span-12 md:col-span-7 flex flex-col justify-center px-8 py-12"
          >
            <p className="text-2xl md:text-3xl font-[var(--font-playfair)] italic text-kyro-black/80 leading-relaxed">
              It doesn&apos;t matter where you <strong className="text-kyro-black">start</strong>, it&apos;s <strong className="text-kyro-black">how</strong> you dominate from there.
            </p>
            {/* Signature */}
            <svg
              className="w-24 h-12 mt-6"
              viewBox="0 0 100 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10,30 Q20,10 35,20 Q50,30 45,25 Q40,20 55,15 Q70,10 80,25"
                stroke="#44D62C"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </motion.div>

          {/* Second row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="col-span-12 md:col-span-8 relative"
          >
            <span className="text-xs uppercase tracking-widest text-kyro-black/50 mb-2 block">
              CR01 Series Lineup
            </span>
            <div className="relative aspect-[16/10] overflow-hidden">
              <Image
                src="/images/paddle-showcase.png"
                alt="KYRO CR01 Series Color Showcase"
                fill
                className="object-cover bg-kyro-black"
              />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="col-span-12 md:col-span-4 relative"
          >
            <span className="text-xs uppercase tracking-widest text-kyro-black/50 mb-2 block">
              Technical Details
            </span>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src="/images/paddle-specs.png"
                alt="KYRO CR01 Specifications"
                fill
                className="object-cover bg-kyro-black"
              />
            </div>
          </motion.div>

          {/* Third row - full width production */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="col-span-12 relative"
          >
            <span className="text-xs uppercase tracking-widest text-kyro-black/50 mb-2 block">
              Production Quality
            </span>
            <div className="relative aspect-[21/9] overflow-hidden">
              <Image
                src="/images/production-files.png"
                alt="KYRO Production Files"
                fill
                className="object-cover bg-kyro-black"
              />
            </div>
          </motion.div>

          {/* Quote row */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5 }}
            className="col-span-12 py-12 text-center"
          >
            <p className="text-xl md:text-2xl font-[var(--font-playfair)] italic text-kyro-black/70 max-w-3xl mx-auto">
              Since we started engineering paddles, we&apos;ve worked tirelessly to perfect the balance of power and control.
            </p>
            <svg
              className="w-20 h-10 mt-6 mx-auto"
              viewBox="0 0 100 40"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M10,30 Q20,10 35,20 Q50,30 45,25 Q40,20 55,15 Q70,10 80,25"
                stroke="#44D62C"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
              />
            </svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
