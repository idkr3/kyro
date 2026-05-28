"use client";

import { motion } from "framer-motion";

const specs = [
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2L2 7l10 5 10-5-10-5z" />
        <path d="M2 17l10 5 10-5" />
        <path d="M2 12l10 5 10-5" />
      </svg>
    ),
    label: "T700 RAW CARBON",
    description: "Premium carbon fiber face",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" />
        <path d="M12 6v6l4 2" />
      </svg>
    ),
    label: "16MM CORE",
    description: "Polypropylene honeycomb",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
        <path d="M8 12h8" />
        <path d="M12 8v8" />
      </svg>
    ),
    label: "PROSPIN TEXTURE",
    description: "Maximum ball grip",
  },
  {
    icon: (
      <svg viewBox="0 0 24 24" className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5">
        <path d="M9 12l2 2 4-4" />
        <circle cx="12" cy="12" r="10" />
      </svg>
    ),
    label: "USA APPROVED",
    description: "Tournament legal",
  },
];

export default function TechnologySection() {
  return (
    <section id="technology" className="relative py-16 md:py-24 organic-bg">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-bold text-kyro-light mb-4">
            PARTNERS
          </h2>
          <h2 className="text-4xl md:text-6xl font-bold text-kyro-green">
            & TECHNOLOGY
          </h2>
          <p className="text-kyro-light/60 max-w-2xl mx-auto mt-6">
            KYRO partners with industry-leading manufacturers who share our passion for performance across materials and engineering.
          </p>
        </motion.div>

        {/* Specs grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {specs.map((spec, index) => (
            <motion.div
              key={spec.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center group"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full border border-kyro-light/20 flex items-center justify-center text-kyro-light/60 group-hover:border-kyro-green group-hover:text-kyro-green transition-colors">
                {spec.icon}
              </div>
              <h3 className="font-bold text-kyro-light text-sm tracking-wider mb-1">
                {spec.label}
              </h3>
              <p className="text-kyro-light/50 text-xs">
                {spec.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Partner logos placeholder */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-20 flex flex-wrap items-center justify-center gap-12 opacity-40"
        >
          {["TORAY", "USA PICKLEBALL", "PRO TOUR", "CARBON TECH"].map((partner) => (
            <span
              key={partner}
              className="text-kyro-light font-bold text-lg tracking-wider"
            >
              {partner}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
