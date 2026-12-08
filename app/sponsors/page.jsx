
"use client";

import { motion } from "framer-motion";
import {
  Eye,
  Trophy,
  Rocket,
  Users,
  Target,
  Handshake,
  Landmark,
  HeartHandshake,
  Lightbulb,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

import SponsorHero from "@/components/sponsors/SponsorHero";
import SponsorAudience from "@/components/sponsors/SponsorAudience";
import SponsorPackages from "@/components/sponsors/SponsorPackages";
import SponsorOpportunities from "@/components/sponsors/SponsorOpportunities";
import SponsorAdvantages from "@/components/sponsors/SponsorAdvantages";
import SponsorPartners from "@/components/sponsors/SponsorPartners";

// SPONSOR BENEFITS DATA
const sponsorBenefits = [
  {
    title: "Increase Brand Visibility",
    description: "Put your brand in the spotlight across the renewable energy industry.",
    icon: Eye,
  },
  {
    title: "Industry Leadership",
    description: "Position your company as a trusted leader in the clean energy sector.",
    icon: Trophy,
  },
  {
    title: "Launch New Products",
    description: "Introduce your latest products, services and innovations.",
    icon: Rocket,
  },
  {
    title: "Connect with Decision-Makers",
    description: "Build valuable connections with influential industry professionals.",
    icon: Users,
  },
  {
    title: "Generate Business Leads",
    description: "Discover new opportunities and connect with potential customers.",
    icon: Target,
  },
  {
    title: "Strategic Partnerships",
    description: "Create meaningful collaborations and long-term business relationships.",
    icon: Handshake,
  },
  {
    title: "Government Engagement",
    description: "Interact with policymakers and key government representatives.",
    icon: Landmark,
  },
  {
    title: "Customer Relationships",
    description: "Strengthen existing relationships and build lasting trust.",
    icon: HeartHandshake,
  },
  {
    title: "Showcase Innovation",
    description: "Present your technology and solutions to a focused industry audience.",
    icon: Lightbulb,
  },
  {
    title: "Corporate Reputation",
    description: "Enhance brand credibility and establish a strong market presence.",
    icon: ShieldCheck,
  },
];

// SPONSOR BENEFITS COMPONENT
function SponsorBenefitsSection() {
  return (
    <section className="relative overflow-hidden bg-white px-5 py-20 sm:px-8 lg:py-24">

      <div className="pointer-events-none absolute -left-40 top-20 h-80 w-80 rounded-full bg-cyan-100/60 blur-[100px]" />
      <div className="pointer-events-none absolute -right-40 bottom-10 h-80 w-80 rounded-full bg-blue-100/60 blur-[100px]" />

      <div className="relative mx-auto max-w-7xl">

        {/* HEADING */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto mb-14 max-w-4xl text-center"
        >
          <div className="mb-5 flex items-center justify-center gap-4">
            <span className="h-[2px] w-12 bg-red-500" />
            <span className="text-xs font-bold uppercase tracking-[0.22em] text-red-500 sm:text-sm">
              Why Sponsor
            </span>
            <span className="h-[2px] w-12 bg-red-500" />
          </div>

          <h2 className="text-3xl font-bold leading-tight text-slate-900 sm:text-4xl md:text-5xl">
            Why Sponsor
            <span className="mt-2 block text-[#174d6d]">
              RE-PAX India 2026?
            </span>
          </h2>

          <div className="mx-auto mt-5 h-1 w-24 rounded-full bg-gradient-to-r from-cyan-400 to-[#174d6d]" />

          <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-600">
            Sponsoring RE-PAX India places your brand at the center of India's
            fastest-growing renewable energy ecosystem. Build strategic
            partnerships, engage with key decision-makers, generate quality
            business leads, and position your organization as an industry
            leader among professionals, investors, policymakers and innovators.
          </p>
        </motion.div>

        {/* BENEFIT CARDS */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">

          {sponsorBenefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <motion.div
                key={benefit.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 5) * 0.07,
                }}
                className="group relative h-full transition-transform duration-300 hover:-translate-y-2 hover:scale-[1.04] motion-reduce:transform-none"
              >
                <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-br from-cyan-400 via-blue-500 to-[#174d6d] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                <div className="relative flex min-h-[255px] h-full flex-col overflow-hidden rounded-2xl border border-[#28516b] bg-gradient-to-br from-[#193b50] via-[#102b3d] to-[#071927] p-5 shadow-lg transition-all duration-300 group-hover:border-cyan-300 group-hover:shadow-2xl group-hover:shadow-[#174d6d]/25">

                  <div className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-cyan-400/0 blur-3xl transition-all duration-500 group-hover:bg-cyan-400/20" />

                  <span className="absolute right-4 top-3 text-4xl font-black text-white/[0.05]">
                    {String(index + 1).padStart(2, "0")}
                  </span>

                  <div className="relative mb-5 flex h-12 w-12 items-center justify-center rounded-xl border border-cyan-300/20 bg-cyan-300/10 text-cyan-300 transition-all duration-300 group-hover:rotate-[-8deg] group-hover:bg-cyan-300 group-hover:text-[#071927]">
                    <Icon size={23} strokeWidth={1.8} />
                  </div>

                  <h3 className="relative text-[15px] font-bold leading-6 text-white transition-colors group-hover:text-cyan-300">
                    {benefit.title}
                  </h3>

                  <p className="relative mt-3 flex-1 text-xs leading-[1.8] text-slate-300/75 group-hover:text-white/90">
                    {benefit.description}
                  </p>

                  <div className="relative mt-5 flex items-center justify-between border-t border-white/10 pt-3">
                    <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-cyan-300/70">
                      RE-PAX INDIA 2026
                    </span>
                    <ArrowUpRight
                      size={17}
                      className="text-cyan-300/60 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </div>

                </div>
              </motion.div>
            );
          })}

        </div>

        {/* BOTTOM TEXT */}
        <div className="mt-12 flex flex-wrap items-center justify-center gap-3 text-center">
          <span className="text-sm font-semibold text-[#174d6d]">Connect.</span>
          <span className="h-1 w-1 rounded-full bg-cyan-500" />
          <span className="text-sm font-semibold text-[#174d6d]">Collaborate.</span>
          <span className="h-1 w-1 rounded-full bg-cyan-500" />
          <span className="text-sm font-semibold text-[#174d6d]">Innovate.</span>
          <span className="h-1 w-1 rounded-full bg-cyan-500" />
          <span className="text-sm font-bold text-cyan-600">
            Grow with RE-PAX India.
          </span>
        </div>

      </div>
    </section>
  );
}

// PAGE DATA
const brandingOptions = [
  "Conference Bags",
  "Lanyards & Badges",
  "Registration Desk Branding",
  "Stage Backdrop",
  "Digital Screen Ads",
  "Venue Banners & Standees",
  "Networking Lounge Branding",
];










// SPONSORS PAGE
export default function SponsorsPage() {
  return (
    <main className="min-h-screen bg-[#f8fafc] text-slate-900">
      <SponsorHero />

      <SponsorBenefitsSection />

      <SponsorAudience />

      <SponsorPackages />

      <SponsorOpportunities brandingOptions={brandingOptions} />

      <SponsorAdvantages />

      <SponsorPartners />
    </main>
  );
}
