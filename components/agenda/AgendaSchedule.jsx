// "use client";

// import {
//   motion,
//   useMotionValue,
//   useReducedMotion,
//   useSpring,
//   useTransform,
// } from "framer-motion";
// import FadeUp from "@/components/FadeUp";
// import CountUp from "react-countup";
// import { FaUsers, FaMicrophoneLines, FaHandshake } from "react-icons/fa6";

// // ===== Hardcoded Agenda Data (Renewable Energy Conference 2026 – Raipur) =====
// const agenda = [
//   {
//     time: "09:30 AM - 10:30 AM",
//     type: "Registration",
//     title: "Registration, Welcome Tea & Coffee, Networking",
//   },
//   {
//     time: "10:30 AM - 11:00 AM",
//     type: "Inaugural Session",
//     title: "Inaugural Session",
//     description:
//       "Welcome Address by Organizer, Lamp Lighting Ceremony, Address by Chief Guest, Special Address by Industry Leader",
//   },
//   {
//     time: "11:00 AM - 12:00 PM",
//     type: "Session 1",
//     title:
//       "Solar Energy – Expanding Adoption, Strengthening Manufacturing & Unlocking Investment",
//     points: [
//       "PM-KUSUM & PM Surya Ghar: Policy Framework, Implementation Progress and Future Opportunities",
//       "Scaling Solar Adoption Across Residential, Commercial, Industrial and Agricultural Sectors",
//       "Open Access, Captive Power & C&I Renewable Energy Solutions",
//       "Chhattisgarh’s Solar Energy Policy: Incentives, Regulatory Framework and Project Development Opportunities",
//       "Strengthening Domestic Solar Manufacturing: Cells, Modules and Supply Chain Development",
//       "Technological Advancements, Manufacturing Capabilities and India’s Global Solar Competitiveness",
//       "Investment Opportunities, Project Financing and Innovative Business Models for Solar Development",
//     ],
//   },
//   {
//     time: "12:00 PM - 01:00 PM",
//     type: "Session 2",
//     title:
//       "Energy Storage & Next-Generation Solutions – Enabling a Flexible and Reliable Energy Future",
//     points: [
//       "Battery Energy Storage Systems (BESS): Market Growth, Applications and Deployment Opportunities",
//       "Integrating Renewable Energy with Grid-Scale Storage for Grid Stability and Reliability",
//       "Hybrid Renewable Energy Solutions: Combining Solar, Wind and Energy Storage",
//       "Energy Storage Opportunities for Commercial, Industrial and Captive Power Consumers",
//       "Pumped Hydro Storage and Long-Duration Energy Storage: Emerging Opportunities in Chhattisgarh",
//       "Green Hydrogen: Potential Applications in Steel, Mining and Energy-Intensive Industries",
//       "Policy Support, Financing Models and Investment Opportunities in India’s Energy Storage Ecosystem",
//     ],
//   },
//   {
//     time: "01:00 PM - 01:30 PM",
//     type: "Presentation",
//     title: "Corporate Video & Presentation",
//   },
//   {
//     time: "01:30 PM - 02:30 PM",
//     type: "Lunch",
//     title: "Networking Lunch",
//   },
//   {
//     time: "02:30 PM - 03:00 PM",
//     type: "Awards",
//     title: "Renewable Energy Leadership & Excellence Awards 2026",
//   },
//   {
//     time: "03:00 PM - 04:00 PM",
//     type: "Break",
//     title: "Networking Tea & Coffee",
//   },
//   {
//     time: "04:00 PM",
//     title: "Conference Concludes",
//   },
// ];

// // ===== End Hardcoded Agenda Data =====

// // ===== Stats banner =====
// const stats = [
//   { value: 200, label: "Delegates", Icon: FaUsers },
//   { value: 15, label: "Industry Speakers", Icon: FaMicrophoneLines },
//   { value: 20, label: "Partner Companies", Icon: FaHandshake },
// ];

// // Curved line pattern for the corners
// function Waves({ className }) {
//   return (
//     <svg aria-hidden="true" viewBox="0 0 400 200" className={`pointer-events-none absolute text-cyan-300/30 ${className}`}>
//       {Array.from({ length: 14 }, (_, i) => (
//         <path key={i} d={`M0 ${40 + i * 9} C 120 ${190 - i * 4}, 220 ${i * 6}, 400 ${-40 + i * 7}`} fill="none" stroke="currentColor" strokeWidth="0.7" />
//       ))}
//     </svg>
//   );
// }

// function Turbine({ x, y, size }) {
//   return (
//     <g transform={`translate(${x} ${y}) scale(${size})`} fill="#062538">
//       <path d="M-2 0 L2 0 L5 140 L-5 140 Z" />
//       <g className="motion-safe:animate-[spin_8s_linear_infinite]">
//         {/* invisible circle keeps rotation centred on the hub */}
//         <circle r="62" fill="none" />
//         {[0, 120, 240].map((angle) => (
//           <path key={angle} d="M-3 0 L0 -62 L5 -8 Z" transform={`rotate(${angle})`} />
//         ))}
//       </g>
//       <circle r="5" />
//     </g>
//   );
// }

// // 3D card: tilts with the mouse, floats, and sits on a glowing podium
// function StatCard({ value, label, Icon, index }) {
//   const reduce = useReducedMotion();
//   const mx = useMotionValue(0);
//   const my = useMotionValue(0);
//   const rotateY = useSpring(useTransform(mx, [-0.5, 0.5], [-22, 22]), { stiffness: 150, damping: 15 });
//   const rotateX = useSpring(useTransform(my, [-0.5, 0.5], [18, -18]), { stiffness: 150, damping: 15 });

//   const move = (e) => {
//     if (reduce) return;
//     const r = e.currentTarget.getBoundingClientRect();
//     mx.set((e.clientX - r.left) / r.width - 0.5);
//     my.set((e.clientY - r.top) / r.height - 0.5);
//   };
//   const reset = () => {
//     mx.set(0);
//     my.set(0);
//   };

//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 80, rotateX: -60, scale: 0.8 }}
//       whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
//       viewport={{ once: true }}
//       transition={{ type: "spring", stiffness: 80, damping: 14, delay: index * 0.2 }}
//       className={index === 1 ? "md:pb-8" : ""}
//     >
//       <motion.div
//         animate={reduce ? undefined : { y: [0, -14, 0] }}
//         transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: index * 0.6 }}
//         className="relative z-10 [perspective:900px]"
//       >
//         <motion.div
//           onPointerMove={move}
//           onPointerLeave={reset}
//           style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
//           className="group relative px-4 py-8"
//         >
//           {/* Glass layer with shine sweep */}
//           <div className="absolute inset-0 overflow-hidden rounded-[28px] border border-cyan-200/40 border-b-amber-300 bg-gradient-to-b from-cyan-300/15 via-white/5 to-orange-400/35 shadow-[0_18px_40px_-8px_rgba(251,191,36,0.75),inset_0_0_30px_rgba(103,232,249,0.18)]">
//             <div className="absolute inset-y-0 -left-full w-2/3 skew-x-[-20deg] bg-gradient-to-r from-transparent via-white/25 to-transparent transition-all duration-1000 group-hover:left-[130%]" />
//           </div>

//           {/* Content pops out at different depths */}
//           <div style={{ transform: "translateZ(60px)" }}>
//             <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl border border-amber-200/40 bg-gradient-to-br from-amber-300/25 to-orange-500/10 shadow-[0_0_30px_rgba(251,191,36,0.45)]">
//               <Icon aria-hidden="true" className="text-4xl text-amber-200" />
//             </div>
//           </div>
//           <p style={{ transform: "translateZ(45px)" }} className="mt-4 text-5xl font-extrabold tabular-nums drop-shadow-[0_8px_8px_rgba(0,0,0,0.5)] lg:text-6xl">
//             <CountUp end={value} duration={2.5} enableScrollSpy scrollSpyOnce />+
//           </p>
//           <p style={{ transform: "translateZ(30px)" }} className="mt-2 text-base text-slate-100 lg:text-lg">
//             {label}
//           </p>
//         </motion.div>
//       </motion.div>

//       {/* Podium with rotating light ring */}
//       <div aria-hidden="true" className="relative mx-auto mt-4 h-14 w-[94%]">
//         <div className="absolute inset-x-0 top-4 h-10 rounded-[50%] bg-gradient-to-r from-slate-800 via-sky-200/60 to-slate-800" />
//         <div className="absolute inset-x-0 top-0 h-10 overflow-hidden rounded-[50%] border border-sky-100/60 bg-[#0d3450]">
//           <div className="absolute left-1/2 top-1/2 aspect-square w-[110%] -translate-x-1/2 -translate-y-1/2 scale-y-[0.18]">
//             <div className="h-full w-full rounded-full bg-[conic-gradient(transparent,#fb923c,#fef08a,transparent,#22d3ee,transparent)] motion-safe:animate-[spin_4s_linear_infinite]" />
//           </div>
//         </div>
//         <motion.div
//           animate={reduce ? undefined : { opacity: [0.6, 1, 0.6] }}
//           transition={{ duration: 2, repeat: Infinity, delay: index * 0.4 }}
//           className="absolute inset-x-7 top-2 h-6 rounded-[50%] bg-gradient-to-r from-orange-500 via-yellow-200 to-orange-500 shadow-[0_0_40px_12px_rgba(251,146,60,0.55)]"
//         />
//       </div>
//     </motion.div>
//   );
// }

// function SummitGlance() {
//   return (
//     <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top,#12638a_0%,#0a3a58_45%,#041c2e_100%)] py-14 text-center text-white sm:py-20">
//       <Waves className="-left-10 top-0 w-72 sm:w-[28rem]" />
//       <Waves className="-right-10 top-0 w-72 -scale-x-100 sm:w-[28rem]" />

//       {/* Solar panels, bottom left */}
//       <div
//         aria-hidden="true"
//         className="absolute -bottom-10 -left-16 hidden h-44 w-80 origin-bottom-left rotate-12 skew-x-[25deg] bg-[#0b4472] opacity-70 md:block"
//         style={{
//           backgroundImage:
//             "linear-gradient(rgba(125,211,252,.45) 1px, transparent 1px), linear-gradient(90deg, rgba(125,211,252,.45) 1px, transparent 1px)",
//           backgroundSize: "36px 28px",
//         }}
//       />

//       {/* Sunset + turbines, bottom right */}
//       <div aria-hidden="true" className="absolute -bottom-24 -right-20 h-64 w-96 rounded-full bg-orange-400/35 blur-3xl" />
//       <svg aria-hidden="true" viewBox="0 0 300 220" className="absolute bottom-0 right-0 hidden w-72 xl:block">
//         <Turbine x={60} y={130} size={0.6} />
//         <Turbine x={140} y={105} size={0.8} />
//         <Turbine x={235} y={75} size={1.05} />
//       </svg>

//       {/* Moving 3D floor */}
//       <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-72 overflow-hidden [perspective:300px]">
//         <motion.div
//           animate={{ backgroundPositionY: ["0px", "48px"] }}
//           transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
//           className="absolute -inset-x-1/2 bottom-0 h-[150%] origin-bottom [transform:rotateX(60deg)] [mask-image:linear-gradient(transparent,black)]"
//           style={{
//             backgroundImage:
//               "linear-gradient(rgba(103,232,249,.25) 1px, transparent 1px), linear-gradient(90deg, rgba(103,232,249,.25) 1px, transparent 1px)",
//             backgroundSize: "48px 48px",
//           }}
//         />
//       </div>

//       {/* Rising particles */}
//       {Array.from({ length: 18 }, (_, i) => (
//         <motion.span
//           key={i}
//           aria-hidden="true"
//           animate={{ y: [0, -120], opacity: [0, 1, 0] }}
//           transition={{ duration: 3 + (i % 4), repeat: Infinity, delay: (i % 7) * 0.5 }}
//           className="pointer-events-none absolute h-1 w-1 rounded-full bg-amber-200 shadow-[0_0_8px_2px_rgba(251,191,36,0.8)] motion-reduce:hidden"
//           style={{ left: `${(i * 37) % 100}%`, bottom: `${(i * 23) % 45}%` }}
//         />
//       ))}

//       <div className="relative mx-auto max-w-6xl px-5">
//         <div className="flex items-center justify-center gap-3 sm:gap-5">
//           <span className="h-px w-8 bg-amber-300 sm:w-24" />
//           <span className="whitespace-nowrap text-xs tracking-[0.3em] text-slate-200 sm:text-lg sm:tracking-[0.45em]">
//             RE PAX INDIA 2026
//           </span>
//           <span className="h-px w-8 bg-amber-300 sm:w-24" />
//         </div>

//         <h2 className="mt-4 text-3xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
//           The Summit <span className="text-orange-400">At A Glance</span>
//         </h2>

//         <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-slate-200 sm:text-lg">
//           Bringing together the people, ideas and partnerships shaping India’s
//           renewable energy future.
//         </p>

//         <div className="mx-auto mt-14 grid max-w-xs gap-10 md:max-w-5xl md:grid-cols-3 md:items-end md:gap-8 lg:gap-14">
//           {stats.map((item, index) => (
//             <StatCard key={item.label} index={index} {...item} />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// // ===== Agenda page section =====
// export default function AgendaSchedule() {
//   return (
//     <>
//       {/* Timeline */}
//       <section id="timeline" className="relative z-20 scroll-mt-24 -mt-8 pb-12 sm:-mt-12 sm:pb-16 lg:-mt-16 lg:pb-24">
//         <div className="mx-auto max-w-6xl px-3 sm:px-6">
//           <div className="rounded-3xl bg-white p-4 shadow-[0_20px_60px_rgba(15,23,42,0.08)] sm:rounded-[32px] sm:p-6 lg:rounded-[40px] lg:p-10">
//             <FadeUp>
//               <div className="mb-8 text-center sm:mb-12 lg:mb-16">
//                 <div className="flex items-center justify-center gap-3 sm:gap-5">
//                   <span className="h-[2px] w-10 bg-red-500 sm:w-20" />
//                   <span className="whitespace-nowrap text-center font-poppins text-xs font-medium uppercase tracking-[0.18em] text-red-500 sm:text-sm md:text-base">
//                     EVENT FLOW
//                   </span>
//                   <span className="h-[2px] w-10 bg-red-500 sm:w-20" />
//                 </div>

//                 <h2 className="mt-4 font-serif text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:mt-5 sm:text-3xl md:text-4xl">
//                   Event Timeline
//                 </h2>

//                 <p className="mt-3 text-sm text-slate-600 sm:mt-4 sm:text-base">
//                   Theme: Powering Chhattisgarh’s Clean Energy Future
//                 </p>
//               </div>
//             </FadeUp>

//             <div className="relative">
//               {/* Timeline Line */}
//               <div className="absolute left-[11px] top-0 h-full w-[2px] bg-gradient-to-b from-orange-500 via-orange-300 to-orange-100 sm:left-[18.5px] sm:w-[3px] lg:left-[22.5px]" />

//               {agenda.map((item, index) => (
//                 <motion.div
//                   key={index}
//                   initial={{ opacity: 0, y: 40 }}
//                   whileInView={{ opacity: 1, y: 0 }}
//                   viewport={{ once: true }}
//                   transition={{ duration: 0.6 }}
//                   className="relative mb-5 pl-9 sm:mb-8 sm:pl-14 lg:pl-24"
//                 >
//                   {/* Dot */}
//                   <div className="absolute left-0 top-5 flex h-6 w-6 items-center justify-center rounded-full border-2 border-orange-500 bg-white shadow-lg sm:top-6 sm:h-10 sm:w-10 sm:border-4 lg:h-12 lg:w-12">
//                     <div className="h-2 w-2 rounded-full bg-orange-500 sm:h-3 sm:w-3" />
//                   </div>

//                   {/* Card */}
//                   <motion.div
//                     whileHover={{ y: -6 }}
//                     className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#174d6d] via-[#1c5a7d] to-[#246b94] p-4 text-white shadow-[0_20px_50px_rgba(15,23,42,0.15)] transition-shadow duration-500 hover:shadow-[0_25px_80px_rgba(249,115,22,0.25)] sm:rounded-3xl sm:p-6 lg:rounded-[32px] lg:p-8"
//                   >
//                     {/* Shine Effect */}
//                     <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/10 to-transparent transition-all duration-1000 group-hover:translate-x-full" />

//                     {/* Top Border */}
//                     <div className="absolute left-0 top-0 h-1 w-full bg-gradient-to-r from-orange-500 via-orange-400 to-orange-300" />

//                     <div className="relative z-10">
//                       {/* Time + Type */}
//                       <div className="flex flex-wrap items-center justify-between gap-2 sm:gap-3">
//                         <span className="rounded-full bg-orange-500 px-3 py-1.5 text-xs font-bold text-white shadow-lg sm:px-4 sm:py-2 sm:text-sm">
//                           ⏰ {item.time}
//                         </span>

//                         {item.type && (
//                           <span className="rounded-full bg-white/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-xl sm:px-4 sm:py-2 sm:text-xs">
//                             {item.type}
//                           </span>
//                         )}
//                       </div>

//                       {/* Title */}
//                       <h3 className="mt-4 break-words text-lg font-bold leading-snug text-white sm:mt-6 sm:text-2xl lg:text-3xl">
//                         {item.title}
//                       </h3>

//                       {/* Speaker */}
//                       {item.speaker_name && (
//                         <div className="mt-4 flex items-center gap-3 sm:mt-6 sm:gap-4">
//                           <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-500 text-lg shadow-lg sm:h-12 sm:w-12">
//                             🎤
//                           </div>
//                           <div className="min-w-0">
//                             <p className="font-semibold text-white">{item.speaker_name}</p>
//                             <p className="text-sm text-white/70">Session Speaker</p>
//                           </div>
//                         </div>
//                       )}

//                       {/* Location */}
//                       {item.location && (
//                         <div className="mt-4 flex items-center gap-2 text-sm text-white/80 sm:text-base">
//                           <span>📍</span>
//                           <span>{item.location}</span>
//                         </div>
//                       )}

//                       {/* Description */}
//                       {item.description && (
//                         <p className="mt-4 text-sm leading-7 text-white/75 sm:mt-6 sm:text-base sm:leading-8">
//                           {item.description}
//                         </p>
//                       )}

//                       {/* Discussion Topics */}
//                       {item.points?.length > 0 && (
//                         <div className="mt-4 sm:mt-6">
//                           <p className="text-xs font-semibold uppercase tracking-wider text-orange-300 sm:text-sm">
//                             Key Discussion Points
//                           </p>
//                           <ul className="mt-3 space-y-2">
//                             {item.points.map((point, i) => (
//                               <li
//                                 key={i}
//                                 className="flex items-start gap-2 text-sm leading-6 text-white/80 sm:gap-3 sm:text-base sm:leading-7"
//                               >
//                                 <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400 sm:mt-[11px]" />
//                                 <span>{point}</span>
//                               </li>
//                             ))}
//                           </ul>
//                         </div>
//                       )}

//                       {/* Footer */}
//                       <div className="mt-5 border-t border-white/10 pt-4 sm:mt-8 sm:pt-5">
//                         <span className="text-[10px] font-semibold tracking-[3px] text-white/50 sm:text-xs">
//                           RE PAX INDIA 2026
//                         </span>
//                       </div>
//                     </div>
//                   </motion.div>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* Stats */}
//       <SummitGlance />
//     </>
//   );
// }












"use client";

import { motion } from "framer-motion";
import FadeUp from "@/components/FadeUp";
import CountUp from "react-countup";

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

const stats = [
  { value: 200, label: "Delegates" },
  { value: 15, label: "Industry Speakers" },
  { value: 20, label: "Partner Companies" },
];
// ===== End Hardcoded Agenda Data =====

export default function AgendaSchedule() {
  return (
    <>
      {/* Timeline */}
      <section id="timeline" className="relative z-20 scroll-mt-24 -mt-8 pb-12 sm:-mt-12 sm:pb-16 lg:-mt-16 lg:pb-24">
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

                <h2 className="mt-4 font-serif text-2xl font-bold leading-tight tracking-tight text-slate-900 sm:mt-5 sm:text-3xl md:text-4xl">
                  Event Timeline
                </h2>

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
                    className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#174d6d] via-[#1c5a7d] to-[#246b94] p-4 text-white shadow-[0_20px_50px_rgba(15,23,42,0.15)] transition-shadow duration-500 hover:shadow-[0_25px_80px_rgba(249,115,22,0.25)] sm:rounded-3xl sm:p-6 lg:rounded-[32px] lg:p-8"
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

                      {/* Speaker */}
                      {item.speaker_name && (
                        <div className="mt-4 flex items-center gap-3 sm:mt-6 sm:gap-4">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-500 text-lg shadow-lg sm:h-12 sm:w-12">
                            🎤
                          </div>
                          <div className="min-w-0">
                            <p className="font-semibold text-white">{item.speaker_name}</p>
                            <p className="text-sm text-white/70">Session Speaker</p>
                          </div>
                        </div>
                      )}

                      {/* Location */}
                      {item.location && (
                        <div className="mt-4 flex items-center gap-2 text-sm text-white/80 sm:text-base">
                          <span>📍</span>
                          <span>{item.location}</span>
                        </div>
                      )}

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
                          <ul className="mt-3 space-y-2">
                            {item.points.map((point, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-sm leading-6 text-white/80 sm:gap-3 sm:text-base sm:leading-7"
                              >
                                <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-orange-400 sm:mt-[11px]" />
                                <span>{point}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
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