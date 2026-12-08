
"use client";

export default function SpeakerIntro() {
  return (
    <>
    



    
{/* WHY ATTEND */}
<section className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-20 md:py-24">



  <div className="relative mx-auto max-w-7xl px-6">

    {/* HEADING */}
    <div className="text-center">

      <div className="flex items-center justify-center gap-5">
        <span className="h-[2px] w-14 bg-yellow-500 sm:w-20" />

        <p className="whitespace-nowrap font-poppins text-sm font-semibold tracking-[0.22em] text-[#b88727] sm:text-base">
          WHY ATTEND
        </p>

        <span className="h-[2px] w-14 bg-yellow-500 sm:w-20" />
      </div>

    <p className="mt-6 font-serif text-3xl font-bold leading-tight tracking-tight text-[#102c49] sm:text-3xl md:text-4xl">
  Why Attend Speaker Sessions?
</p>

      <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-gradient-to-r from-yellow-400 to-amber-600" />

      <p className="mx-auto mt-6 max-w-3xl text-base leading-8 text-slate-600 md:text-xl">
        Learn directly from global energy pioneers, investors,
        policymakers and innovators shaping the future of renewable energy
        and sustainability.
      </p>

    </div>

    {/* CARDS */}
    <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

      {[
        {
          title: "Industry Leaders",
          text: "Gain insights from CEOs and decision makers driving energy transformation.",
        },
        {
          title: "Global Perspective",
          text: "Explore emerging trends and opportunities from international markets.",
        },
        {
          title: "Innovation Insights",
          text: "Discover breakthrough technologies and future energy solutions.",
        },
        {
          title: "Networking Access",
          text: "Connect with investors, policymakers and industry experts.",
        },
      ].map((item, index) => (
        <div
          key={index}
    className="
  group relative overflow-hidden
  rounded-2xl
  border border-[#1D5271]
  bg-[#1D5271]
  px-7 py-8
  shadow-[0_10px_30px_rgba(15,40,65,0.16)]
  transition-colors duration-300
  hover:border-yellow-400
"
        >

          {/* CONTENT */}
          <div className="relative z-10">

            {/* GOLDEN ACCENT */}
            <div className="mb-7 h-1 w-12 rounded-full bg-gradient-to-r from-yellow-300 to-amber-500 transition-all duration-300 group-hover:w-20" />

            {/* TITLE */}
            <h3 className="text-2xl font-bold leading-tight text-white">
              {item.title}
            </h3>

            {/* DIVIDER */}
            <div className="mt-6 h-px w-full bg-white/15" />

            {/* DESCRIPTION */}
            <p className="mt-6 text-base leading-8 text-slate-300">
              {item.text}
            </p>

          </div>

          {/* BOTTOM GOLDEN ACCENT */}
          <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full" />

        </div>
      ))}

    </div>

  </div>
</section>






{/* LEARN FROM INDUSTRY LEADERS */}
<section className="relative overflow-hidden bg-gradient-to-br from-[#1b4f6d] via-[#225879] to-[#153f59] py-20 md:py-24">

  {/* GRID BACKGROUND */}
  <div
    className="absolute inset-0 opacity-[0.05]"
    style={{
      backgroundImage: `
        linear-gradient(rgba(255,255,255,.10) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255,255,255,.10) 1px, transparent 1px)
      `,
      backgroundSize: "60px 60px",
    }}
  />

  <div className="relative z-10 mx-auto max-w-7xl px-6">

    {/* HEADING */}
    <div className="mx-auto max-w-5xl text-center">

      <div className="flex items-center justify-center gap-4 sm:gap-5">
        <span className="h-[2px] w-12 bg-yellow-400 sm:w-20" />

        <p className="whitespace-nowrap font-poppins text-xs font-semibold uppercase tracking-[0.16em] text-white sm:text-base sm:tracking-[0.18em]">
          Learn From Industry Leaders
        </p>

        <span className="h-[2px] w-12 bg-yellow-400 sm:w-20" />
      </div>

      <p className="mt-6 font-serif text-3xl font-bold leading-tight tracking-tight text-white sm:text-4xl md:text-5xl">
        Learn from Industry Leaders,
        <span className="mt-2 block bg-gradient-to-r from-[#FFD166] via-white to-[#9BE7FF] bg-clip-text text-transparent">
          Innovators & Policymakers
        </span>
      </p>

      <div className="mx-auto mt-7 h-1 w-24 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400" />

      <p className="mx-auto mt-7 max-w-4xl text-base leading-8 text-white/85 md:text-xl md:leading-9">
        Through keynote addresses, panel discussions, fireside chats and
        technical sessions, RE-PAX India brings together government
        officials, CEOs, investors, technology pioneers and sustainability
        experts who share practical insights, market trends and
        future-ready strategies shaping the renewable energy industry.
      </p>

    </div>

    {/* CARDS */}
    <div className="mt-16 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">

      {[
        {
          title: "Keynote Addresses",
          desc: "Visionary sessions from industry leaders shaping India's renewable energy future.",
        },
        {
          title: "Panel Discussions",
          desc: "Interactive discussions with policymakers, CEOs and market experts.",
        },
        {
          title: "Fireside Chats",
          desc: "Exclusive conversations sharing real business experiences and innovation stories.",
        },
        {
          title: "Technical Sessions",
          desc: "Deep dives into emerging technologies, engineering solutions and real-world case studies.",
        },
      ].map((item, index) => (
        <div
          key={index}
          className="
            group
            relative
            overflow-hidden
            rounded-2xl
            border border-transparent
            bg-white
            px-7 py-6
            shadow-[0_8px_25px_rgba(0,0,0,0.12)]
            transition-all duration-300
            hover:border-yellow-400
          "
        >

          <div className="relative z-10">

            {/* GOLDEN LINE */}
            <div className="mb-6 h-1 w-12 rounded-full bg-yellow-500 transition-all duration-300 group-hover:w-20" />

            {/* TITLE */}
            <h3 className="text-2xl font-bold leading-tight text-[#174d6d]">
              {item.title}
            </h3>

            {/* DIVIDER */}
            <div className="mt-5 h-px w-full bg-slate-200" />

            {/* DESCRIPTION */}
            <p className="mt-5 text-base leading-7 text-slate-600">
              {item.desc}
            </p>

          </div>

          {/* BOTTOM GOLDEN LINE */}
          <div className="absolute bottom-0 left-0 h-[3px] w-0 bg-yellow-400 transition-all duration-300 group-hover:w-full" />

        </div>
      ))}

    </div>

  </div>
</section>




    </>
  );
}