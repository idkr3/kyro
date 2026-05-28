"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function StoreSection() {
  return (
    <section id="store" className="relative py-16 md:py-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-kyro-black via-background to-background" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="flex items-center gap-3">
              <Image
                src="/images/paddle-detail.png"
                alt="KYRO"
                width={40}
                height={40}
                className="w-10 h-10 object-contain"
              />
              <span className="text-xs uppercase tracking-widest text-kyro-light/50">
                KYRO STORE
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-kyro-light leading-tight">
              USA PICKLEBALL
              <br />
              <span className="text-kyro-green">APPROVED</span>
            </h2>

            <p className="text-kyro-light/70 max-w-md">
              Get your hands on tournament-legal paddles engineered for performance. Premium T700 carbon fiber construction, optimized sweet spot, and ProSpin texture.
            </p>

            <a
              href="#"
              className="inline-flex items-center gap-3 bg-kyro-green text-kyro-black px-8 py-4 font-bold tracking-wide hover:bg-kyro-green/90 transition-colors"
            >
              Visit the store
              <ArrowRight size={18} />
            </a>
          </motion.div>

          {/* Product showcase */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="relative"
          >
            {/* Large product image */}
            <div className="relative aspect-square">
              <Image
                src="/images/paddle-showcase.png"
                alt="KYRO CR01 Series"
                fill
                className="object-contain"
              />
            </div>

            {/* Price badge */}
            <div className="absolute top-4 right-4 bg-kyro-green text-kyro-black px-4 py-2 font-bold">
              FROM $199
            </div>
          </motion.div>
        </div>

        {/* Product cards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          {[
            { name: "CR01 Paddle", price: "$199" },
            { name: "Pro Bundle", price: "$349" },
            { name: "Grip Tape Pack", price: "$24" },
            { name: "Paddle Cover", price: "$39" },
          ].map((product) => (
            <div
              key={product.name}
              className="bg-kyro-light/5 border border-kyro-light/10 p-4 hover:border-kyro-green/50 transition-colors group cursor-pointer"
            >
              <div className="aspect-square relative mb-4 overflow-hidden">
                <Image
                  src="/images/paddle-detail.png"
                  alt={product.name}
                  fill
                  className="object-contain p-4 group-hover:scale-105 transition-transform"
                />
              </div>
              <h4 className="font-medium text-kyro-light">{product.name}</h4>
              <p className="text-kyro-green font-bold">{product.price}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
