// import Image from 'next/image';

// interface InfraCardItem {
//   image: string;
//   title: string;
//   description: string;
//   tag: string;
// }

// const INFRA_CARDS: InfraCardItem[] = [
//   {
//     image: '/infra/2.webp',
//     title: '120+ Advanced Labs',
//     description:
//       'Quantum computing clusters, AI development suites, robotics testbeds, and biomedical instrumentation.',
//     tag: 'EXPLORE RESEARCH BAYS',
//   },
//   {
//     image: '/infra/3.webp',
//     title: '24/7 Digital Library',
//     description:
//       'Over 250,000 physical volumes, seamless access to IEEE, Springer, and global open-access repositories.',
//     tag: 'LEARNING COMMONS',
//   },
//   {
//     image: '/infra/1.webp',
//     title: 'Olympic Sports Arena',
//     description:
//       'Full-size athletic tracks, badminton arenas, multi-turf football stadium, and professional indoor gymnasium.',
//     tag: 'ATHLETIC COMPLEXES',
//   },
//   {
//     image: '/infra/4.webp',
//     title: 'Modern Living Spaces',
//     description:
//       'Fully air-conditioned residential towers with multi-cuisine dining, medical care center, and secure access.',
//     tag: 'RESIDENTIAL SPECS',
//   },
// ];

// export default function Infrastructure() {
//   return (
//     <section id="infrastructure" className="w-full bg-white py-16 sm:py-20">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Heading & Subtitle */}
//         <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
//           <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] text-[#0F172A] tracking-tight leading-snug">
//             <span className="font-bold">World-Class</span>{' '}
//             <span className="font-normal">Campus Infrastructure</span>
//           </h2>
//           <p className="mt-2.5 font-sans text-[14px] font-normal text-[#475569] leading-relaxed max-w-xl mx-auto">
//             Known for its academic excellence, cutting-edge research, and industry
//             immersion, Rayat Bahra University boasts world-class
//             infrastructure sprawling over an expansive green campus.
//           </p>
//         </div>

//         {/* Main Bento Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
//           {/* LEFT COLUMN: Crimson Stats Card + Student Photo */}
//           <div className="lg:col-span-5 flex flex-col overflow-hidden rounded-2xl bg-[#E31E24] text-white shadow-lg">
//             {/* Top 3 Stacked Stats */}
//             <div className="divide-y divide-white/15 px-6 sm:px-8">
//               <div className="py-5 sm:py-6">
//                 <span className="block font-display text-3xl sm:text-4xl font-black tracking-tight leading-none">
//                   3,000+
//                 </span>
//                 <span className="mt-1.5 block font-sans text-[12px] font-medium text-red-100 leading-tight">
//                   Hostel <br />
//                   Capacity
//                 </span>
//               </div>

//               <div className="py-5 sm:py-6">
//                 <span className="block font-display text-3xl sm:text-4xl font-black tracking-tight leading-none">
//                   35+
//                 </span>
//                 <span className="mt-1.5 block font-sans text-[10px] font-bold uppercase tracking-wider text-red-100 leading-tight">
//                   COUNTRIES <br />
//                   REPRESENTED
//                 </span>
//               </div>

//               <div className="py-5 sm:py-6">
//                 <span className="block font-display text-3xl sm:text-4xl font-black tracking-tight leading-none">
//                   1,175+
//                 </span>
//                 <span className="mt-1.5 block font-sans text-[12px] font-medium text-red-100 leading-tight">
//                   Recruiters <br />
//                   Visited
//                 </span>
//               </div>
//             </div>

//             {/* Bottom Photo with Overlay Caption */}
//             <div className="relative min-h-[280px] sm:min-h-[320px] flex-1 w-full">
//               <Image
//                 src="/infra/girl.webp"
//                 alt="Rayat Bahra University student on campus"
//                 fill
//                 sizes="(max-width: 1024px) 100vw, 420px"
//                 className="object-cover object-top"
//               />
//               <div
//                 aria-hidden="true"
//                 className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
//               />
//               <span className="absolute bottom-3.5 left-4 z-10 font-sans text-[11px] font-medium text-white/95">
//                 Innovation &amp; Incubation Ecosystem
//               </span>
//             </div>
//           </div>

//           {/* RIGHT COLUMN: Dark Smart Campus Header Card + 2x2 Facility Grid */}
//           <div className="lg:col-span-7 flex flex-col gap-5">
//             {/* Dark Navy Banner Card */}
//             <div className="rounded-2xl bg-[#0F172A] px-6 py-7 sm:px-8 sm:py-8 text-white shadow-md">
//               <h3 className="font-display text-xl sm:text-2xl font-extrabold leading-snug">
//                 200+ Acres Lush Green <br />
//                 Smart Campus
//               </h3>
//               <p className="mt-2.5 font-sans text-[12px] font-normal text-gray-300 leading-relaxed max-w-lg">
//                 Equipped with Wi-Fi enabled digital zones, solar-powered facilities, and
//                 serene avenues designed for immersive collaborative discovery.
//               </p>
//             </div>

//             {/* 2x2 Infrastructure Cards */}
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 flex-1">
//               {INFRA_CARDS.map((card) => (
//                 <div
//                   key={card.title}
//                   className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-gray-200/80 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
//                 >
//                   {/* Top Image */}
//                   <div className="relative h-40 sm:h-44 w-full overflow-hidden bg-gray-100">
//                     <Image
//                       src={card.image}
//                       alt={card.title}
//                       fill
//                       sizes="(max-width: 640px) 100vw, 320px"
//                       className="object-cover transition-transform duration-500 group-hover:scale-105"
//                     />
//                   </div>

//                   {/* Card Body */}
//                   <div className="flex flex-1 flex-col justify-between p-5">
//                     <div>
//                       <h4 className="font-display text-sm sm:text-base font-bold text-[#111827]">
//                         {card.title}
//                       </h4>
//                       <p className="mt-1.5 font-sans text-[12px] font-normal text-gray-500 leading-relaxed">
//                         {card.description}
//                       </p>
//                     </div>

//                     <span className="mt-4 inline-block font-display text-[10px] font-bold uppercase tracking-wider text-[#D31126]">
//                       {card.tag}
//                     </span>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


import Image from 'next/image';

interface InfraCardItem {
  image: string;
  title: string;
  mobileTitle: string;
  description: string;
  tag: string;
  mobileTag: string;
}

const INFRA_CARDS: InfraCardItem[] = [
  {
    image: '/infra/2.webp',
    title: '120+ Advanced Labs',
    mobileTitle: '120+ Labs',
    description:
      'Quantum computing clusters, AI development suites, robotics testbeds, and biomedical instrumentation.',
    tag: 'EXPLORE RESEARCH BAYS',
    mobileTag: 'RESEARCH WING',
  },
  {
    image: '/infra/3.webp',
    title: '24/7 Digital Library',
    mobileTitle: '24/7 Library',
    description:
      'Over 250,000 physical volumes, seamless access to IEEE, Springer, and global open-access repositories.',
    tag: 'LEARNING COMMONS',
    mobileTag: 'LEARNING COMMONS',
  },
  {
    image: '/infra/1.webp',
    title: 'Olympic Sports Arena',
    mobileTitle: 'Sports Arena',
    description:
      'Full-size athletic tracks, badminton arenas, multi-turf football stadium, and professional indoor gymnasium.',
    tag: 'ATHLETIC COMPLEXES',
    mobileTag: 'ATHLETIC COMPLEX',
  },
  {
    image: '/infra/4.webp',
    title: 'Modern Living Spaces',
    mobileTitle: 'Living Spaces',
    description:
      'Fully air-conditioned residential towers with multi-cuisine dining, medical care center, and secure access.',
    tag: 'RESIDENTIAL SPECS',
    mobileTag: 'RESIDENTIAL HOSTELS',
  },
];

export default function Infrastructure() {
  return (
    <section
      id="infrastructure"
      className="w-full bg-white py-11 sm:py-16 lg:py-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading & Subtitle */}
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-12">
          <h2 className="font-display text-[23px] sm:text-3xl md:text-[34px] text-[#0F172A] tracking-tight leading-[1.22] sm:leading-snug">
            <span className="font-bold">World-Class</span>
            <br className="lg:hidden" />{' '}
            <span className="font-bold lg:font-normal">
              Campus Infrastructure
            </span>
          </h2>
          <p className="mt-2 sm:mt-2.5 font-sans text-[12.5px] sm:text-[14px] font-normal text-[#475569] leading-relaxed max-w-xl mx-auto">
            <span className="lg:hidden">
              200+ acres lush green smart campus with Wi-Fi enabled zones and
              modern residential spaces.
            </span>
            <span className="hidden lg:inline">
              Known for its academic excellence, cutting-edge research, and
              industry immersion, Rayat Bahra University boasts world-class
              infrastructure sprawling over an expansive green campus.
            </span>
          </p>
        </div>

        {/* MOBILE VIEW: Side-by-Side Crimson Stats + Photo Card, followed by 2x2 Grid */}
        <div className="lg:hidden space-y-4">
          {/* Split Card: Left Crimson Stats + Right Photo */}
          <div className="grid grid-cols-2 overflow-hidden rounded-2xl bg-[#C81E1E] text-white shadow-sm">
            {/* Left Stats Column */}
            <div className="flex flex-col justify-center gap-4 px-5 py-6">
              <div>
                <span className="block font-display text-[24px] font-extrabold tracking-tight leading-none">
                  3,000+
                </span>
                <span className="mt-1 block font-sans text-[9.5px] font-bold uppercase tracking-wider text-white/90">
                  HOSTEL BEDS
                </span>
              </div>

              <div>
                <span className="block font-display text-[24px] font-extrabold tracking-tight leading-none">
                  35+
                </span>
                <span className="mt-1 block font-sans text-[9.5px] font-bold uppercase tracking-wider text-white/90">
                  COUNTRIES
                </span>
              </div>

              <div>
                <span className="block font-display text-[24px] font-extrabold tracking-tight leading-none">
                  1,175+
                </span>
                <span className="mt-1 block font-sans text-[9.5px] font-bold uppercase tracking-wider text-white/90">
                  RECRUITERS
                </span>
              </div>
            </div>

            {/* Right Student Photo */}
            <div className="relative min-h-[225px] w-full">
              <Image
                src="/infra/girl.webp"
                alt="Rayat Bahra University student on campus"
                fill
                sizes="50vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* 2x2 Compact Facility Cards */}
          <div className="grid grid-cols-2 gap-3.5">
            {INFRA_CARDS.map((card) => (
              <div
                key={card.title}
                className="flex flex-col overflow-hidden rounded-2xl bg-[#F8FAFC] border border-slate-200/80 shadow-2xs"
              >
                <div className="relative h-28 w-full overflow-hidden bg-gray-100">
                  <Image
                    src={card.image}
                    alt={card.mobileTitle}
                    fill
                    sizes="50vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-3.5">
                  <h3 className="font-display text-[14px] font-bold text-[#0F172A] leading-snug">
                    {card.mobileTitle}
                  </h3>
                  <span className="mt-1 block font-display text-[9.5px] font-bold uppercase tracking-wider text-[#C81E1E]">
                    {card.mobileTag}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* DESKTOP VIEW: Main Bento Grid (Unchanged) */}
        <div className="hidden lg:grid grid-cols-12 gap-6 items-stretch">
          {/* LEFT COLUMN: Crimson Stats Card + Student Photo */}
          <div className="col-span-5 flex flex-col overflow-hidden rounded-2xl bg-[#E31E24] text-white shadow-lg">
            {/* Top 3 Stacked Stats */}
            <div className="divide-y divide-white/15 px-8">
              <div className="py-6">
                <span className="block font-display text-4xl font-black tracking-tight leading-none">
                  3,000+
                </span>
                <span className="mt-1.5 block font-sans text-[12px] font-medium text-red-100 leading-tight">
                  Hostel <br />
                  Capacity
                </span>
              </div>

              <div className="py-6">
                <span className="block font-display text-4xl font-black tracking-tight leading-none">
                  35+
                </span>
                <span className="mt-1.5 block font-sans text-[10px] font-bold uppercase tracking-wider text-red-100 leading-tight">
                  COUNTRIES <br />
                  REPRESENTED
                </span>
              </div>

              <div className="py-6">
                <span className="block font-display text-4xl font-black tracking-tight leading-none">
                  1,175+
                </span>
                <span className="mt-1.5 block font-sans text-[12px] font-medium text-red-100 leading-tight">
                  Recruiters <br />
                  Visited
                </span>
              </div>
            </div>

            {/* Bottom Photo with Overlay Caption */}
            <div className="relative min-h-[320px] flex-1 w-full">
              <Image
                src="/infra/girl.webp"
                alt="Rayat Bahra University student on campus"
                fill
                sizes="420px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
              />
              <span className="absolute bottom-3.5 left-4 z-10 font-sans text-[11px] font-medium text-white/95">
                Innovation &amp; Incubation Ecosystem
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN: Dark Smart Campus Header Card + 2x2 Facility Grid */}
          <div className="col-span-7 flex flex-col gap-5">
            {/* Dark Navy Banner Card */}
            <div className="rounded-2xl bg-[#0F172A] px-8 py-8 text-white shadow-md">
              <h3 className="font-display text-2xl font-extrabold leading-snug">
                200+ Acres Lush Green <br />
                Smart Campus
              </h3>
              <p className="mt-2.5 font-sans text-[12px] font-normal text-gray-300 leading-relaxed max-w-lg">
                Equipped with Wi-Fi enabled digital zones, solar-powered
                facilities, and serene avenues designed for immersive
                collaborative discovery.
              </p>
            </div>

            {/* 2x2 Infrastructure Cards */}
            <div className="grid grid-cols-2 gap-5 flex-1">
              {INFRA_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-gray-200/80 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  {/* Top Image */}
                  <div className="relative h-44 w-full overflow-hidden bg-gray-100">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="320px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h4 className="font-display text-base font-bold text-[#111827]">
                        {card.title}
                      </h4>
                      <p className="mt-1.5 font-sans text-[12px] font-normal text-gray-500 leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    <span className="mt-4 inline-block font-display text-[10px] font-bold uppercase tracking-wider text-[#D31126]">
                      {card.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}