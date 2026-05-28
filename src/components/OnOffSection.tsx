"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";

export default function OnOffSection() {
  return (
    <section className="relative py-16 md:py-24 overflow-hidden">
      {/* Large background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/paddle-showcase.png"
          alt="Background"
          fill
          className="object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-background/90 to-background" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-24">
          {/* On Court */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-5xl md:text-7xl font-bold text-kyro-light">
                ON
              </h2>
              <h2 className="text-5xl md:text-7xl font-bold text-kyro-green">
                COURT
              </h2>
              <div className="w-8 h-1 bg-kyro-green mt-4" />
            </div>
            <p className="text-kyro-light/70 max-w-md">
              Most recent <strong className="text-kyro-light">tournament results</strong>, player stats and photos from courtside.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-kyro-green font-medium hover:gap-4 transition-all"
            >
              <span>View Results</span>
              <ArrowRight size={16} />
            </a>
          </motion.div>

          {/* Off Court */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="space-y-6"
          >
            <div>
              <h2 className="text-5xl md:text-7xl font-bold text-kyro-light">
                OFF
              </h2>
              <h2 className="text-5xl md:text-7xl font-bold text-kyro-light/40">
                COURT
              </h2>
            </div>
            <p className="text-kyro-light/70 max-w-md">
              <strong className="text-kyro-light">Behind the scenes</strong>, manufacturing processes and design materials for enthusiasts.
            </p>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-kyro-light/60 font-medium hover:text-kyro-green hover:gap-4 transition-all"
            >
              <span>Explore</span>
              <ArrowRight size={16} />
            </a>
          </motion.div>
        </div>

        {/* Feature images */}
        <div className="mt-16 grid md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative aspect-[4/3] overflow-hidden"
          >
            <Image
              src="/images/paddle-detail.png"
              alt="KYRO paddle on court"
              fill
              className="object-contain bg-kyro-black/50"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative aspect-[4/3] overflow-hidden"
          >
            <Image
              src="/images/paddle-specs.png"
              alt="KYRO manufacturing"
              fill
              className="object-cover bg-kyro-black"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
