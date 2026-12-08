
"use client";

import { motion } from "framer-motion";

// ATTENDEE PROFILES
const attendeeProfiles = [
  "Solar Manufacturers",
  "Module & Cell Manufacturers",
  "Battery Manufacturers",
  "Energy Storage Companies",
  "EPC Contractors",
  "Renewable Energy Developers",
  "Government Departments",
  "Public Sector Undertakings (PSUs)",
  "Independent Power Producers (IPPs)",
  "Utilities & DISCOMs",
  "OEMs",
  "Technology Providers",
  "Financial Institutions",
  "Investors",
  "Consultants",
  "Dealers & Distributors",
  "Installers",
  "Industrial & Commercial Consumers",
  "Research Institutions",
  "Industry Associations",
];

export default function SponsorAudience() {
  return (
    <>
      {/* ATTENDEE PROFILE */}
      <section className="relative overflow-hidden bg-[#174d6d] py-28">
        <div className="absolute bottom-24 right-0 opacity-20">
          <div className="grid grid-cols-6 gap-2">
            {[...Array(36)].map((_, i) => (
              <span
                key={i}
                className="h-1.5 w-1.5 rounded-full bg-cyan-300"
              />
            ))}
          </div>
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6">
          {/* Heading */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16 text-center"
          >
            <div className="flex items-center justify-center gap-5">
              <span className="h-[2px] w-12 bg-red-500 sm:w-20" />

              <span className="font-poppins whitespace-nowrap text-center text-xs font-medium uppercase tracking-[0.18em] text-white sm:text-sm md:text-base">
                Attendee Profile
              </span>

              <span className="h-[2px] w-12 bg-red-500 sm:w-20" />
            </div>

            <h2 className="mt-5 font-serif text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl">
              Who Will You Meet?
            </h2>

            <p className="mx-auto mt-6 max-w-3xl text-lg leading-9 text-slate-200">
              Your brand will engage with professionals representing every
              segment of the renewable energy industry.
            </p>

            <div className="mx-auto mt-8 h-1 w-28 rounded-full bg-orange-500" />
          </motion.div>

          {/* Attendee Profile Cards */}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {attendeeProfiles.map((profile, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.03,
                }}
                className="group cursor-pointer"
              >
                <div
                  className="
                    flex h-[76px] items-center justify-center
                    rounded-2xl border border-slate-200
                    bg-white px-5 text-center shadow-sm
                    transition-all duration-300
                    hover:-translate-y-2
                    hover:border-cyan-300
                    hover:bg-gradient-to-r
                    hover:from-[#0f4263]
                    hover:to-[#1b6a95]
                    hover:shadow-2xl
                  "
                >
                  <span className="text-[16px] font-semibold text-slate-700 transition group-hover:text-white">
                    {profile}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
