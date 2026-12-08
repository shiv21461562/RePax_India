
"use client";

const speakers = [
  {
    id: 1,
    name: "Abhinav Kaushik",
    designation: "Business Development Engineer",
    company: "Viridis",
    bio: "Add bio",
    image: "/speaker/abhinav.jpg",
  },
  {
    id: 2,
    name: "Ajay Yadav",
    designation: "President",
    company: "Renewable Energy Association of Rajasthan",
    bio: "Add bio",
    image: "/speaker/ajay.jpg",
  },
  {
    id: 3,
    name: "Amod Anand",
    designation: "Founder & MD",
    company: "Loom Solar",
    bio: "Add bio",
    image: "/speaker/amod.jpg",
  },
  {
    id: 4,
    name: "Ankur Mahendru",
    designation: "Technical & Marketing Director",
    company: "Usha Shriram Solar",
    bio: "Add bio",
    image: "/speaker/ankur.png",
  },
  {
    id: 5,
    name: "Anuranjan Shukla",
    designation: "Director",
    company: "Arsiga solar",
    bio: "Add bio",
    image: "/speaker/anuranjan.jpg",
  },
  {
    id: 6,
    name: "Dr. Bhawani Singh Rathore",
    designation:
      "Chief Technical Mentor | Lead BESS & Renewable Energy Consultant",
    company: "Kriti Productions",
    bio: "Add bio",
    image: "/speaker/bhawani.png",
  },
  {
    id: 7,
    name: "Deepak Kumar M. Fulwani",
    designation: "Professor at Department of Electrical Engineering",
    company: "IIT Jodhpur",
    bio: "Add bio",
    image: "/speaker/deepak.jpg",
  },
  {
    id: 8,
    name: "Ishita Gogia",
    designation: "Associate Director",
    company: "Practice Lead - Renewable Energy, Gallagher",
    bio: "Add bio",
    image: "/speaker/ishita.jpg",
  },
  {
    id: 9,
    name: "Jai Verma",
    designation: "CEO",
    company: "PV&G Engineers Pvt Ltd (Deye Distributor)",
    bio: "Add bio",
    image: "/speaker/jaiverma.jpg",
  },
  {
    id: 10,
    name: "Krishn Gopal Ratawa",
    designation: "AVP Sales",
    company: "Ultravibrant Solar Energy Pvt. Ltd.",
    bio: "Add bio",
    image: "/speaker/krishan.jpg",
  },
  {
    id: 11,
    name: "Mohammad Hussain Khan",
    designation: "Assistant General Manager – Sales",
    company: "INA Solar",
    bio: "Add bio",
    image: "/speaker/mohammd.jpg",
  },
  {
    id: 12,
    name: "Nitin Agarwal",
    designation: "CEO",
    company: "Rajasthan Solar Association",
    bio: "Add bio",
    image: "/speaker/nitin.jpg",
  },
  {
    id: 13,
    name: "Onkar Singh Rajpurohit",
    designation: "",
    company:
      "Secretary, Laghu Udhyog Bharati Solar Division.; Consultant, Jodhpur Solar Society; Director - Solar Pulse - Sunorses Energy Pvt Ltd",
    bio: "Add bio",
    image: "/speaker/onkar.jpg",
  },
  {
    id: 14,
    name: "Pankaj Mishra",
    designation: "BD Head",
    company: "NewEnergie Renewables Limited- Mumbai",
    bio: "Add bio",
    image: "/speaker/pankaj.jpg",
  },
  {
    id: 15,
    name: "Pritesh Mathur",
    designation: "President, Jodhpur Solar Society & Founder",
    company: "Future Energy",
    bio: "Add bio",
    image: "/speaker/pritesh.jpg",
  },
  {
    id: 16,
    name: "Prodyut Ranjan Chakraborty",
    designation: "Professor at Department of Mechanical Engineering",
    company: "IIT Jodhpur",
    bio: "Add bio",
    image: "/speaker/prodyut.png",
  },
  {
    id: 17,
    name: "Richpal Singh",
    designation: "Renewable Energy Professional, Manager",
    company: "Resolven",
    bio: "Add bio",
    image: "/speaker/richpal.jpg",
  },
  {
    id: 18,
    name: "Saurabh Sethi",
    designation: "Director",
    company: "Oneklick Techno Renewable",
    bio: "Add bio",
    image: "/speaker/saurabh.jpg",
  },
  {
    id: 19,
    name: "Shyam Kishore Shrivastava",
    designation: "Vice President - Business Development (BESS)",
    company: "Invergy",
    bio: "Add bio",
    image: "/speaker/shyam.jpg",
  },
  {
    id: 20,
    name: "Surendra Gupta",
    designation: "Assistant Manager – ESS",
    company: "Replus",
    bio: "Add bio",
    image: "/speaker/surendra.jpg",
  },
];

export default function SpeakerDirectory() {
  return (
    <section className="relative isolate overflow-hidden bg-[#061a31] py-16 md:py-20">

      {/* Background Effects */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_30%,rgba(48,91,128,0.42),transparent_65%)]" />

        <div className="absolute -left-40 -top-20 h-[450px] w-[450px] rotate-45 border-l border-white/20 bg-white/[0.03]" />

        <div className="absolute -right-40 bottom-0 h-[450px] w-[450px] rounded-full bg-amber-400/10 blur-[120px]" />

        <div className="absolute bottom-0 left-0 h-[2px] w-full bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
      </div>

      <div className="mx-auto max-w-[1500px] px-5 md:px-10">

        {/* Heading */}
        <div className="mb-14 text-center md:mb-16">

          <div className="mb-3 flex items-center justify-center gap-5">
            <span className="h-[2px] w-14 bg-[#f5b642]" />

            <p className="text-sm font-semibold tracking-[3px] text-white md:text-lg">
              RE PAX India
            </p>

            <span className="h-[2px] w-14 bg-[#f5b642]" />
          </div>

          <h3 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-7xl">
            Our{" "}
            <span className="bg-gradient-to-r from-[#e9a52f] via-[#ffd16a] to-[#e9a52f] bg-clip-text text-transparent">
              Speakers
            </span>
          </h3>

          <p className="mx-auto mt-4 max-w-3xl text-base leading-relaxed text-slate-200 md:text-2xl">
            Hear from industry leaders, policymakers and experts shaping
            India's clean energy future.
          </p>

          <div className="mx-auto mt-5 h-[5px] w-16 rounded-full bg-gradient-to-r from-amber-400 to-yellow-300" />

        </div>

        {/* Speakers Grid */}
        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-4">

          {speakers.map((speaker) => (
            <div
              key={speaker.id}
              className="group relative mx-auto w-full max-w-[350px] overflow-hidden rounded-[23px] border-2 border-slate-400/60 bg-[#071c35] shadow-[0_15px_40px_rgba(0,0,0,0.35)] transition-all duration-500 hover:-translate-y-2 hover:border-amber-400 hover:shadow-[0_20px_45px_rgba(245,182,66,0.18)]"
            >

              {/* Speaker Image */}
              <div className="relative h-[310px] overflow-hidden sm:h-[290px] xl:h-[320px]">

                <img
                  src={speaker.image}
                  alt={speaker.name}
                  loading="lazy"
                  className="h-full w-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />

                {/* Image Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#061a31]/60 via-transparent to-transparent" />

              </div>

              {/* Speaker Information Card */}
              <div className="relative -mt-1 flex min-h-[155px] flex-col rounded-t-[22px] border-t border-slate-400/50 bg-gradient-to-br from-[#102c4b] via-[#061a31] to-[#031326] px-5 pb-5 pt-5">

                {/* Golden Corner */}
                <div className="absolute right-0 top-0 h-0 w-0 border-l-[65px] border-t-[35px] border-l-transparent border-t-[#e9a52f]" />

                {/* Name */}
                <h3 className="relative z-10 pr-8 text-xl font-bold leading-tight text-white md:text-[21px]">
                  {speaker.name}
                </h3>

                {/* Golden Line */}
                <div className="my-3 h-[3px] w-11 shrink-0 rounded-full bg-gradient-to-r from-amber-300 to-amber-500" />

                {/* Designation */}
                {speaker.designation && (
                  <p className="text-sm leading-snug text-slate-100">
                    {speaker.designation}
                  </p>
                )}

                {/* Company */}
                <p className="mt-1 text-sm leading-snug text-slate-300">
                  {speaker.company}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
