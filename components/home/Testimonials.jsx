"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";

/* -------------------------------- Content --------------------------------- */
const testimonials = [
  {
    name: "Rahul Sharma",
    company: "Tata Power",
    text: "Excellent platform for networking and discovering renewable energy opportunities. The event brought together key stakeholders from across the industry.",
  },
  {
    name: "Priya Mehta",
    company: "Adani Green",
    text: "One of the most impactful sustainability events with high-quality speakers, valuable discussions and meaningful partnerships.",
  },
  {
    name: "Amit Verma",
    company: "NTPC",
    text: "Great discussions, meaningful connections and industry insights. A must-attend event for professionals in the renewable energy sector.",
  },
];

const initials = (name) =>
  name
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);

/* ------------------------------ Testimonial card -------------------------- */
function TestimonialCard({ item, className = "" }) {
  const reduce = useReducedMotion();
  const ref = useRef(null);
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);

  const spring = { stiffness: 160, damping: 20, mass: 0.7 };
  const sx = useSpring(mx, spring);
  const sy = useSpring(my, spring);

  const rotateX = useTransform(sy, [0, 1], [6, -6]);
  const rotateY = useTransform(sx, [0, 1], [-7, 7]);

  const onMove = (e) => {
    if (reduce || e.pointerType !== "mouse" || !ref.current) return;
    const r = ref.current.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };

  return (
    <div className={`[perspective:1200px] ${className}`}>
      <motion.div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={() => {
          mx.set(0.5);
          my.set(0.5);
        }}
        style={{
          rotateX: reduce ? 0 : rotateX,
          rotateY: reduce ? 0 : rotateY,
          transformStyle: "preserve-3d",
        }}
        className="group relative h-full"
      >
        {/* White face: solid gold border, thin inner frame */}
        <div className="absolute inset-0 rounded-[28px] border-[1.5px] border-[#E6B94A]/70 bg-white shadow-[0_30px_60px_-25px_rgba(0,0,0,0.65)] transition-all duration-500 group-hover:border-orange-500 group-hover:shadow-[0_45px_90px_-25px_rgba(249,115,22,0.5)]">
          <div className="pointer-events-none absolute inset-2.5 rounded-[20px] border border-[#0B3A63]/10 transition-colors duration-500 group-hover:border-orange-500/30" />
        </div>

        {/* Content layers */}
        <div
          className="relative flex h-full flex-col p-9 sm:p-10"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div
            style={{ transform: "translateZ(40px)" }}
            className="h-[3px] w-12 rounded-full bg-orange-500 transition-all duration-500 group-hover:w-20"
          />

          <p
            style={{ transform: "translateZ(30px)" }}
            className="mt-7 font-serif text-[17px] leading-8 text-slate-700"
          >
            &ldquo;{item.text}&rdquo;
          </p>

          <div
            style={{ transform: "translateZ(45px)" }}
            className="mt-auto flex items-center gap-4 border-t border-slate-200 pt-6"
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#0B3A63] text-sm font-semibold text-white ring-2 ring-[#E6B94A] ring-offset-2 ring-offset-white">
              {initials(item.name)}
            </span>
            <div className="min-w-0">
              <h4 className="font-poppins font-bold text-[#0B3A63]">
                {item.name}
              </h4>
              <p className="mt-1 inline-block rounded-full bg-orange-50 px-3 py-0.5 font-poppins text-xs font-medium text-orange-600">
                {item.company}
              </p>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}

/* --------------------------------- Section -------------------------------- */
export default function Testimonials() {
  return (
    <section className="relative overflow-hidden bg-[#0B3A63] py-24">
      {/* Background Effect */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B3A63] via-[#114D7E] to-[#0B3A63]" />
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-orange-500/10 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-96 w-96 rounded-full bg-orange-500/5 blur-3xl" />

      <div className="container relative mx-auto px-4 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 text-center"
        >
          <h2 className="font-serif text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
            What Industry Leaders Say
          </h2>
          <div className="mx-auto mt-5 h-1 w-20 rounded-full bg-orange-500" />
          <p className="mx-auto mt-6 max-w-2xl font-poppins text-sm leading-7 text-slate-300 sm:text-base">
            Hear from delegates, sponsors and industry leaders who have
            experienced the impact of RE-PAX India.
          </p>
        </motion.div>

        {/* Cards: the middle one sits higher for a staggered look */}
        <div className="mx-auto grid max-w-6xl items-stretch gap-8 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((item, index) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                delay: index * 0.15,
                duration: 0.8,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={index === 1 ? "lg:-mt-6 lg:mb-6" : ""}
            >
              <TestimonialCard item={item} className="h-full" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}