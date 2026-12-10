
"use client";

import FadeUp from "@/components/FadeUp";

export default function AgendaHero() {
  return (
    <section className="relative overflow-hidden bg-[#174d6d] pt-36 pb-38">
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



      <div className="relative mx-auto max-w-7xl px-6 text-center">
        <FadeUp>
     
        </FadeUp>

        <FadeUp delay={0.2}>
          <p
            className="
              mt-8
              font-serif
              text-3xl
              sm:text-4xl
              md:text-5xl
              lg:text-6xl
              font-bold
              leading-tight
              tracking-tight
              text-white
              whitespace-nowrap
            "
          >
            Explore The <span className="text-orange-400">Summit Agenda</span>
          </p>
        </FadeUp>

        <FadeUp delay={0.4}>
          <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-300 md:text-xl">
            From keynote addresses and policy discussions to networking
            opportunities and innovation showcases, discover everything
            planned for RE PAX India 2026.
          </p>
        </FadeUp>

        {/* Quick Highlights */}
        <FadeUp delay={0.6}>
          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <div className="rounded-full border border-white/10 bg-white/10 px-5 py-3 text-sm text-white backdrop-blur-xl">
              ⚡ 15+ Sessions
            </div>

            <div className="rounded-full border border-white/10 bg-white/10 px-5 py-3 text-sm text-white backdrop-blur-xl">
              🎤 20+ Speakers
            </div>

            <div className="rounded-full border border-white/10 bg-white/10 px-5 py-3 text-sm text-white backdrop-blur-xl">
              🤝 Networking Events
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
