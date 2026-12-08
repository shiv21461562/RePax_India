
"use client";

import { motion } from "framer-motion";

export default function SponsorOpportunities({ brandingOptions }) {
  return (
    <>
      {/* EXHIBITION & BRANDING */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="grid gap-12 lg:grid-cols-2">
            {/* Exhibition */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-8"
            >
              <div className="flex items-center justify-start gap-5 max-sm:justify-center">
                <span className="h-[2px] w-12 bg-red-500 sm:w-20" />
                <span className="whitespace-nowrap font-poppins text-xs font-medium uppercase tracking-[0.18em] text-red-500 sm:text-sm md:text-base">
                  EXHIBITION
                </span>
                <span className="h-[2px] w-12 bg-red-500 sm:w-20" />
              </div>

              <h3 className="mt-4 font-serif text-xl font-bold leading-tight tracking-tight text-slate-900 sm:text-2xl">
                Exhibition Opportunities
              </h3>

              <p className="mt-3 text-slate-600">
                Showcase your latest products, technologies, and solutions to a
                highly engaged audience of renewable energy professionals. The
                exhibition area is designed to encourage interaction between
                exhibitors and visitors, helping companies generate quality
                leads and establish valuable business relationships.
              </p>

              <h4 className="mt-6 font-semibold text-slate-900">
                Why Exhibit?
              </h4>

              <div className="mt-3 grid grid-cols-2 gap-2">
                {[
                  "Launch New Products",
                  "Meet Qualified Buyers",
                  "Generate Business Leads",
                  "Demonstrate Live Solutions",
                  "Strengthen Brand Presence",
                  "Connect with Distributors",
                  "Expand into New Markets",
                  "Build Customer Relationships",
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-sm text-slate-600"
                  >
                    <span className="text-[#174d6d]">✓</span>
                    {item}
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Branding */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="rounded-2xl border border-slate-200 bg-slate-50 p-8"
            >
              <div className="flex items-center justify-start gap-5 max-sm:justify-center">
                <span className="h-[2px] w-12 bg-red-500 sm:w-20" />
                <span className="whitespace-nowrap font-poppins text-xs font-medium uppercase tracking-[0.18em] text-red-500 sm:text-sm md:text-base">
                  BRANDING
                </span>
                <span className="h-[2px] w-12 bg-red-500 sm:w-20" />
              </div>

              <h3 className="mt-4 font-serif text-xl font-bold leading-tight tracking-tight text-slate-900 sm:text-2xl">
                Branding Opportunities
              </h3>

              <p className="mt-3 text-slate-600">
                In addition to sponsorship packages, RE-PAX India offers
                multiple branding options to maximize your visibility throughout
                the event.
              </p>

              <h4 className="mt-6 font-semibold text-slate-900">
                Available Branding Options:
              </h4>

              <div className="mt-3 grid grid-cols-1 gap-1.5">
                {brandingOptions.map((option, idx) => (
                  <div
                    key={idx}
                    className="flex items-center gap-2 text-sm text-slate-600"
                  >
                    <span className="text-orange-500">◆</span>
                    {option}
                  </div>
                ))}
              </div>

              <p className="mt-4 text-sm italic text-slate-500">
                Customized branding solutions are also available to meet your
                marketing objectives.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* BENEFITS BEYOND EVENT */}
      <section className="bg-[#174d6d] py-24">
        <div className="mx-auto max-w-7xl px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <div className="flex items-center justify-center gap-5">
              <span className="h-[2px] w-12 bg-red-500 sm:w-20" />
              <span className="whitespace-nowrap text-center font-poppins text-xs font-medium uppercase tracking-[0.18em] text-white sm:text-sm md:text-base">
                BEYOND THE EVENT
              </span>
              <span className="h-[2px] w-12 bg-red-500 sm:w-20" />
            </div>

            <h2 className="mt-5 font-serif text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl md:text-4xl">
              Benefits Beyond the Event
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-lg text-slate-300">
              Your partnership with RE-PAX India extends beyond the conference
              day. Sponsors benefit from:
            </p>

            <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-orange-400" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4"
          >
            {[
              "Pre-Event Marketing Campaigns",
              "Social Media Promotions",
              "Email Marketing Campaigns",
              "Website Exposure",
              "Media Coverage",
              "Post-Event Reports",
              "Photo & Video Highlights",
              "Long-Term Brand Association",
              "Industry Recognition",
            ].map((item, index) => (
              <div
                key={index}
                className="rounded-xl border border-white/10 bg-white/5 p-4 text-white backdrop-blur-sm transition-all hover:bg-white/10"
              >
                <span className="text-sm">{item}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </section>
    </>
  );
}
