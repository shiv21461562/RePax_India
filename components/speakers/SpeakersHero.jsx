
"use client";

import { motion } from "framer-motion";

export default function SpeakersHero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-[#0b2033]">
      {/* Hero Background Image */}
      <div
        className="absolute left-0 right-0 top-20 bottom-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: "url('/speaker/heroBG.png')",
        }}
      />

      {/* Soft overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#071a2b]/90 via-[#071a2b]/65 to-transparent" />

      {/* Bottom soft darkening */}
      <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#071a2b]/50 to-transparent" />

      {/* Content */}
      <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 py-24 sm:px-8 lg:px-10">
        <div className="w-full max-w-3xl">
          {/* Main Animation */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            {/* Badge */}
            <motion.span
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="
                inline-flex
                items-center
                rounded-full
                border border-white/20
                bg-white/10
                px-5 py-2.5
                text-[11px]
                font-semibold
                uppercase
                tracking-[2.5px]
                text-white
                backdrop-blur-md
              "
            >
              RE-PAX INDIA CONFERENCE
            </motion.span>

            {/* Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="
                mt-7
                max-w-3xl
                font-serif
                text-3xl
                font-bold
                leading-[1.08]
                tracking-tight
                text-white
                sm:text-3xl
                md:text-4xl
                lg:text-5xl
              "
            >
              Meet the Visionaries
              <span className="block text-orange-400">
                Shaping the Future
              </span>
              <span className="block">of Renewable Energy</span>
            </motion.h1>

            {/* Orange Line */}
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: 110, opacity: 1 }}
              transition={{
                delay: 0.6,
                duration: 0.7,
                ease: "easeOut",
              }}
              className="mt-7 h-1 rounded-full bg-orange-400"
            />

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7, duration: 0.7 }}
              className="
                mt-7
                max-w-2xl
                text-[16px]
                leading-7
                text-slate-200
                sm:text-[17px]
                sm:leading-8
              "
            >
              The RE-PAX India Conference brings together some of the most
              respected voices in the renewable energy industry. Our speakers
              include government officials, policy experts, CEOs, founders,
              technology pioneers, investors, researchers and sustainability
              leaders driving India's clean energy future.
            </motion.p>

            {/* Tags */}
            <motion.div
              initial="hidden"
              animate="show"
              variants={{
                hidden: {},
                show: {
                  transition: {
                    staggerChildren: 0.12,
                    delayChildren: 0.85,
                  },
                },
              }}
              className="
                mt-9
                flex
                max-w-3xl
                flex-wrap
                gap-3
              "
            >
              {[
                "🏛 Government Leaders",
                "⚡ Industry Experts",
                "💼 Investors",
                "🌱 Sustainability Leaders",
              ].map((item) => (
                <motion.div
                  key={item}
                  variants={{
                    hidden: {
                      opacity: 0,
                      y: 20,
                    },
                    show: {
                      opacity: 1,
                      y: 0,
                    },
                  }}
                  whileHover={{
                    scale: 1.04,
                    y: -3,
                  }}
                  transition={{
                    duration: 0.2,
                  }}
                  className="
                    rounded-full
                    border border-white/20
                    bg-white/10
                    px-4 py-2.5
                    text-sm
                    font-medium
                    text-white
                    backdrop-blur-md
                    transition-all
                    hover:border-orange-400/60
                    hover:bg-orange-400/10
                  "
                >
                  {item}
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
