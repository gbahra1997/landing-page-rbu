// import { Check, Star } from 'lucide-react';

// export default function HighlightsStrip() {
//   return (
//     <section className="w-full bg-white py-6 sm:py-8">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Outer Rounded Container with Subtle Gradient & Border */}
//         <div className="relative overflow-hidden rounded-2xl border border-gray-200/80 bg-gradient-to-r from-[#FDF4F5] via-[#FAFBFD] to-[#F2F6FC] p-5 sm:p-6 lg:px-8 lg:py-6 shadow-xs">
//           {/* Decorative Soft Radial Circles */}
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute -left-10 -top-12 h-48 w-48 rounded-full bg-[#F8D7DA]/40 blur-xl"
//           />
//           <div
//             aria-hidden="true"
//             className="pointer-events-none absolute -right-10 -bottom-12 h-48 w-48 rounded-full bg-[#DBEAFE]/50 blur-xl"
//           />

//           <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
//             {/* LEFT: QS World University Rankings */}
//             <div className="lg:col-span-3 flex flex-col items-center lg:items-start text-center lg:text-left space-y-2">
//               <div className="flex items-center gap-1.5">
//                 <span className="h-2 w-2 rounded-full bg-[#C8102E]" />
//                 <span className="font-sans text-[11px] font-extrabold uppercase tracking-wider text-gray-800">
//                   QS WORLD UNIVERSITY RANKINGS
//                 </span>
//               </div>

//               <div className="inline-flex items-center gap-1.5 rounded-full bg-[#A6192E] px-3.5 py-1 font-sans text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
//                 <Star className="w-3 h-3 fill-[#FBBF24] text-[#FBBF24]" />
//                 <span>OFFICIAL 2027 EDITION</span>
//               </div>

//               <div className="pt-0.5">
//                 <p className="font-sans text-[11px] font-extrabold uppercase tracking-wide text-[#B45309]">
//                   INDIA&apos;S PRIDE • GLOBAL BENCHMARK
//                 </p>
//                 <p className="font-sans text-[10px] font-medium uppercase tracking-wider text-gray-500">
//                   RECOGNIZED WORLDWIDE
//                 </p>
//               </div>
//             </div>

//             {/* CENTER: Corporate Drive & Highest CTC Split Card */}
//             <div className="lg:col-span-6">
//               <div className="rounded-xl bg-white p-2 sm:p-2.5 shadow-[0_6px_24px_rgba(0,0,0,0.06)] border border-gray-100 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-stretch">
//                 {/* Left Sub-card: 1,175+ Companies Visited */}
//                 <div className="sm:col-span-5 rounded-lg bg-[#FFFDF9] border border-amber-100/80 p-3.5 flex flex-col justify-between">
//                   <div className="flex items-center justify-between gap-2 font-sans text-[9px] font-bold uppercase tracking-wider">
//                     <span className="flex items-center gap-1 text-[#D97706]">
//                       <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
//                       CORPORATE DRIVE
//                     </span>
//                     <span className="text-gray-400">TOP RECRUITERS</span>
//                   </div>

//                   <div className="my-1.5 font-display text-2xl sm:text-3xl font-black tracking-tight text-[#D97706]">
//                     1,175+
//                   </div>

//                   <p className="font-sans text-[10px] font-extrabold uppercase tracking-wide text-gray-800">
//                     COMPANIES VISITED{' '}
//                     <span className="font-semibold text-gray-400">| ON-CAMPUS</span>
//                   </p>
//                 </div>

//                 {/* Right Sub-card: ₹1.25 CR Highest Package */}
//                 <div className="sm:col-span-7 rounded-lg bg-gradient-to-r from-[#B91C1C] via-[#991B1B] to-[#6B1218] p-3.5 sm:p-4 text-white flex flex-col justify-between shadow-inner">
//                   <div>
//                     <span className="inline-block rounded bg-white/15 px-2 py-0.5 font-sans text-[9px] font-bold uppercase tracking-wider text-white">
//                       HIGHEST CTC
//                     </span>
//                   </div>

//                   <div className="my-1 flex flex-wrap items-baseline gap-2">
//                     <span className="font-display text-2xl sm:text-3xl xl:text-[32px] font-black tracking-tight leading-none">
//                       ₹1.25 CR
//                     </span>
//                     <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-red-100">
//                       HIGHEST PACKAGE
//                     </span>
//                   </div>

//                   <div className="flex items-center gap-1.5 font-sans text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-red-100/90">
//                     <Check className="w-3 h-3 text-red-200 shrink-0" />
//                     <span>OFFERED BY TOP MULTINATIONALS</span>
//                   </div>
//                 </div>
//               </div>
//             </div>

//             {/* RIGHT: Research & Academic Metrics */}
//             <div className="lg:col-span-3 grid grid-cols-2 gap-4 lg:pl-2">
//               {/* Research */}
//               <div className="space-y-1">
//                 <div className="flex items-center gap-1.5">
//                   <span className="h-1.5 w-1.5 rounded-full bg-[#C8102E]" />
//                   <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-gray-500">
//                     RESEARCH
//                   </span>
//                 </div>
//                 <div className="font-display text-2xl sm:text-[26px] font-black text-[#C8102E] leading-none">
//                   120+
//                 </div>
//                 <div className="pt-0.5">
//                   <p className="font-sans text-[11px] font-extrabold uppercase text-gray-900 leading-tight">
//                     QUANTUM LABS
//                   </p>
//                   <p className="font-sans text-[10px] font-bold uppercase text-[#C8102E] leading-tight">
//                     &amp; R&amp;D HUBS
//                   </p>
//                 </div>
//               </div>

//               {/* Academic */}
//               <div className="space-y-1">
//                 <div className="flex items-center gap-1.5">
//                   <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
//                   <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-gray-500">
//                     ACADEMIC
//                   </span>
//                 </div>
//                 <div className="font-display text-2xl sm:text-[26px] font-black text-[#D97706] leading-none">
//                   200+
//                 </div>
//                 <div className="pt-0.5">
//                   <p className="font-sans text-[11px] font-extrabold uppercase text-gray-900 leading-tight">
//                     GLOBAL PROGRAMS
//                   </p>
//                   <p className="font-sans text-[10px] font-bold uppercase text-[#C8102E] leading-tight">
//                     35+ COUNTRIES
//                   </p>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }





import Image from 'next/image';
import { Check, Star } from 'lucide-react';

export default function HighlightsStrip() {
  return (
    <section className="w-full bg-white py-6 sm:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Outer Rounded Container with Background Image & Border */}
        <div className="relative overflow-hidden rounded-2xl border border-gray-200/80 p-5 sm:p-6 lg:px-8 lg:py-6 shadow-xs">
          {/* Background Image */}
          <Image
            src="/strip/bg.webp"
            alt=""
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center"
          />

          <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* LEFT: QS World University Rankings */}
            <div className="lg:col-span-3 flex flex-col items-center lg:items-start text-center lg:text-left space-y-2">
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[#C8102E]" />
                <span className="font-sans text-[11px] font-extrabold uppercase tracking-wider text-gray-800">
                  QS WORLD UNIVERSITY RANKINGS
                </span>
              </div>

              <div className="inline-flex items-center gap-1.5 rounded-full bg-[#A6192E] px-3.5 py-1 font-sans text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
                <Star className="w-3 h-3 fill-[#FBBF24] text-[#FBBF24]" />
                <span>OFFICIAL 2027 EDITION</span>
              </div>

              <div className="pt-0.5">
                <p className="font-sans text-[11px] font-extrabold uppercase tracking-wide text-[#B45309]">
                  INDIA&apos;S PRIDE • GLOBAL BENCHMARK
                </p>
                <p className="font-sans text-[10px] font-medium uppercase tracking-wider text-gray-500">
                  RECOGNIZED WORLDWIDE
                </p>
              </div>
            </div>

            {/* CENTER: Corporate Drive & Highest CTC Split Card */}
            <div className="lg:col-span-6">
              <div className="rounded-xl bg-white p-2 sm:p-2.5 shadow-[0_6px_24px_rgba(0,0,0,0.06)] border border-gray-100 grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-stretch">
                {/* Left Sub-card: 1,175+ Companies Visited */}
                <div className="sm:col-span-5 rounded-lg bg-[#FFFDF9] border border-amber-100/80 p-3.5 flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-2 font-sans text-[9px] font-bold uppercase tracking-wider">
                    <span className="flex items-center gap-1 text-[#D97706]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
                      CORPORATE DRIVE
                    </span>
                    <span className="text-gray-400">TOP RECRUITERS</span>
                  </div>

                  <div className="my-1.5 font-display text-2xl sm:text-3xl font-black tracking-tight text-[#D97706]">
                    1,175+
                  </div>

                  <p className="font-sans text-[10px] font-extrabold uppercase tracking-wide text-gray-800">
                    COMPANIES VISITED{' '}
                    <span className="font-semibold text-gray-400">| ON-CAMPUS</span>
                  </p>
                </div>

                {/* Right Sub-card: ₹1.25 CR Highest Package */}
                <div className="sm:col-span-7 rounded-lg bg-gradient-to-r from-[#B91C1C] via-[#991B1B] to-[#6B1218] p-3.5 sm:p-4 text-white flex flex-col justify-between shadow-inner">
                  <div>
                    <span className="inline-block rounded bg-white/15 px-2 py-0.5 font-sans text-[9px] font-bold uppercase tracking-wider text-white">
                      HIGHEST CTC
                    </span>
                  </div>

                  <div className="my-1 flex flex-wrap items-baseline gap-2">
                    <span className="font-display text-2xl sm:text-3xl xl:text-[32px] font-black tracking-tight leading-none">
                      ₹1.25 CR
                    </span>
                    <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-red-100">
                      HIGHEST PACKAGE
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 font-sans text-[9px] sm:text-[10px] font-semibold uppercase tracking-wider text-red-100/90">
                    <Check className="w-3 h-3 text-red-200 shrink-0" />
                    <span>OFFERED BY TOP MULTINATIONALS</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: Research & Academic Metrics */}
            <div className="lg:col-span-3 grid grid-cols-2 gap-4 lg:pl-2">
              {/* Research */}
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8102E]" />
                  <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-gray-500">
                    RESEARCH
                  </span>
                </div>
                <div className="font-display text-2xl sm:text-[26px] font-black text-[#C8102E] leading-none">
                  120+
                </div>
                <div className="pt-0.5">
                  <p className="font-sans text-[11px] font-extrabold uppercase text-gray-900 leading-tight">
                    QUANTUM LABS
                  </p>
                  <p className="font-sans text-[10px] font-bold uppercase text-[#C8102E] leading-tight">
                    &amp; R&amp;D HUBS
                  </p>
                </div>
              </div>

              {/* Academic */}
              <div className="space-y-1">
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D97706]" />
                  <span className="font-sans text-[10px] font-bold uppercase tracking-wider text-gray-500">
                    ACADEMIC
                  </span>
                </div>
                <div className="font-display text-2xl sm:text-[26px] font-black text-[#D97706] leading-none">
                  200+
                </div>
                <div className="pt-0.5">
                  <p className="font-sans text-[11px] font-extrabold uppercase text-gray-900 leading-tight">
                    GLOBAL PROGRAMS
                  </p>
                  <p className="font-sans text-[10px] font-bold uppercase text-[#C8102E] leading-tight">
                    35+ COUNTRIES
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}