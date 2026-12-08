
"use client";

export default function SpeakerContent() {
  return (
    <>
    
     
{/* CONFERENCE SESSION FORMATS */}
<section className="relative overflow-hidden bg-white py-20 md:py-24">

  {/* BACKGROUND EFFECTS */}
  <div className="pointer-events-none absolute inset-0">
    <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-100/40 blur-[130px]" />
    <div className="absolute -bottom-40 -right-20 h-96 w-96 rounded-full bg-slate-100 blur-[120px]" />

    {/* Subtle Grid */}
    <div
      className="absolute inset-0 opacity-[0.025]"
      style={{
        backgroundImage: `
          linear-gradient(#1D5271 1px, transparent 1px),
          linear-gradient(90deg, #1D5271 1px, transparent 1px)
        `,
        backgroundSize: "60px 60px",
      }}
    />
  </div>

  <div className="relative z-10 mx-auto max-w-7xl px-6">

    {/* HEADING */}
    <div className="mx-auto max-w-4xl text-center">

      <div className="flex items-center justify-center gap-4 sm:gap-5">
        <span className="h-[2px] w-14 bg-yellow-500 sm:w-20" />

        <p className="whitespace-nowrap font-poppins text-xs font-semibold uppercase tracking-[0.18em] text-[#b88727] sm:text-base">
          Conference Session Formats
        </p>

        <span className="h-[2px] w-14 bg-yellow-500 sm:w-20" />
      </div>

      <p className="mt-6 font-serif text-3xl font-bold leading-tight tracking-tight text-[#102c49] sm:text-3xl md:text-4xl">
        Learn Through Multiple
        <span className="mt-2 block bg-gradient-to-r from-[#bd8423] via-[#e9b94e] to-[#bd8423] bg-clip-text text-transparent">
          Interactive Session Formats
        </span>
      </p>

      <div className="mx-auto mt-7 h-1 w-24 rounded-full bg-gradient-to-r from-yellow-400 to-amber-600" />

      <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-slate-600 md:text-lg md:leading-9">
        RE-PAX India features a variety of engaging session formats
        designed to deliver practical knowledge, encourage discussion and
        showcase cutting-edge renewable energy innovations.
      </p>

    </div>

    {/* SESSION CARDS */}
    <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-3">

      {[
        {
          title: "Keynote Addresses",
          desc: "Visionary presentations from industry leaders discussing renewable energy, policy developments and market opportunities.",
        },
        {
          title: "Panel Discussions",
          desc: "Interactive conversations featuring policymakers, CEOs and experts sharing diverse perspectives.",
        },
        {
          title: "Fireside Chats",
          desc: "Exclusive one-on-one discussions with entrepreneurs, investors and government leaders.",
        },
        {
          title: "Technical Sessions",
          desc: "Deep dives into engineering innovations, products, technologies and real project case studies.",
        },
        {
          title: "Innovation Showcase",
          desc: "Live demonstrations of advanced renewable energy solutions, smart technologies and clean innovations.",
        },
        {
          title: "Leadership Talks",
          desc: "Success stories and leadership journeys from pioneers transforming India's renewable energy ecosystem.",
        },
      ].map((item, index) => (
        <div
          key={index}
          className="
            group relative overflow-hidden
            rounded-[22px]
            border border-[#1D5271]
            bg-[#1D5271]
            px-7 py-7
            shadow-[0_10px_30px_rgba(15,40,65,0.12)]
            transition-all duration-300
            hover:border-yellow-400
          "
        >

          {/* CARD CONTENT */}
          <div className="relative z-10">

            {/* GOLDEN ACCENT */}
            <div className="mb-6 h-1 w-12 rounded-full bg-gradient-to-r from-yellow-300 to-amber-500 transition-all duration-300 group-hover:w-20" />

            {/* TITLE */}
            <p className="text-2xl font-bold leading-tight text-white">
              {item.title}
            </p>

            {/* DIVIDER */}
            <div className="mt-5 h-px w-full bg-white/20" />

            {/* DESCRIPTION */}
            <p className="mt-5 text-[15px] leading-7 text-slate-200">
              {item.desc}
            </p>

          </div>

          {/* BOTTOM GOLDEN ACCENT */}
          <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full" />

        </div>
      ))}

    </div>

  </div>
</section>



{/* TOPICS OUR SPEAKERS WILL COVER */}
<section className="relative overflow-hidden bg-white py-20 md:py-24">

  {/* BACKGROUND EFFECTS */}
  <div className="pointer-events-none absolute inset-0">
    <div className="absolute -top-40 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-amber-100/30 blur-[130px]" />
    <div className="absolute bottom-0 right-0 h-80 w-80 rounded-full bg-slate-100/60 blur-[100px]" />
  </div>

  <div className="relative mx-auto max-w-7xl px-6">

    {/* HEADING */}
    <div className="mx-auto max-w-4xl text-center">

      <div className="flex items-center justify-center gap-5">
        <span className="h-[2px] w-14 bg-yellow-500 sm:w-20" />

        <p className="whitespace-nowrap font-poppins text-sm font-semibold uppercase tracking-[0.18em] text-[#b88727] sm:text-base">
          Conference Topics
        </p>

        <span className="h-[2px] w-14 bg-yellow-500 sm:w-20" />
      </div>

      <p className="mt-6 font-serif text-3xl font-bold leading-tight tracking-tight text-[#102c49] sm:text-4xl md:text-5xl">
        Key Areas of Discussion
      </p>

      <div className="mx-auto mt-7 h-1 w-24 rounded-full bg-gradient-to-r from-yellow-400 to-amber-600" />

      <p className="mx-auto mt-7 max-w-3xl text-base leading-8 text-slate-600 md:text-lg">
        Our speakers will address the most important topics shaping the
        renewable energy industry today, helping professionals understand
        market trends, innovations and future opportunities.
      </p>

    </div>

    {/* TOPIC CARDS */}
    <div className="mt-16 grid gap-6 md:grid-cols-2 xl:grid-cols-4">

      {[
        {
          title: "Renewable Energy Policy",
          desc: "Government initiatives, incentives, regulations and policy updates driving India's clean energy transition.",
        },
        {
          title: "Solar Manufacturing",
          desc: "Domestic manufacturing, ALMM, DCR, advanced cell technologies and export opportunities.",
        },
        {
          title: "Battery Energy Storage Systems",
          desc: "Grid-scale storage, financing models, commercial applications and future battery technologies.",
        },
        {
          title: "Green Hydrogen",
          desc: "Production technologies, industrial adoption, business opportunities and India's hydrogen roadmap.",
        },
        {
          title: "Electric Mobility",
          desc: "EV charging infrastructure, battery innovation, fleet electrification and sustainable transportation.",
        },
        {
          title: "Smart Energy Technologies",
          desc: "Artificial Intelligence, IoT, smart grids, digital energy management and intelligent monitoring.",
        },
        {
          title: "ESG & Sustainability",
          desc: "Corporate sustainability strategies, carbon reduction and ESG compliance for modern businesses.",
        },
        {
          title: "Investment & Finance",
          desc: "Funding opportunities, renewable energy investments, project financing and market outlook.",
        },
      ].map((item, index) => (
        <div
          key={index}
          className="
            group relative overflow-hidden
            rounded-[22px]
            border border-[#174d6d]
            bg-[#174d6d]
            px-7 py-7
            shadow-[0_10px_30px_rgba(15,40,65,0.12)]
            transition-colors duration-300
            hover:border-yellow-400
          "
        >

          {/* CARD CONTENT */}
          <div className="relative z-10">

            {/* GOLDEN ACCENT */}
            <div className="h-1 w-12 rounded-full bg-gradient-to-r from-yellow-300 to-amber-500 transition-all duration-300 group-hover:w-20" />

            {/* TITLE */}
            <p className="mt-7 text-2xl font-bold leading-tight text-white">
              {item.title}
            </p>

            {/* DIVIDER */}
            <div className="mt-5 h-px w-full bg-white/20" />

            {/* DESCRIPTION */}
            <p className="mt-5 text-[15px] leading-7 text-slate-200">
              {item.desc}
            </p>

          </div>

          {/* BOTTOM GOLDEN BORDER */}
          <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full" />

        </div>
      ))}

    </div>

  </div>
</section>



      {/* BECOME A SPEAKER */}
      <section className="relative overflow-hidden bg-white py-28">
        <div className="relative mx-auto max-w-7xl px-6">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            {/* Left */}
            <div>
              <div className="flex items-center justify-start gap-5 max-sm:justify-center">
                <span className="h-[2px] w-16 bg-red-500 sm:w-20" />

                <span className="font-poppins text-sm sm:text-base font-medium uppercase tracking-[0.18em] text-red-500 whitespace-nowrap">
                  Become A Speaker
                </span>

                <span className="h-[2px] w-16 bg-red-500 sm:w-20" />
              </div>

              <h2 className="mt-5 font-serif text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-tight text-slate-900">
                <span className="block">Share Your Knowledge.</span>

                <span className="mt-2 block text-[#174d6d]">
                  Inspire The Industry.
                </span>
              </h2>

              <div className="mt-6 h-1 w-24 rounded-full bg-orange-500"></div>

              <p className="mt-8 text-lg leading-9 text-slate-600">
                Are you an industry expert, policymaker, entrepreneur, innovator
                or researcher with valuable insights to share?
              </p>

              <p className="mt-5 text-lg leading-9 text-slate-600">
                Join RE-PAX India as a speaker and engage with renewable energy
                professionals, investors, government leaders and decision makers
                from across the industry.
              </p>
            </div>

            {/* Right */}
            <div className="rounded-[32px] border border-slate-200 bg-slate-50 p-10 shadow-xl">
              <h3 className="font-serif text-xl sm:text-2xl font-bold leading-tight tracking-tight text-slate-900">
                We're Looking For Experts In
              </h3>

              <p className="mt-4 leading-8 text-slate-600">
                Share your expertise across renewable energy, sustainability,
                technology and innovation.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">
                {[
                  "Solar Energy",
                  "Battery Storage",
                  "Green Hydrogen",
                  "Electric Mobility",
                  "Renewable Policy",
                  "Smart Grids",
                  "Sustainability",
                  "ESG",
                  "AI in Energy",
                  "Clean Technology",
                  "Renewable Finance",
                  "Climate Innovation",
                ].map((item, index) => (
                  <span
                    key={index}
                    className="
                      rounded-full
                      border
                      border-slate-300
                      bg-white
                      px-5
                      py-3
                      text-sm
                      font-medium
                      text-slate-700
                      transition-all
                      duration-300
                      hover:bg-[#174d6d]
                      hover:border-[#174d6d]
                      hover:text-white
                    "
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>




      {/* CALL FOR SPEAKER APPLICATIONS */}
      <section className="relative overflow-hidden bg-[#174d6d] py-28">
        {/* Background */}
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,.12) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,.12) 1px, transparent 1px)
            `,
            backgroundSize: "60px 60px",
          }}
        />

        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <div className="flex items-center justify-center gap-5">
            <span className="h-[2px] w-12 bg-red-500 sm:w-20" />

            <span className="font-poppins text-xs sm:text-sm md:text-base font-medium uppercase tracking-[0.18em] text-white text-center whitespace-nowrap">
              Call For Speaker Applications
            </span>

            <span className="h-[2px] w-12 bg-red-500 sm:w-20" />
          </div>

          <h2 className="mt-5 font-serif text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-tight text-white">
            <span className="block">Interested In Speaking</span>

            <span className="mt-2 block text-orange-400">
              At RE-PAX India?
            </span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-orange-400 to-cyan-400"></div>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-300">
            Submit your profile, proposed topic and presentation summary to our
            conference committee. Every application is carefully reviewed to
            build a diverse, inspiring and impactful speaker lineup for RE-PAX
            India.
          </p>
        </div>
      </section>

      {/* JOIN THE CONVERSATION */}
      <section className="relative overflow-hidden bg-white py-28">
        {/* Background Glow */}
        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
          <div className="flex items-center justify-center gap-5">
            <span className="h-[2px] w-12 bg-red-500 sm:w-20" />

            <span className="font-poppins text-xs sm:text-sm md:text-base font-medium uppercase tracking-[0.18em] text-red-500 text-center whitespace-nowrap">
              Join The Conversation
            </span>

            <span className="h-[2px] w-12 bg-red-500 sm:w-20" />
          </div>

          <h2 className="mt-5 font-serif text-2xl sm:text-3xl md:text-4xl font-bold leading-tight tracking-tight text-slate-900">
            <span className="block">Shape The Future Of</span>

            <span className="mt-2 block text-[#174d6d]">
              Renewable Energy
            </span>
          </h2>

          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-gradient-to-r from-orange-500 to-cyan-500"></div>

          <p className="mx-auto mt-8 max-w-3xl text-lg leading-9 text-slate-600">
            The future of renewable energy will be shaped by collaboration,
            innovation and shared knowledge. Every speaker brings a unique
            perspective that inspires businesses, policymakers and future
            leaders to accelerate the clean energy transition.
          </p>

          <p className="mx-auto mt-6 max-w-3xl text-lg leading-9 font-medium text-slate-700">
            Be part of the conversations that matter.
            <br />
            Share your expertise. Inspire the industry. Shape the future.
          </p>

          {/* Buttons */}
          <div className="mt-12 flex flex-wrap justify-center gap-5">
            <button className="rounded-3xl bg-[#174d6d] px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-orange-500">
              Become A Speaker
            </button>

            <button className="rounded-3xl border border-[#174d6d] px-8 py-4 font-semibold text-[#174d6d] transition-all duration-300 hover:bg-[#174d6d] hover:text-white">
              Contact Our Team
            </button>
          </div>
        </div>
      </section>



    </>
  );
}
