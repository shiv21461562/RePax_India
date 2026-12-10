"use client";

import { motion } from "framer-motion";
import FadeUp from "@/components/FadeUp";

// ===== Speakers =====
// Photo yahan rakhein: public/agenda-speaker/
// File name = naam chhote letters mein, "Mr." ke bina. Example: rohan-luthra.jpg
// Jab tak photo nahi hogi, naam ke initials dikhenge.
const session1Speakers = [
  "Mr. Santosh Mishra",
  "Mr. Hanish Gupta",
  "Mr. Vipul Jain",
  "Mr. Arihant Raj Singh Thakur",
  "Mr. Deepak Gupta",
];

const session2Speakers = [
  "Mr. Prabhat Tiwari",
  "Mr. Ritesh Kumar Khandelwal",
  "Mr. Mushtaq Patel",
  "Mr. Niket Deshmukh",
  "Mr. Bhanu Pratap Singh",
  "Mr. Kulbir Singh",
  "Mr. Kunal Khaitan",
  "Mr. Mayank Puri",
];

// ===== Hardcoded Agenda Data (Renewable Energy Conference 2026 – Raipur) =====
const agenda = [
  {
    time: "09:30 AM - 10:30 AM",
    type: "Registration",
    title: "Registration, Welcome Tea & Coffee, Networking",
  },
  {
    time: "10:30 AM - 11:00 AM",
    type: "Inaugural Session",
    title: "Inaugural Session",
    description:
      "Welcome Address by Organizer, Lamp Lighting Ceremony, Address by Chief Guest, Special Address by Industry Leader",
  },
  {
    time: "11:00 AM - 12:00 PM",
    type: "Session 1",
    title:
      "Solar Energy – Expanding Adoption, Strengthening Manufacturing & Unlocking Investment",
    speakers: session1Speakers,
    points: [
      "PM-KUSUM & PM Surya Ghar: Policy Framework, Implementation Progress and Future Opportunities",
      "Scaling Solar Adoption Across Residential, Commercial, Industrial and Agricultural Sectors",
      "Open Access, Captive Power & C&I Renewable Energy Solutions",
      "Chhattisgarh’s Solar Energy Policy: Incentives, Regulatory Framework and Project Development Opportunities",
      "Strengthening Domestic Solar Manufacturing: Cells, Modules and Supply Chain Development",
      "Technological Advancements, Manufacturing Capabilities and India’s Global Solar Competitiveness",
      "Investment Opportunities, Project Financing and Innovative Business Models for Solar Development",
    ],
  },
  {
    time: "12:00 PM - 01:00 PM",
    type: "Session 2",
    title:
      "Energy Storage & Next-Generation Solutions – Enabling a Flexible and Reliable Energy Future",
    speakers: session2Speakers,
    points: [
      "Battery Energy Storage Systems (BESS): Market Growth, Applications and Deployment Opportunities",
      "Integrating Renewable Energy with Grid-Scale Storage for Grid Stability and Reliability",
      "Hybrid Renewable Energy Solutions: Combining Solar, Wind and Energy Storage",
      "Energy Storage Opportunities for Commercial, Industrial and Captive Power Consumers",
      "Pumped Hydro Storage and Long-Duration Energy Storage: Emerging Opportunities in Chhattisgarh",
      "Green Hydrogen: Potential Applications in Steel, Mining and Energy-Intensive Industries",
      "Policy Support, Financing Models and Investment Opportunities in India’s Energy Storage Ecosystem",
    ],
  },
  {
    time: "01:00 PM - 01:30 PM",
    type: "Presentation",
    title: "Corporate Video & Presentation",
  },
  {
    time: "01:30 PM - 02:30 PM",
    type: "Lunch",
    title: "Networking Lunch",
  },
  {
    time: "02:30 PM - 03:00 PM",
    type: "Awards",
    title: "Renewable Energy Leadership & Excellence Awards 2026",
  },
  {
    time: "03:00 PM - 04:00 PM",
    type: "Break",
    title: "Networking Tea & Coffee",
  },
  {
    time: "04:00 PM",
    title: "Conference Concludes",
  },
];
// ===== End Hardcoded Agenda Data =====

// Face adjust: size = zoom, position = "left-right upar-neeche"
const photoAdjust = {
  "santosh-mishra": { size: "auto 92%", position: "center", color: "#fff" },
  "deepak-gupta": { size: "cover", position: "center top" },
  "hanish-gupta": { size: "cover", position: "center 30%" },
  "prabhat-tiwari": { size: "cover", position: "center 25%" },
};

function SpeakerAvatar({ name }) {
  const cleanName = name.replace(/^Mr\.\s*/, "");
  const words = cleanName.split(" ");
  const initials = words[0][0] + words[words.length - 1][0];
  const slug = words.join("-").toLowerCase();
  const photo = `/agenda-speaker/${slug}.jpg`;
  const adjust = photoAdjust[slug] || { size: "cover", position: "center top" };

  return (
    <li className="group/avatar relative">
      <span
        tabIndex={0}
        role="img"
        aria-label={name}
        className="relative flex h-11 w-11 items-center justify-center overflow-hidden rounded-full border-[3px] border-slate-900 bg-orange-500 text-sm font-bold text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-300 sm:h-14 sm:w-14"
      >
        {initials}
        <span
          className="absolute inset-0 bg-no-repeat"
          style={{
            backgroundImage: `url(${photo})`,
            backgroundSize: adjust.size,
            backgroundPosition: adjust.position,
            backgroundColor: adjust.color,
          }}
        />
      </span>

      {/* Hover par naam */}
      <span className="pointer-events-none absolute top-full left-1/2 z-30 mt-2 w-max max-w-[84px] -translate-x-1/2 rounded-lg bg-slate-900 px-3 py-2 text-center text-xs leading-5 text-white opacity-0 shadow-xl transition-opacity duration-200 group-first/avatar:left-0 group-first/avatar:translate-x-0 group-hover/avatar:opacity-100 group-focus-within/avatar:opacity-100 sm:max-w-[180px]">
        {name}
      </span>
    </li>
  );
}

export default function AgendaSchedule() {
  return (
    <>
      {/* Timeline */}
      <section id="timeline" className="relative z-20 w-full max-w-full overflow-x-clip scroll-mt-24 -mt-8 pb-12 sm:-mt-12 sm:pb-16 lg:-mt-16 lg:pb-24">
        <div className="mx-auto max-w-6xl px-3 sm:px-6">
          <div className="rounded-3xl bg-white p-4 shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:rounded-[32px] sm:p-6 lg:rounded-[40px] lg:p-10">
            <FadeUp>
              <div className="mb-8 text-center sm:mb-12 lg:mb-16">
                <div className="flex items-center justify-center gap-3 sm:gap-5">
                  <span className="h-[2px] w-10 bg-red-500 sm:w-20" />
                  <span className="whitespace-nowrap text-center font-poppins text-xs font-medium uppercase tracking-[0.18em] text-red-500 sm:text-sm md:text-base">
                    EVENT FLOW
                  </span>
                  <span className="h-[2px] w-10 bg-red-500 sm:w-20" />
                </div>

                <p className="mt-4 font-serif text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:mt-5 sm:text-3xl md:text-4xl">
                   Raipur Event Timeline
                </p>

                <p className="mt-3 text-sm text-slate-600 sm:mt-4 sm:text-base">
                  Theme: Powering Chhattisgarh’s Clean Energy Future
                </p>
              </div>
            </FadeUp>

            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-[11px] top-0 h-full w-[2px] bg-gradient-to-b from-orange-500 via-orange-300 to-orange-100 sm:left-[18.5px] sm:w-[3px] lg:left-[22.5px]" />

              {agenda.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="relative mb-5 pl-9 sm:mb-8 sm:pl-14 lg:pl-24"
                >
                  {/* Dot */}
                  <div className="absolute left-0 top-5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-orange-500 bg-white shadow-lg sm:top-6 sm:h-10 sm:w-10 sm:border-4 lg:h-12 lg:w-12">
                    <div className="h-2 w-2 rounded-full bg-orange-500 sm:h-3 sm:w-3" />
                  </div>

                  {/* Card */}
                  <motion.div
                    whileHover={{ y: -6 }}
                    className="group relative block w-full min-w-0 max-w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#174d6d] via-[#1c5a7d] to-[#246b94] p-4 text-white shadow-[0_20px_50px_rgba(15,23,42,0.15)] transition-shadow duration-500 hover:shadow-[0_25px_80px_rgba(249,115,22,0.25)] sm:rounded-3xl sm:p-6 lg:rounded-[32px] lg:p-8"
                  >
                    {/* Shine Effect */}
                    <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-all duration-1000 group-hover:translate-x-full" />

                    {/* Top Border */}
                    <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-orange-500 via-orange-400 to-orange-300" />

                    <div className="relative z-10">
                      {/* Time + Type */}
                      <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
                        <span className="rounded-full bg-orange-500 px-3 py-1.5 text-xs font-bold text-white shadow-lg sm:px-4 sm:py-2 sm:text-sm">
                          ⏰ {item.time}
                        </span>

                        {item.type && (
                          <span className="rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-xl sm:px-4 sm:py-2 sm:text-xs">
                            {item.type}
                          </span>
                        )}
                      </div>

                      {/* Title */}
                      <h3 className="mt-4 break-words text-lg font-bold leading-snug text-white sm:mt-6 sm:text-2xl lg:text-3xl">
                        {item.title}
                      </h3>

                      {/* Description */}
                      {item.description && (
                        <p className="mt-4 text-sm leading-7 text-white/75 sm:mt-6 sm:text-base sm:leading-8">
                          {item.description}
                        </p>
                      )}

                      {/* Discussion Topics */}
                      {item.points?.length > 0 && (
                        <div className="mt-4 sm:mt-6">
                          <p className="text-xs font-semibold uppercase tracking-wider text-orange-300 sm:text-sm">
                            Key Discussion Points
                          </p>
                          <ul className="mt-3 w-full min-w-0 space-y-2">
                            {item.points.map((point, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-sm leading-6 text-white/80 sm:gap-3 sm:text-base sm:leading-7"
                              >
                                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400 sm:mt-[11px]" />
                                <span className="min-w-0 flex-1 [overflow-wrap:anywhere]">{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Speakers */}
                      {item.speakers && (
                        <ul className="mt-8 flex flex-wrap gap-2 px-1 sm:gap-3">
                          {item.speakers.map((name) => (
                            <SpeakerAvatar key={name} name={name} />
                          ))}
                        </ul>
                      )}

                      {/* Footer */}
                      <div className="mt-5 border-t border-white/10 pt-4 sm:mt-8 sm:pt-5">
                        <span className="text-[10px] font-semibold tracking-[3px] text-white/50 sm:text-xs">
                          RE PAX INDIA 2026
                        </span>
                      </div>
                    </div>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}