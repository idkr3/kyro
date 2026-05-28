"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const socialImages = [
  "/images/paddle-detail.png",
  "/images/paddle-specs.png",
  "/images/paddle-showcase.png",
  "/images/production-files.png",
  "/images/paddle-detail.png",
];

export default function SocialsSection() {
  return (
    <section className="relative py-16 md:py-24 bg-gradient-to-b from-background to-kyro-green/20">
      <div className="max-w-7xl mx-auto px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-kyro-light">
            WHAT&apos;S UP
            <br />
            <span className="text-kyro-green">ON SOCIALS</span>
          </h2>
        </motion.div>

        {/* Tilted image carousel */}
        <div className="flex justify-center gap-4 mb-12 overflow-hidden">
          {socialImages.map((src, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50, rotate: 0 }}
              whileInView={{ 
                opacity: 1, 
                y: 0, 
                rotate: index % 2 === 0 ? -5 : 5 
              }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative w-40 md:w-56 aspect-[3/4] rounded-lg overflow-hidden flex-shrink-0 shadow-2xl"
            >
              <Image
                src={src}
                alt={`KYRO Social ${index + 1}`}
                fill
                className="object-cover"
              />
            </motion.div>
          ))}
        </div>

        {/* Social links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <p className="text-kyro-light/60 mb-6">Follow KYRO on social media</p>
          <div className="flex justify-center gap-8">
            {["TIKTOK", "INSTAGRAM", "YOUTUBE", "TWITTER"].map((social) => (
              <a
                key={social}
                href="#"
                className="text-sm font-bold tracking-wider text-kyro-light/80 hover:text-kyro-green transition-colors"
              >
                {social}
              </a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
