"use client";

import { motion } from "framer-motion";
import Link from "next/link";

const partnershipCategories = [
  "Solar Manufacturers",
  "Wind Energy Companies",
  "EPC Contractors",
  "Battery & Storage Providers",
  "Green Hydrogen Companies",
  "Industry Associations",
  "Media Partners",
  "Technology Providers",
];

export default function SponsorPartners() {
  return (
    <>
      {/* PARTNERSHIP CATEGORIES */}
      <section className="relative overflow-hidden bg-[#1a4e6e] py-20 sm:py-28">
        {/* Soft background glow */}
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-40 -right-32 h-[28rem] w-[28rem] rounded-full bg-sky-300/10 blur-[120px]"
        />

        <div className="relative mx-auto max-w-7xl px-6">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="flex items-center justify-center gap-4">
              <span className="h-px w-12 bg-orange-500 sm:w-20" />
              <span className="text-xs font-semibold uppercase tracking-[0.2em] text-white/80">
                Our Partners
              </span>
              <span className="h-px w-12 bg-orange-500 sm:w-20" />
            </div>

            <p className="mt-5 font-serif text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Partnership Categories
            </p>

            <p className="mx-auto mt-4 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
              Collaborating with organizations and industry leaders to
              accelerate India's renewable energy ecosystem.
            </p>
          </motion.div>

          {/* White panel holding all categories */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mx-auto mt-14 max-w-5xl rounded-3xl bg-white p-4 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.45)] sm:p-6"
          >
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {partnershipCategories.map((category, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: (index % 4) * 0.06 }}
                  className="group relative flex items-center gap-4 overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-300 hover:bg-white hover:shadow-lg hover:shadow-[#1a4e6e]/10"
                >
                  {/* Left accent bar */}
                  <span className="absolute left-0 top-0 h-full w-1 origin-top scale-y-0 bg-orange-500 transition-transform duration-300 group-hover:scale-y-100" />

                  {/* Icon */}
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#1a4e6e]/10 transition-colors duration-300 group-hover:bg-[#1a4e6e]">
                    <span className="h-2.5 w-2.5 rounded-full bg-orange-500 transition-colors duration-300 group-hover:bg-white" />
                  </div>

                  {/* Name */}
                  <h3 className="flex-1 text-base font-semibold leading-snug text-[#163e59] sm:text-[17px]">
                    {category}
                  </h3>

                  {/* Arrow */}
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-slate-400 ring-1 ring-slate-200 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-orange-500 group-hover:text-white group-hover:ring-orange-500">
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Bottom accent */}
          <div className="mx-auto mt-12 h-1 w-16 rounded-full bg-orange-500" />
        </div>
      </section>

      {/* CTA - Become a Sponsor */}
      <section className="bg-slate-50 px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <div className="relative overflow-hidden rounded-3xl bg-[#174d6d] px-6 py-12 text-center shadow-lg sm:px-12 sm:py-14">
            {/* Circular Background Design */}
            <div className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border border-white/10 sm:-right-10 sm:-top-40 sm:h-[440px] sm:w-[440px]">
              <div className="absolute inset-8 rounded-full border border-white/10" />
              <div className="absolute inset-16 rounded-full border border-white/10" />
              <div className="absolute inset-24 rounded-full border border-orange-300/20" />
              <div className="absolute right-16 top-20 h-5 w-5 rounded-full bg-orange-400" />
            </div>

            <div className="relative z-10 mx-auto max-w-3xl">
              {/* Label */}
              <div className="mb-4 flex items-center justify-center gap-3">
                <span className="h-[2px] w-8 bg-orange-400" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-orange-300">
                  RE-PAX INDIA 2026
                </span>
                <span className="h-[2px] w-8 bg-orange-400" />
              </div>

              {/* Heading */}
              <h2 className="font-serif text-3xl font-bold leading-tight text-white sm:text-4xl">
                Become a Sponsor.
                <span className="block text-orange-400">Shape the Future.</span>
              </h2>

              {/* Description */}
              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                Showcase your brand, connect with industry leaders and unlock
                meaningful business opportunities at India's renewable energy
                platform.
              </p>

              {/* Buttons */}
              <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-lg bg-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
                >
                  Become a Sponsor <span>→</span>
                </Link>

                <a
                  href="/brochure/RE-PAX%20%40.pdf"
                  download
                  className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-[#174d6d]"
                >
                  Download Brochure
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}