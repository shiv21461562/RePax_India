
"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

/* Heading animation */
const headingVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.07,
      delayChildren: 0.25,
    },
  },
};

const wordVariants = {
  hidden: {
    y: "110%",
    opacity: 0,
  },
  show: {
    y: "0%",
    opacity: 1,
    transition: {
      duration: 0.7,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

function Words({ text, className = "" }) {
  return (
    <span className={className}>
      {text.split(" ").map((word, index) => (
        <span
          key={index}
          className="inline-block overflow-hidden align-bottom"
        >
          <motion.span
            className="inline-block"
            variants={wordVariants}
          >
            {word}&nbsp;
          </motion.span>
        </span>
      ))}
    </span>
  );
}

export default function CTA() {
  const reduce = useReducedMotion();

  return (
    <section className="bg-white py-10 sm:py-14">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="mx-auto flex max-w-6xl flex-col items-center gap-8 rounded-3xl bg-[#174D6D] px-6 py-10 text-center sm:px-12 sm:py-12 lg:flex-row lg:justify-between lg:gap-12 lg:px-16 lg:text-left"
        >

          {/* Text Content */}
          <div className="max-w-2xl">

            <motion.p
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.15, duration: 0.6 }}
              className="inline-flex items-center gap-2.5 rounded-full bg-white/10 px-4 py-1.5 font-poppins text-xs font-medium text-white sm:text-sm"
            >
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              RE-PAX India 2026
            </motion.p>

            {/* Heading */}
            <motion.h2
              variants={headingVariants}
              initial={reduce ? false : "hidden"}
              whileInView={reduce ? undefined : "show"}
              viewport={{ once: true, amount: 0.6 }}
              className="mt-5 font-serif text-2xl font-bold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl"
            >
              <Words text="Ready to Join" />
              <br />
              <Words
                text="The Future of Sustainability?"
                className="text-orange-400"
              />
            </motion.h2>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8, duration: 0.7 }}
              className="mt-4 max-w-xl font-poppins text-sm leading-7 text-blue-100/80 sm:text-[15px]"
            >
              Connect with global leaders, investors, innovators, startups,
              policymakers and sustainability experts at India&apos;s premier
              conference and expo.
            </motion.p>

          </div>

          {/* CTA Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.85 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{
              delay: 0.9,
              duration: 0.6,
              type: "spring",
              stiffness: 120,
            }}
            className="shrink-0"
          >
            <Link
              href="/contact"
              className="relative block overflow-hidden rounded-full bg-white px-10 py-4 font-poppins text-sm font-semibold text-[#174D6D] transition-all duration-300 hover:-translate-y-1 hover:bg-orange-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#174D6D] sm:text-base"
            >
              <span className="relative z-10">
                Contact Us
              </span>

              {!reduce && (
                <motion.span
                  aria-hidden="true"
                  initial={{ x: "-150%" }}
                  animate={{ x: "450%" }}
                  transition={{
                    duration: 1.1,
                    repeat: Infinity,
                    repeatDelay: 3,
                    ease: "easeInOut",
                  }}
                  className="absolute inset-y-0 left-0 w-1/4 -skew-x-[20deg] bg-orange-500/15"
                />
              )}
            </Link>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
