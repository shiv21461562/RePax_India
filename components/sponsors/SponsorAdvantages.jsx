
"use client";

import { motion } from "framer-motion";

export default function SponsorAdvantages() {
  return (
    <>
      {/* WHY LEADING BRANDS CHOOSE RE-PAX */}
      <section className="py-24 bg-slate-50">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16 text-center"
          >
            <div className="flex items-center justify-center gap-5">
              <span className="h-[2px] w-12 bg-red-500 sm:w-20" />

              <span
                className="
                  font-poppins
                  text-xs
                  sm:text-sm
                  md:text-base
                  font-medium
                  uppercase
                  tracking-[0.18em]
                  text-red-500
                  text-center
                  whitespace-nowrap
                "
              >
                WHY LEADING BRANDS CHOOSE RE-PAX
              </span>

              <span className="h-[2px] w-12 bg-red-500 sm:w-20" />
            </div>

            <h2
              className="
                mt-5
                font-serif
                text-2xl
                sm:text-3xl
                md:text-4xl
                font-bold
                leading-tight
                tracking-tight
                text-slate-900
              "
            >
              Why Leading Brands Choose RE-PAX
            </h2>

            <p className="mx-auto mt-5 max-w-3xl text-lg leading-8 text-slate-600">
              Organizations choose RE-PAX India because it delivers measurable
              business value, strategic networking opportunities and unmatched
              industry exposure.
            </p>
          </motion.div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "Direct Access to Decision Makers",
                desc: "Meet policymakers, CXOs, investors and renewable energy leaders under one roof.",
              },
              {
                title: "Business Networking",
                desc: "Build valuable partnerships with EPC companies, manufacturers and technology providers.",
              },
              {
                title: "Targeted Industry Audience",
                desc: "Engage directly with professionals actively seeking renewable energy solutions.",
              },
              {
                title: "Enhanced Brand Visibility",
                desc: "Increase brand awareness before thousands of qualified industry professionals.",
              },
              {
                title: "Strong Media Presence",
                desc: "Receive extensive visibility through Renewable Mirror and industry media channels.",
              },
              {
                title: "Excellent ROI",
                desc: "Generate qualified leads, business opportunities and long-term partnerships.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -8 }}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[28px]
                  bg-[#1F5678]
                  p-8
                  shadow-xl
                  transition-all
                  duration-300
                  hover:-translate-y-2
                  hover:shadow-[0_20px_45px_rgba(31,86,120,0.35)]
                "
              >
                <div className="mb-6 h-1 w-14 rounded-full bg-orange-500 transition-all duration-300 group-hover:w-24" />

                <h3 className="text-2xl font-bold leading-tight text-white">
                  {item.title}
                </h3>

                <p className="mt-5 leading-8 text-slate-300">
                  {item.desc}
                </p>

                <div className="mt-8 flex items-center gap-2 font-semibold text-orange-400">
                  <span>Discover More</span>

                  <span className="transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </div>

                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-orange-500/10 opacity-0 blur-3xl transition-all duration-500 group-hover:opacity-100" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
