"use client";

import { useRef } from "react";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

/* -------------------------------- Content --------------------------------- */
const sessions = [
  {
    title: "Renewable Energy Market Outlook 2026",
    description:
      "Explore India's renewable energy growth, investment trends and future opportunities.",
  },
  {
    title: "India's Solar Manufacturing Roadmap",
    description:
      "Advancements in solar cells, modules, inverters and next-gen manufacturing.",
  },
  {
    title: "Battery Energy Storage Systems & Grid Integration",
    description:
      "Battery storage enabling renewable integration and grid stability.",
  },
  {
    title: "Future of Renewable Energy Financing",
    description:
      "Investment strategies and sustainable funding models for renewable projects.",
  },
  {
    title: "Emerging Technologies in Solar & Storage",
    description:
      "AI, automation and digital monitoring transforming renewable energy.",
  },
  {
    title: "Policy & Regulatory Updates",
    description:
      "Government policies, incentives and regulatory developments shaping the industry.",
  },
  {
    title: "Smart Grid & Digital Energy Solutions",
    description:
      "Smart grids, IoT and digital energy management for the future ecosystem.",
  },
  {
    title: "Green Hydrogen Opportunities",
    description:
      "Hydrogen production, storage and India's Green Hydrogen Mission.",
  },
  {
    title: "Industrial Decarbonization Strategies",
    description:
      "How industries can reduce carbon emissions and achieve sustainability goals.",
  },
  {
    title: "Panel Discussion with Industry Leaders",
    description:
      "Insights from CEOs, policymakers and renewable energy experts.",
  },
];

/* ------------------------------ 3D tilt card ------------------------------ */
function TiltCard({ children, className = "", intensity = 8, featured = false }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);

  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const glareOn = useMotionValue(0);

  const spring = { stiffness: 170, damping: 18, mass: 0.6 };
  const sx = useSpring(mx, spring);
  const sy = useSpring(my, spring);
  const sGlare = useSpring(glareOn, { stiffness: 110, damping: 20 });

  const rotateX = useTransform(sy, [0, 1], [intensity, -intensity]);
  const rotateY = useTransform(sx, [0, 1], [-intensity, intensity]);

  const gx = useTransform(sx, (v) => v * 100);
  const gy = useTransform(sy, (v) => v * 100);
  const spotlight = useMotionTemplate`radial-gradient(380px circle at ${gx}% ${gy}%, rgba(255,255,255,0.12), transparent 60%)`;

  const onMove = (e) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };
  const onEnter = (e) => {
    if (reduce || e.pointerType !== "mouse") return;
    glareOn.set(1);
  };
  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
    glareOn.set(0);
  };

  return (
    <div className={`[perspective:1200px] ${className}`}>
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerEnter={onEnter}
        onPointerLeave={onLeave}
        style={{
          rotateX: reduce ? 0 : rotateX,
          rotateY: reduce ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative h-full"
      >
        {/* Card face, a deeper shade of the brand navy #0B3A63 */}
        <div
          className={`absolute inset-0 overflow-hidden rounded-3xl border transition-all duration-500 ${
            featured
              ? "border-white/15 bg-[linear-gradient(150deg,#0A2F52_0%,#072544_100%)] group-hover:border-orange-400/70"
              : "border-white/10 bg-[linear-gradient(150deg,#092E50_0%,#06223F_100%)] group-hover:border-orange-400/60"
          } shadow-[0_30px_60px_-25px_rgba(2,12,27,0.85),inset_0_1px_0_rgba(255,255,255,0.1)] group-hover:shadow-[0_40px_80px_-28px_rgba(2,12,27,0.95),inset_0_1px_0_rgba(255,255,255,0.14)]`}
        >
          <div className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/40 to-transparent" />
          <motion.div
            aria-hidden="true"
            style={{ background: spotlight, opacity: sGlare }}
            className="absolute inset-0"
          />
        </div>

        <div className="relative h-full" style={{ transformStyle: "preserve-3d" }}>
          {children}
        </div>
      </motion.div>
    </div>
  );
}

/* --------------------------- Featured decoration -------------------------- */
const bars = [34, 48, 42, 62, 56, 80, 100];

function GrowthBars() {
  return (
    <div
      className="flex h-24 items-end gap-2"
      style={{ transform: "translateZ(35px)" }}
      aria-hidden="true"
    >
      {bars.map((h, i) => (
        <motion.span
          key={i}
          initial={{ scaleY: 0 }}
          whileInView={{ scaleY: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 + i * 0.07, ease: "easeOut" }}
          style={{ height: `${h}%`, transformOrigin: "bottom" }}
          className="w-3 rounded-t-md bg-gradient-to-t from-orange-600 to-amber-300 sm:w-4"
        />
      ))}
    </div>
  );
}

/* --------------------------------- Section -------------------------------- */
const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 50 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
};

export default function ConferenceSessions() {
  const [featured, ...rest] = sessions;
  const panel = rest[rest.length - 1];
  const regular = rest.slice(0, -1);

  return (
    <section className="relative isolate overflow-hidden bg-[#0B3A63] py-24 sm:py-28">
      {/* One soft light from above for depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[420px] bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.10),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-7xl px-6">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <h2 className="font-serif text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
            Featured Conference Sessions
          </h2>
          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-gradient-to-r from-red-500 to-orange-400" />
          <p className="mx-auto mt-6 max-w-xl font-poppins text-sm leading-7 text-blue-100/75 sm:text-base">
            From solar manufacturing to green hydrogen, the talks shaping
            India&apos;s energy transition.
          </p>
        </motion.div>

        {/* Grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-7"
        >
          {/* Featured */}
          <motion.div
            variants={item}
            className="min-h-[340px] sm:col-span-2 lg:row-span-2"
          >
            <TiltCard featured intensity={6} className="h-full">
              <div
                className="flex h-full flex-col justify-between p-8 sm:p-10"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div style={{ transformStyle: "preserve-3d" }}>
                  <div
                    style={{ transform: "translateZ(40px)" }}
                    className="h-1 w-14 rounded-full bg-gradient-to-r from-orange-400 to-red-500"
                  />
                  <h3
                    style={{ transform: "translateZ(55px)" }}
                    className="mt-7 max-w-md font-serif text-2xl font-bold leading-tight text-white sm:text-4xl"
                  >
                    {featured.title}
                  </h3>
                  <p
                    style={{ transform: "translateZ(25px)" }}
                    className="mt-4 max-w-md font-poppins text-sm leading-7 text-blue-100/80 sm:text-base"
                  >
                    {featured.description}
                  </p>
                </div>

                <GrowthBars />
              </div>
            </TiltCard>
          </motion.div>

          {/* Regular cards */}
          {regular.map((s) => (
            <motion.div key={s.title} variants={item} className="min-h-[230px]">
              <TiltCard className="h-full">
                <div
                  className="flex h-full flex-col p-6"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <h3
                    style={{ transform: "translateZ(45px)" }}
                    className="font-serif text-lg font-bold leading-snug text-white"
                  >
                    {s.title}
                  </h3>
                  <p
                    style={{ transform: "translateZ(18px)" }}
                    className="mt-3 font-poppins text-sm leading-6 text-blue-100/70"
                  >
                    {s.description}
                  </p>
                  <div
                    style={{ transform: "translateZ(30px)" }}
                    className="mt-auto pt-6"
                  >
                    <div className="h-[3px] w-10 rounded-full bg-gradient-to-r from-orange-400 to-red-500 transition-all duration-500 group-hover:w-24" />
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}

          {/* Panel banner */}
          <motion.div variants={item} className="sm:col-span-2 lg:col-span-4">
            <TiltCard intensity={3} className="h-full">
              <div
                className="flex flex-col gap-5 p-7 sm:flex-row sm:items-center sm:justify-between sm:gap-10 sm:p-9"
                style={{ transformStyle: "preserve-3d" }}
              >
                <div style={{ transformStyle: "preserve-3d" }}>
                  <h3
                    style={{ transform: "translateZ(40px)" }}
                    className="font-serif text-xl font-bold text-white sm:text-2xl"
                  >
                    {panel.title}
                  </h3>
                  <p
                    style={{ transform: "translateZ(20px)" }}
                    className="mt-2 max-w-2xl font-poppins text-sm leading-7 text-blue-100/75 sm:text-base"
                  >
                    {panel.description}
                  </p>
                </div>

                <div
                  style={{ transform: "translateZ(30px)" }}
                  className="h-[3px] w-16 shrink-0 rounded-full bg-gradient-to-r from-orange-400 to-red-500 transition-all duration-500 group-hover:w-28"
                />
              </div>
            </TiltCard>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}