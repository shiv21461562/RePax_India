
"use client";

import { motion } from "framer-motion";

export default function SponsorHero() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-[#174d6d] pt-36 pb-24">
        {/* Grid Background */}
        <div
          className="absolute inset-0 opacity-[0.06]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)
            `,
            backgroundSize: "70px 70px",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-6 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center rounded-full border border-white/10 bg-white/10 px-6 py-2 text-xs font-semibold tracking-[0.2em] text-white backdrop-blur-xl"
          >
            SPONSORS & PARTNERS
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="mx-auto mt-7 max-w-4xl text-center font-serif text-2xl font-bold leading-[1.15] tracking-tight sm:text-3xl md:text-4xl lg:text-5xl"
          >
            <span className="block text-white">
              Partner with India's Premier
            </span>

            <span className="mt-1 block text-orange-400">
              Renewable Energy Conference
            </span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18 }}
            className="mt-6 text-2xl font-semibold leading-relaxed text-white md:text-3xl"
          >
            Showcase Your Brand.
            <br />
            <span className="text-orange-300">
              Connect with Industry Leaders.
            </span>
            <br />
            Drive Business Growth.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="mx-auto mt-8 max-w-4xl text-lg leading-9 text-slate-300"
          >
            RE-PAX India offers a unique opportunity for organizations to
            position themselves at the forefront of India's rapidly growing
            renewable energy sector. As a sponsor or partner, your brand will
            gain direct exposure to senior decision-makers, government
            representatives, investors, developers, EPC contractors,
            manufacturers, technology providers, and industry influencers from
            across the country.
          </motion.p>
        </div>
      </section>
    </>
  );
}
