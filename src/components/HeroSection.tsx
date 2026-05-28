"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden organic-bg">
      {/* Background organic shapes */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {/* Animated organic blob shapes */}
        <svg
          className="absolute top-0 left-0 w-full h-full opacity-30"
          viewBox="0 0 1440 900"
          fill="none"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M-50,200 Q200,100 400,200 T800,180 T1200,250 T1500,150"
            stroke="#4a5a47"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M-100,400 Q150,300 350,400 T700,350 T1100,450 T1540,350"
            stroke="#4a5a47"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M-50,600 Q200,500 450,600 T850,550 T1250,650 T1500,550"
            stroke="#4a5a47"
            strokeWidth="2"
            fill="none"
          />
          <path
            d="M0,800 Q300,700 500,800 T900,750 T1440,850"
            stroke="#4a5a47"
            strokeWidth="2"
            fill="none"
          />
        </svg>
      </div>

      {/* Large signature/brand element */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 flex flex-col items-center pt-24"
      >
        {/* Signature SVG - like Lando's */}
        <svg
          className="w-[300px] md:w-[500px] h-auto mb-8"
          viewBox="0 0 400 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M30,120 Q40,40 80,50 Q120,60 100,100 Q80,140 120,130 Q160,120 150,80 Q140,40 180,50 Q220,60 200,100"
            stroke="#44D62C"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M220,50 Q250,30 280,60 Q310,90 340,60 Q370,30 380,80"
            stroke="#44D62C"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
        </svg>

        {/* Next Event Badge - like "Next Race" */}
        <div className="border border-kyro-light/30 px-6 py-4 mb-8">
          <p className="text-xs uppercase tracking-widest text-kyro-light/50 mb-1">
            Now Available
          </p>
          <p className="text-xl font-bold text-kyro-light">
            CR01 <span className="text-kyro-pink">Series</span>
          </p>
          <p className="text-xs uppercase tracking-widest text-kyro-light/50 mt-2">
            USA Pickleball Approved
          </p>
        </div>
      </motion.div>

      {/* Centered Hero Paddle Image */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="relative z-10 w-[280px] md:w-[400px] aspect-[1/2] mb-8"
      >
        <Image
          src="/images/paddle-detail.png"
          alt="KYRO CR01 Paddle"
          fill
          className="object-contain drop-shadow-2xl"
          priority
        />
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2 text-kyro-light/40">
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <div className="w-px h-8 bg-gradient-to-b from-kyro-light/40 to-transparent" />
        </div>
      </motion.div>
    </section>
  );
}
