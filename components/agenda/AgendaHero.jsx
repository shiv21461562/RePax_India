
"use client";

import FadeUp from "@/components/FadeUp";

export default function AgendaHero() {
  return (
    <section className="relative overflow-hidden bg-[#174d6d] pt-28 pb-28 sm:pt-32 sm:pb-32 md:pt-36 md:pb-38">

      {/* Grid Background */}
      <div
        className="absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,.15) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.15) 1px, transparent 1px)
          `,
          backgroundSize: "70px 70px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 text-center">

        <FadeUp>
        </FadeUp>

        <FadeUp delay={0.2}>
          <p
            className="
              mt-6 sm:mt-8
              font-serif
              text-[27px]
              leading-tight
              sm:text-4xl
              md:text-5xl
              lg:text-6xl
              font-bold
              tracking-tight
              text-white
              text-center
              break-words
            "
          >
            Explore The{" "}
            <span className="text-orange-400">
              Summit Agenda
            </span>
          </p>
        </FadeUp>

        <FadeUp delay={0.4}>
          <p className="
            mx-auto
            mt-5 sm:mt-8
            max-w-3xl
            text-sm
            leading-6
            sm:text-lg
            sm:leading-8
            md:text-xl
            text-slate-300
            px-1
          ">
            From keynote addresses and policy discussions to networking
            opportunities and innovation showcases, discover everything
            planned for RE PAX India 2026.
          </p>
        </FadeUp>

        {/* Quick Highlights */}
        <FadeUp delay={0.6}>
          <div className="
            mt-8 sm:mt-12
            flex flex-wrap
            justify-center
            gap-3 sm:gap-4
          ">

            <div className="rounded-full border border-white/10 bg-white/10 px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm text-white backdrop-blur-xl">
              ⚡ 15+ Sessions
            </div>

            <div className="rounded-full border border-white/10 bg-white/10 px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm text-white backdrop-blur-xl">
              🎤 20+ Speakers
            </div>

            <div className="rounded-full border border-white/10 bg-white/10 px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm text-white backdrop-blur-xl">
              🤝 Networking Events
            </div>

          </div>
        </FadeUp>

      </div>
    </section>
  );
}
