// import { Phone } from 'lucide-react';

// export default function CtaSection() {
//   return (
//     <section className="w-full bg-white pb-16 sm:pb-20 pt-2">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="rounded-2xl bg-[#E31E24] px-6 py-9 sm:px-12 sm:py-11 shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-7">
//           {/* Left Copy */}
//           <div className="max-w-xl">
//             <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] text-white leading-[1.15] tracking-tight">
//               <span className="font-bold">Secure Your</span>{' '}
//               <span className="font-normal">
//                 Academic Seat &amp; Scholarship Today
//               </span>
//             </h2>
//             <p className="mt-2.5 font-sans text-[14px] font-normal text-white/90 leading-relaxed">
//               Applications for 2027 Phase-1 are closing soon. Apply early to lock your
//               merit scholarship tier.
//             </p>
//           </div>

//           {/* Right Action Buttons */}
//           <div className="flex flex-wrap items-center gap-3.5 shrink-0">
//             <a
//               href="#apply-form"
//               className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3.5 font-display text-[12px] font-bold uppercase tracking-wide text-[#E31E24] shadow-sm hover:bg-gray-100 transition-colors"
//             >
//               APPLY ONLINE NOW
//             </a>

//             <a
//               href="tel:18001802040"
//               className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A0E17] px-6 py-3.5 font-display text-sm sm:text-base font-bold tracking-tight text-white shadow-sm hover:bg-gray-900 transition-colors"
//             >
//               <Phone className="w-4 h-4 text-[#F3E5AB] shrink-0" />
//               <span>1800-180-2040</span>
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }




import { Phone } from 'lucide-react';

export default function CtaSection() {
  return (
    <section className="w-full bg-[#B91C1C] lg:bg-white py-10 lg:pb-20 lg:pt-2">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:rounded-2xl lg:bg-[#E31E24] px-0 py-0 lg:px-12 lg:py-11 lg:shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-6 lg:gap-7 text-center lg:text-left">
          {/* Left Copy */}
          <div className="max-w-xl mx-auto lg:mx-0">
            <h2 className="font-display text-[23px] sm:text-3xl md:text-[34px] text-white leading-[1.22] lg:leading-[1.15] tracking-tight">
              <span className="font-bold">
                <span className="lg:hidden">
                  Secure Your Academic <br />
                  Seat &amp; Scholarship Today
                </span>
                <span className="hidden lg:inline">Secure Your</span>
              </span>{' '}
              <span className="hidden lg:inline font-normal">
                Academic Seat &amp; Scholarship Today
              </span>
            </h2>
            <p className="mt-2.5 font-sans text-[12.5px] lg:text-[14px] font-normal text-white/90 leading-relaxed max-w-sm lg:max-w-none mx-auto lg:mx-0">
              <span className="lg:hidden">
                Applications for 2027 Phase 1 are closing soon. Apply early to
                lock your merit scholarship tier.
              </span>
              <span className="hidden lg:inline">
                Applications for 2027 Phase-1 are closing soon. Apply early to
                lock your merit scholarship tier.
              </span>
            </p>
          </div>

          {/* Right Action Buttons */}
          <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3 lg:gap-3.5 shrink-0 w-full lg:w-auto">
            <a
              href="#apply-form"
              className="w-full lg:w-auto inline-flex items-center justify-center rounded-full lg:rounded-xl bg-white px-6 py-3.5 font-display text-[12.5px] lg:text-[12px] font-bold uppercase tracking-wide text-[#0F172A] lg:text-[#E31E24] shadow-sm hover:bg-gray-100 transition-colors"
            >
              APPLY ONLINE NOW
            </a>

            <a
              href="tel:18001802040"
              className="w-full lg:w-auto inline-flex items-center justify-center gap-2 rounded-full lg:rounded-xl bg-[#0F172A] lg:bg-[#0A0E17] px-6 py-3.5 font-display text-[14px] lg:text-base font-bold tracking-tight text-white shadow-sm hover:bg-gray-900 transition-colors"
            >
              <Phone className="w-4 h-4 text-white lg:text-[#F3E5AB] shrink-0" />
              <span>1800-180-2040</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}