
"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export default function AgendaCTA() {
  return (
    <section className="bg-slate-50 py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-6">

        <div className="relative overflow-hidden rounded-[28px] bg-[#174d6d] px-7 py-10 md:px-12 md:py-11 shadow-[0_20px_50px_rgba(15,23,42,0.12)]">

   

          {/* Grid Background */}
          <div
            className="absolute inset-0 opacity-[0.05]"
            style={{
              backgroundImage: `
                linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px),
                linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)
              `,
              backgroundSize: "60px 60px",
            }}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col items-center justify-between gap-8 text-center md:flex-row md:text-left">

            {/* Left Content */}
            <div className="max-w-3xl">


              <p className="mt-4 font-serif text-2xl font-bold leading-tight text-white sm:text-3xl md:text-4xl">
                Ready To Experience{" "}
                <span className="text-orange-400">
                  RE PAX 2026?
                </span>
              </p>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300 md:text-base">
                Join industry leaders, investors, policymakers and innovators
                for a transformative renewable energy summit.
              </p>

            </div>

            {/* Right Button */}
            <div className="shrink-0">

              <Link href="/contact">
                <motion.span
                  whileHover={{
                    scale: 1.05,
                    y: -3,
                  }}
                  whileTap={{
                    scale: 0.96,
                  }}
                  className="inline-flex items-center justify-center gap-3 rounded-4xl bg-white px-8 py-4 text-sm font-bold text-[#174d6d] shadow-lg transition-all duration-300 hover:bg-orange-400 hover:text-white"
                >
                  Contact Us

                  <span className="text-lg">→</span>
                </motion.span>
              </Link>

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
