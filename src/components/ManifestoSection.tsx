"use client";

import { motion } from "framer-motion";

export default function ManifestoSection() {
  return (
    <section className="relative py-24 md:py-40 px-6 organic-bg">
      {/* Small badge/icon */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="flex justify-center mb-12"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full border border-kyro-light/30 flex items-center justify-center">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              className="w-5 h-5 text-kyro-light/60"
            >
              <path
                d="M12 2L2 7l10 5 10-5-10-5z"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M2 17l10 5 10-5"
                stroke="currentColor"
                strokeWidth="2"
              />
              <path
                d="M2 12l10 5 10-5"
                stroke="currentColor"
                strokeWidth="2"
              />
            </svg>
          </div>
          <span className="text-xs uppercase tracking-widest text-kyro-light/50">
            Designed in the USA
          </span>
        </div>
      </motion.div>

      {/* Large manifesto text - Lando style */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl mx-auto text-center"
      >
        <h2 className="text-4xl md:text-6xl lg:text-7xl font-[var(--font-playfair)] leading-tight tracking-tight text-kyro-light">
          <span className="text-kyro-green italic">Redefining</span> control,{" "}
          <br className="hidden md:block" />
          fighting for <span className="text-kyro-green italic">power</span>,{" "}
          <br className="hidden md:block" />
          bringing it all in all ways.{" "}
          <br className="hidden md:block" />
          Defining a <span className="text-kyro-green italic">legacy</span>{" "}
          <br className="hidden md:block" />
          on and off the court.
        </h2>
      </motion.div>
    </section>
  );
}
