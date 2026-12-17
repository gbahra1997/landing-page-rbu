// interface PillarItem {
//   number: string;
//   line1: string;
//   line2: string;
// }

// const PILLARS: PillarItem[] = [
//   {
//     number: '01',
//     line1: 'Expert Faculty &',
//     line2: 'Mentorship',
//   },
//   {
//     number: '02',
//     line1: 'World-Class',
//     line2: 'Infrastructure',
//   },
//   {
//     number: '03',
//     line1: 'Strong Placement',
//     line2: 'Support',
//   },
//   {
//     number: '04',
//     line1: 'Holistic Student',
//     line2: 'Development',
//   },
// ];

// export default function Pillars() {
//   return (
//     <section className="w-full bg-white py-14 sm:py-16">
//       <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Heading & Subtitle */}
//         <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
//           <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] text-[#0F172A] tracking-tight leading-snug">
//             <span className="font-bold">Institutional</span>{' '}
//             <span className="font-normal">Excellence &amp; Pillars</span>
//           </h2>
//           <p className="mt-2.5 font-sans text-[14px] font-normal text-[#475569] leading-relaxed">
//             Four foundational cornerstones empowering every RBU scholar toward global success.
//           </p>
//         </div>

//         {/* 4 Pillar Cards */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
//           {PILLARS.map((pillar) => (
//             <div
//               key={pillar.number}
//               className="rounded-2xl bg-[#F3F3F4] px-6 py-7 sm:px-7 sm:py-8 transition-transform duration-300 hover:-translate-y-1 hover:shadow-sm"
//             >
//               <span className="block font-display text-3xl sm:text-[36px] font-extrabold text-[#DC2626] leading-none tracking-tight">
//                 {pillar.number}
//               </span>
//               <h3 className="mt-3 font-display text-sm sm:text-[15px] font-bold text-[#111827] leading-snug">
//                 <span className="block">{pillar.line1}</span>
//                 <span className="block">{pillar.line2}</span>
//               </h3>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }





interface PillarItem {
  number: string;
  line1: string;
  line2: string;
  mobileLine1?: string;
  mobileLine2?: string;
}

const PILLARS: PillarItem[] = [
  {
    number: '350+',
    line1: 'Expert Faculty &',
    line2: 'Mentorship',
  },
  {
    number: '08+',
    line1: 'World-Class',
    line2: 'Infrastructure',
  },
  {
    number: '10k+',
    line1: 'Strong Placement',
    line2: 'Support',
  },
  {
    number: '200+',
    line1: 'Holistic Student',
    line2: 'Development',
    mobileLine1: 'Holistic',
    mobileLine2: 'Development',
  },
];

export default function Pillars() {
  return (
    <section className="w-full bg-white py-11 sm:py-16">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading & Subtitle */}
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-12">
          <h2 className="font-display text-[22px] sm:text-3xl md:text-[34px] text-[#0F172A] tracking-tight leading-snug">
            <span className="font-bold">Institutional</span>{' '}
            <span className="font-bold sm:font-normal">Excellence &amp; Pillars</span>
          </h2>
          <p className="mt-2 sm:mt-2.5 font-sans text-[12.5px] sm:text-[14px] font-normal text-[#475569] leading-relaxed">
            <span className="sm:hidden">
              Foundational cornerstones empowering every RBU scholar toward global success.
            </span>
            <span className="hidden sm:inline">
              Four foundational cornerstones empowering every RBU scholar toward global success.
            </span>
          </p>
        </div>

        {/* 4 Pillar Cards (2x2 on Mobile, 4-col on Desktop) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className="rounded-2xl bg-[#F8FAFC] sm:bg-[#F3F3F4] border border-slate-200/80 sm:border-transparent px-4 py-5 sm:px-7 sm:py-8 transition-transform duration-300 hover:-translate-y-1 hover:shadow-sm"
            >
              <span className="block font-display text-[26px] sm:text-[36px] font-bold sm:font-extrabold text-[#C81E1E] sm:text-[#DC2626] leading-none tracking-tight">
                {pillar.number}
              </span>
              <h3 className="mt-3 font-display text-[13.5px] sm:text-[15px] font-bold text-[#0F172A] sm:text-[#111827] leading-snug">
                {pillar.mobileLine1 ? (
                  <>
                    <span className="block sm:hidden">{pillar.mobileLine1}</span>
                    <span className="block sm:hidden">{pillar.mobileLine2}</span>
                    <span className="hidden sm:block">{pillar.line1}</span>
                    <span className="hidden sm:block">{pillar.line2}</span>
                  </>
                ) : (
                  <>
                    <span className="block">{pillar.line1}</span>
                    <span className="block">{pillar.line2}</span>
                  </>
                )}
              </h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}