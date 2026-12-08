
"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "framer-motion";

import {
  Network,
  BookOpen,
  Handshake,
  TrendingUp,
  Cpu,
  Award,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import FadeUp from "@/components/FadeUp";

const features = [
  {
    label: "Business Networking",
    tag: "CONNECT & COLLABORATE",
    title: "Where Renewable Energy Leaders Connect",
    desc: "Meet industry leaders, manufacturers, EPC contractors and decision-makers to build valuable business relationships.",
    points: [
      "Meet 500+ industry leaders face to face",
      "Connect with key industry decision-makers",
      "Build meaningful business relationships",
      "Discover new collaboration opportunities",
    ],
    image:
      "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1400&q=85",
    Icon: Network,
  },
  {
    label: "Knowledge Sharing",
    tag: "LEARN & DISCOVER",
    title: "Ideas That Shape the Future of Energy",
    desc: "Explore industry insights through expert-led discussions, technology sessions and conversations on India's renewable energy future.",
    points: [
      "Panels led by policy & technology experts",
      "Explore emerging industry developments",
      "Understand new market opportunities",
      "Learn from renewable energy leaders",
    ],
    image:
      "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=1400&q=85",
    Icon: BookOpen,
  },
  {
    label: "Strategic Partnerships",
    tag: "BUILD PARTNERSHIPS",
    title: "Turning Industry Connections Into Partnerships",
    desc: "Bring EPCs, developers, investors and technology providers together to create stronger industry partnerships.",
    points: [
      "Connect EPCs, developers & investors",
      "Explore strategic business alliances",
      "Meet potential project partners",
      "Build long-term industry relationships",
    ],
    image:
      "https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1400&q=85",
    Icon: Handshake,
  },
  {
    label: "Market Expansion",
    tag: "GROW YOUR BUSINESS",
    title: "Discover New Markets. Unlock New Opportunities.",
    desc: "Explore emerging business opportunities across India's renewable energy landscape and expand your industry network.",
    points: [
      "Enter new states & sourcing corridors",
      "Discover emerging business markets",
      "Connect with regional stakeholders",
      "Explore new growth opportunities",
    ],
    image:
      "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=85",
    Icon: TrendingUp,
  },
  {
    label: "Innovation Showcase",
    tag: "EXPLORE INNOVATION",
    title: "Experience the Technologies Powering Tomorrow",
    desc: "Discover the latest innovations in solar, wind and energy storage from companies transforming the clean energy sector.",
    points: [
      "See the latest solar & wind technologies",
      "Explore energy storage solutions",
      "Discover advanced energy innovations",
      "Meet technology manufacturers",
    ],
    image:
      "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?auto=format&fit=crop&w=1400&q=85",
    Icon: Cpu,
  },
  {
    label: "Leadership Awards",
    tag: "CELEBRATE EXCELLENCE",
    title: "Recognising the Leaders Driving Change",
    desc: "Celebrate the organisations and individuals making a meaningful contribution to India's renewable energy transformation.",
    points: [
      "Recognising India's clean energy pioneers",
      "Celebrate industry achievements",
      "Highlight leadership and innovation",
      "Inspire the next generation of leaders",
    ],
    image:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1400&q=85",
    Icon: Award,
  },
];

export default function About() {
  const router = useRouter();

  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [manualPause, setManualPause] = useState(false);

  const shouldReduceMotion = useReducedMotion();

  const activeFeature = features[activeIndex];

  const isPaused = isHovered || manualPause;

  // AUTOPLAY EVERY 2 SECONDS
  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % features.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [isPaused]);

  // ANIMATION TRANSITION
  const transition = shouldReduceMotion
    ? { duration: 0 }
    : {
        duration: 0.45,
        ease: [0.22, 1, 0.36, 1],
      };

  // MANUAL CARD CLICK
  const handleFeatureClick = (index) => {
    setActiveIndex(index);
    setManualPause(true);
  };

  // MOUSE ENTER
  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  // MOUSE LEAVE
  const handleMouseLeave = () => {
    setIsHovered(false);
    setManualPause(false);
  };

  return (
    <FadeUp>
      <section className="relative overflow-hidden bg-[#f2f5f9] py-16 md:py-24">

        <div className="container relative z-10 mx-auto px-4 lg:px-8">

          {/* MAIN HERO PANEL */}
          <div className="relative overflow-hidden rounded-[28px] bg-[#124570] p-5 shadow-[0_25px_70px_rgba(18,69,112,0.18)] sm:p-8 lg:rounded-[32px] lg:p-12">

            {/* BACKGROUND EFFECTS */}
            <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-orange-400/10 blur-[100px]" />

            <div className="pointer-events-none absolute -bottom-40 -left-20 h-80 w-80 rounded-full bg-blue-300/10 blur-[100px]" />

            <div className="relative grid items-center gap-9 lg:grid-cols-[0.95fr_1.05fr] lg:gap-14">

              {/* LEFT IMAGE */}
              <div className="relative overflow-hidden rounded-[22px] border border-white/10 bg-white/5 shadow-2xl">

                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeFeature.image}
                    src={activeFeature.image}
                    alt={activeFeature.label}
                    initial={{ opacity: 0, scale: 1.06 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={transition}
                    className="h-[260px] w-full object-cover sm:h-[350px] lg:h-[420px]"
                  />
                </AnimatePresence>

                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071e34]/35 via-transparent to-transparent" />

                {/* IMAGE LABEL */}
                <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-full border border-white/20 bg-[#0b2944]/75 px-4 py-2 backdrop-blur-lg">

                  <span className="h-2 w-2 animate-pulse rounded-full bg-orange-400" />

                  <span className="text-xs font-semibold tracking-wider text-white">
                    RE-PAX INDIA
                  </span>

                </div>
              </div>

              {/* RIGHT CONTENT */}
              <div className="relative min-w-0">

                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={transition}
                  >

                    {/* CATEGORY BADGE */}
                    <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/40 bg-orange-400/10 px-4 py-2">

                      <span className="h-2 w-2 rounded-full bg-orange-400" />

                      <span className="text-xs font-semibold tracking-widest text-orange-300">
                        {activeFeature.tag}
                      </span>

                    </div>

                    {/* HEADING */}
                    <p className="mt-6 max-w-2xl font-serif text-2xl font-bold leading-[1.18] text-white sm:text-4xl lg:text-[2.65rem]">
                      {activeFeature.title}
                    </p>

                    {/* SYNCHRONIZED UNDERLINE */}
                    <div className="relative mt-5 h-[3px] w-full max-w-[180px] overflow-hidden rounded-full bg-white/15">

                      <motion.div
                        key={`underline-${activeIndex}`}
                        initial={{ width: "0%" }}
                        animate={{
                          width: isPaused ? undefined : "100%",
                        }}
                        transition={{
                          duration: 2,
                          ease: "linear",
                        }}
                        className="h-full rounded-full bg-orange-500"
                      />

                    </div>

                    {/* DESCRIPTION */}
                    <p className="mt-5 max-w-2xl text-base leading-8 text-blue-100/85 sm:text-lg">
                      {activeFeature.desc}
                    </p>

                    {/* FEATURE POINTS */}
                    <div className="mt-7 grid gap-x-6 gap-y-4 sm:grid-cols-2">

                      {activeFeature.points.map((point) => (
                        <div
                          key={point}
                          className="flex items-start gap-3"
                        >

                          <CheckCircle2
                            size={21}
                            className="mt-0.5 shrink-0 text-orange-400"
                          />

                          <span className="text-sm leading-6 text-white/90 sm:text-[15px]">
                            {point}
                          </span>

                        </div>
                      ))}

                    </div>

                    {/* BUTTONS */}
                    <div className="mt-9 flex flex-wrap items-center gap-4">

                      <button
                        onClick={() => router.push("/register")}
                        className="group inline-flex items-center gap-3 rounded-full bg-orange-500 px-7 py-4 text-sm font-semibold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-400"
                      >
                        Register Now

                        <ArrowRight
                          size={18}
                          className="transition-transform duration-300 group-hover:translate-x-1"
                        />
                      </button>

                      <Link
                        href="/about"
                        className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-4 text-sm font-medium text-white transition-all duration-300 hover:border-orange-400/60 hover:bg-white/10"
                      >
                        About RE-PAX

                        <ArrowRight size={16} />
                      </Link>

                    </div>

                  </motion.div>
                </AnimatePresence>

              </div>
            </div>
          </div>

          {/* BOTTOM NAVIGATION CARDS */}
          <div
            className="relative mt-7"
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">

              {features.map((feature, index) => {
                const Icon = feature.Icon;
                const isActive = activeIndex === index;

                return (
                  <button
                    key={feature.label}
                    onClick={() => handleFeatureClick(index)}
                    aria-pressed={isActive}
                    className={`group relative flex min-h-[112px] flex-col items-center justify-center gap-3 overflow-hidden rounded-[18px] border bg-white px-2 py-5 transition-colors duration-300 ${
                      isActive
                        ? "border-transparent text-[#124570]"
                        : "border-slate-200 text-slate-700 hover:border-orange-200"
                    }`}
                  >

                    {/* BASE BORDER */}
                    <div className="pointer-events-none absolute inset-0 rounded-[18px] border border-slate-200" />

                    {/* ANIMATED CLOCKWISE BORDER */}
                    {isActive && (
                      <svg
                        key={`border-svg-${activeIndex}`}
                        className="pointer-events-none absolute inset-0 h-full w-full"
                        viewBox="0 0 100 100"
                        preserveAspectRatio="none"
                      >

                        {/* ORANGE PROGRESS TRACK */}
                        <motion.rect
                          x="1.5"
                          y="1.5"
                          width="97"
                          height="97"
                          rx="13"
                          ry="13"
                          fill="none"
                          stroke="#f97316"
                          strokeWidth="2"
                          pathLength="1"
                          strokeDasharray="1"
                          initial={{ strokeDashoffset: 1 }}
                          animate={{
                            strokeDashoffset: isPaused ? 1 : 0,
                          }}
                          transition={{
                            duration: 2,
                            ease: "linear",
                          }}
                          vectorEffect="non-scaling-stroke"
                        />

                      </svg>
                    )}

                    {/* TOP INDICATOR */}
                    {isActive && (
                      <div className="absolute left-1/2 top-0 h-[4px] w-12 -translate-x-1/2 rounded-b-full bg-orange-500" />
                    )}

                    {/* ICON */}
                    <Icon
                      size={25}
                      strokeWidth={1.8}
                      className={`relative z-10 transition-all duration-300 ${
                        isActive
                          ? "scale-110 text-orange-500"
                          : "text-slate-600 group-hover:-translate-y-1 group-hover:text-orange-500"
                      }`}
                    />

                    {/* LABEL */}
                    <span
                      className={`relative z-10 text-center text-xs font-semibold leading-5 sm:text-sm ${
                        isActive
                          ? "text-[#124570]"
                          : "text-slate-700"
                      }`}
                    >
                      {feature.label}
                    </span>

                  </button>
                );
              })}

            </div>
          </div>

        </div>
      </section>
    </FadeUp>
  );
}
