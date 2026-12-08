
"use client";

import { motion } from "framer-motion";
import {
  Check,
  ArrowUpRight,
  Crown,
  Award,
  Star,
  Medal,
  Handshake,
} from "lucide-react";
import Link from "next/link";

const sponsorshipPackages = [
  {
    tier: "Title Sponsor",
    subtitle: "The Ultimate Brand Partnership",
    description:
      "Become the headline sponsor of RE-PAX India with maximum visibility across event branding, media campaigns and networking platforms.",
    icon: Crown,
    featured: true,
    benefits: [
      "Exclusive Title Recognition",
      "Premium Logo Placement",
      "Opening Ceremony Recognition",
      "Keynote Speaking Opportunity",
      "Exhibition Space",
      "VIP Delegate Passes",
      "Award Presentation",
      "Media Interviews",
      "Website Feature",
      "Social Media Promotion",
      "Venue Branding",
    ],
  },
  {
    tier: "Platinum Sponsor",
    subtitle: "Premium Brand Presence",
    description:
      "Position your organization among the leading renewable energy companies at RE-PAX India.",
    icon: Award,
    benefits: [
      "Premium Branding",
      "Stage Visibility",
      "Speaker Opportunity",
      "Exhibition Booth",
      "Delegate Passes",
      "Website Listing",
      "Networking Access",
      "Digital Promotion",
    ],
  },
  {
    tier: "Gold Sponsor",
    subtitle: "Grow Your Industry Presence",
    description:
      "Enhance your market presence and connect directly with industry professionals.",
    icon: Star,
    benefits: [
      "Event Branding",
      "Exhibition Booth",
      "Logo Placement",
      "Delegate Passes",
      "Digital Promotion",
      "Networking Opportunities",
    ],
  },
  {
    tier: "Silver Sponsor",
    subtitle: "Build Meaningful Connections",
    description:
      "Increase your visibility while engaging with a targeted renewable energy audience.",
    icon: Medal,
    benefits: [
      "Branding Opportunities",
      "Exhibition Space",
      "Website Recognition",
      "Delegate Passes",
      "Marketing Promotion",
    ],
  },
  {
    tier: "Associate Sponsor",
    subtitle: "Be Part of the Movement",
    description:
      "Build your presence within India's growing renewable energy industry.",
    icon: Handshake,
    benefits: [
      "Brand Recognition",
      "Event Branding",
      "Delegate Passes",
      "Website Listing",
    ],
  },
];

export default function SponsorPackages() {
  return (
    <section className="relative overflow-hidden bg-[#071522] px-5 py-16 sm:px-8 sm:py-20">

      {/* Background Effects */}
      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-[#174d6d]/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-80 w-80 rounded-full bg-blue-500/10 blur-[120px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-12 max-w-2xl text-center"
        >
          <div className="mb-4 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-amber-400" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-amber-400">
              Sponsorship Opportunities
            </span>
            <span className="h-px w-10 bg-amber-400" />
          </div>

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl md:text-5xl">
            Choose Your Partnership
            <span className="mt-1 block text-[#58b5db]">
              Opportunity
            </span>
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
            Partner with RE-PAX India and showcase your brand to the
            leaders shaping the future of renewable energy.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">

          {sponsorshipPackages.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.tier}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.08,
                }}
                className={`group relative flex flex-col overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-2 ${
                  item.featured
                    ? "border-amber-400/60 bg-gradient-to-b from-[#19384b] to-[#0b1c2a] shadow-[0_0_30px_rgba(245,158,11,0.10)]"
                    : "border-white/10 bg-gradient-to-b from-[#142b3b] to-[#0b1c29] hover:border-[#58b5db]/50 hover:shadow-[0_15px_35px_rgba(0,0,0,0.3)]"
                }`}
              >

                {/* Top Accent */}
                <div
                  className={`absolute left-0 top-0 h-[3px] w-full ${
                    item.featured
                      ? "bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-500"
                      : "bg-gradient-to-r from-[#174d6d] to-[#58b5db]"
                  }`}
                />

                {/* Premium Label */}
                {item.featured && (
                  <div className="absolute right-0 top-0 rounded-bl-xl bg-amber-400 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-widest text-[#071522]">
                    Premium
                  </div>
                )}

                {/* Icon */}
                <div
                  className={`mb-5 flex h-11 w-11 items-center justify-center rounded-xl ${
                    item.featured
                      ? "bg-amber-400/15 text-amber-400"
                      : "bg-[#58b5db]/10 text-[#58b5db]"
                  }`}
                >
                  <Icon size={23} strokeWidth={1.8} />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold leading-tight text-white">
                  {item.tier}
                </h3>

                <p
                  className={`mt-2 text-xs font-semibold ${
                    item.featured ? "text-amber-400" : "text-[#58b5db]"
                  }`}
                >
                  {item.subtitle}
                </p>

                <p className="mt-3 min-h-[76px] text-xs leading-[1.7] text-slate-400">
                  {item.description}
                </p>

                {/* Divider */}
                <div className="my-4 h-px bg-white/10" />

                {/* Benefits */}
                <h4 className="mb-4 text-[10px] font-bold uppercase tracking-[0.15em] text-slate-300">
                  Sponsorship Benefits
                </h4>

                <ul className="flex-1 space-y-2.5">
                  {item.benefits.map((benefit, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-[11px] leading-4 text-slate-300"
                    >
                      <Check
                        size={14}
                        className={`mt-0.5 shrink-0 ${
                          item.featured
                            ? "text-amber-400"
                            : "text-[#58b5db]"
                        }`}
                        strokeWidth={2.5}
                      />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>

                {/* Button */}
                <Link
                  href="/contact"
                  className={`mt-6 flex w-full items-center justify-center gap-2 rounded-lg px-3 py-3 text-xs font-bold transition-all duration-300 ${
                    item.featured
                      ? "bg-amber-400 text-[#071522] hover:bg-amber-300"
                      : "border border-[#58b5db]/40 bg-[#58b5db]/10 text-white hover:border-[#58b5db] hover:bg-[#58b5db] hover:text-[#071522]"
                  }`}
                >
                  Enquire Now
                  <ArrowUpRight size={15} />
                </Link>

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}
