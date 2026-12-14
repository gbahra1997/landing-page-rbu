// import { BadgeCheck } from 'lucide-react';

// export default function TopBar() {
//   return (
//     <div className="w-full bg-[#0A0F1A] lg:bg-[#0A0E17] text-white border-b border-white/10">
//       <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-2 sm:py-2.5 flex flex-row items-center justify-between gap-2">
//         {/* Left Side */}
//         <div className="flex items-center gap-2 sm:gap-3.5 font-sans text-[10px] sm:text-[12px] leading-none">
//           <span className="font-semibold sm:font-medium tracking-wide text-[#F4B8B8] uppercase">
//             <span className="sm:hidden">ADMISSIONS 2027-28</span>
//             <span className="hidden sm:inline">
//               ADMISSIONS OPEN FOR SESSION 2027-28
//             </span>
//           </span>

//           <span
//             aria-hidden="true"
//             className="hidden sm:inline-block h-3.5 w-[1px] bg-white/30"
//           />

//           <a
//             href="tel:18001802040"
//             className="hidden sm:inline text-gray-200 hover:text-white transition-colors"
//           >
//             Toll-Free:{' '}
//             <span className="font-bold text-white tracking-wide">
//               1800-180-2040
//             </span>
//           </a>
//         </div>

//         {/* Right Side */}
//         <div className="flex items-center gap-3 sm:gap-5 font-display text-[10px] font-semibold leading-none">
//           <a
//             href="tel:18001802040"
//             className="sm:hidden text-white font-bold tracking-wide"
//           >
//             1800-180-2040
//           </a>

//           <a
//             href="#apply-form"
//             className="hidden sm:inline text-white hover:text-gray-300 transition-colors"
//           >
//             Admission Helpdesk
//           </a>

//           <div className="hidden sm:flex items-center gap-1.5 text-[#F3E5AB]">
//             <BadgeCheck className="w-4 h-4 text-[#F3E5AB] shrink-0" />
//             <span>NAAC A+ Accredited</span>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }





import { BadgeCheck } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="w-full bg-[#0A0F1A] lg:bg-[#0A0E17] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-2 sm:py-2.5 flex flex-row items-center justify-between gap-2">
        {/* Left Side */}
        <div className="flex items-center gap-1.5 sm:gap-3.5 font-sans text-[10.5px] sm:text-[12px] leading-none">
          {/* Mobile: ADMISSIONS 2026-27 • 1800-180-2040 */}
          <span className="sm:hidden font-semibold tracking-wide text-white uppercase">
            ADMISSIONS 2026-27
          </span>
          <span aria-hidden="true" className="sm:hidden text-white/60">
            •
          </span>
          <a
            href="tel:18001802040"
            className="sm:hidden font-semibold tracking-wide text-white"
          >
            1800-180-2040
          </a>

          {/* Desktop: Unchanged */}
          <span className="hidden sm:inline font-medium tracking-wide text-[#F4B8B8] uppercase">
            ADMISSIONS OPEN FOR SESSION 2027-28
          </span>

          <span
            aria-hidden="true"
            className="hidden sm:inline-block h-3.5 w-[1px] bg-white/30"
          />

          <a
            href="tel:18001802040"
            className="hidden sm:inline text-gray-200 hover:text-white transition-colors"
          >
            Toll-Free:{' '}
            <span className="font-bold text-white tracking-wide">
              1800-180-2040
            </span>
          </a>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-3 sm:gap-5 font-display text-[10px] font-semibold leading-none">
          {/* Mobile: NAAC Pill Badge */}
          <span className="sm:hidden inline-flex items-center rounded-md bg-[#1C2333] border border-white/10 px-2.5 py-1 font-sans text-[10px] font-bold tracking-wider text-white uppercase">
            NAAC
          </span>

          {/* Desktop: Unchanged */}
          <a
            href="#apply-form"
            className="hidden sm:inline text-white hover:text-gray-300 transition-colors"
          >
            Admission Helpdesk
          </a>

          <div className="hidden sm:flex items-center gap-1.5 text-[#F3E5AB]">
            <BadgeCheck className="w-4 h-4 text-[#F3E5AB] shrink-0" />
            <span>NAAC A+ Accredited</span>
          </div>
        </div>
      </div>
    </div>
  );
}