// 'use client';

// import { Play } from 'lucide-react';

// interface AchieveBannerProps {
//   onWatchTour?: () => void;
//   tourUrl?: string;
// }

// export default function AchieveBanner({
//   onWatchTour,
//   tourUrl = 'https://www.youtube.com/@RayatBahraUniversityMohali',
// }: AchieveBannerProps) {
//   return (
//     <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#1A0508] via-[#6B0D1A] to-[#C8102E] py-16 sm:py-20">
//       {/* Subtle Giant "RBG" Watermark */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none select-none absolute inset-0 flex items-center justify-center"
//       >
//         <span className="font-display text-[120px] sm:text-[170px] font-black tracking-widest text-white/[0.06] leading-none">
//           RBG
//         </span>
//       </div>

//       {/* Foreground Content */}
//       <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
//         <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] uppercase tracking-tight text-white leading-tight">
//           <span className="block font-bold">ACHIEVE BIGGER WITH</span>
//           <span className="block font-light mt-0.5">RBGSET 2027</span>
//         </h2>

//         <p className="mt-3 font-sans text-[12px] font-semibold uppercase tracking-[0.2em] text-red-100/90">
//           UP TO 100% SCHOLARSHIPS AWAIT!
//         </p>

//         {/* Action Buttons */}
//         <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
//           <button
//             type="button"
//             data-open-apply-modal
//             className="w-full sm:w-auto rounded-lg bg-white px-6 py-3 font-display text-[12px] font-bold text-[#991B1B] shadow-md hover:bg-gray-100 transition-colors cursor-pointer"
//           >
//             Apply For Scholarship
//           </button>

//           {onWatchTour ? (
//             <button
//               type="button"
//               onClick={onWatchTour}
//               className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 backdrop-blur-xs px-6 py-3 font-display text-[12px] font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
//             >
//               <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#991B1B]">
//                 <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
//               </span>
//               <span>Watch Campus Tour</span>
//             </button>
//           ) : (
//             <a
//               href={tourUrl}
//               target="_blank"
//               rel="noopener noreferrer"
//               className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 backdrop-blur-xs px-6 py-3 font-display text-[12px] font-semibold text-white hover:bg-white/20 transition-colors"
//             >
//               <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#991B1B]">
//                 <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
//               </span>
//               <span>Watch Campus Tour</span>
//             </a>
//           )}
//         </div>
//       </div>
//     </section>
//   );
// }





'use client';

import { Play, CirclePlay } from 'lucide-react';

interface AchieveBannerProps {
  onWatchTour?: () => void;
  tourUrl?: string;
}

export default function AchieveBanner({
  onWatchTour,
  tourUrl = 'https://www.youtube.com/@RayatBahraUniversityMohali',
}: AchieveBannerProps) {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#0B111E] via-[#5A0E16] to-[#B91C1C] sm:from-[#1A0508] sm:via-[#6B0D1A] sm:to-[#C8102E] py-10 sm:py-20">
      {/* Subtle Giant "RBG" Watermark (Desktop Only) */}
      <div
        aria-hidden="true"
        className="hidden sm:flex pointer-events-none select-none absolute inset-0 items-center justify-center"
      >
        <span className="font-display text-[170px] font-black tracking-widest text-white/[0.06] leading-none">
          RBG
        </span>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-display text-[23px] sm:text-3xl md:text-[34px] uppercase tracking-tight text-white leading-[1.2] sm:leading-tight">
          <span className="block font-extrabold sm:font-bold">
            ACHIEVE BIGGER
          </span>
          <span className="block font-extrabold sm:font-light mt-0.5">
            <span className="sm:hidden">WITH RBG 2027</span>
            <span className="hidden sm:inline">RBGSET 2027</span>
          </span>
        </h2>

        <p className="mt-2 sm:mt-3 font-sans text-[10.5px] sm:text-[12px] font-bold sm:font-semibold uppercase tracking-[0.14em] sm:tracking-[0.2em] text-white/90 sm:text-red-100/90">
          UP TO 100% SCHOLARSHIPS AWAIT!
        </p>

        {/* Action Buttons (Side-by-Side Pills on Mobile, Desktop Unchanged) */}
        <div className="mt-5 sm:mt-7 flex flex-row items-center justify-center gap-2.5 sm:gap-3.5">
          <button
            type="button"
            data-open-apply-modal
            className="flex-1 sm:flex-initial sm:w-auto rounded-full sm:rounded-lg bg-white px-4 py-3 sm:px-6 sm:py-3 font-display text-[12px] font-bold text-[#0F172A] sm:text-[#991B1B] shadow-md hover:bg-gray-100 transition-colors cursor-pointer whitespace-nowrap"
          >
            <span className="sm:hidden">Apply for Scholarship</span>
            <span className="hidden sm:inline">Apply For Scholarship</span>
          </button>

          {onWatchTour ? (
            <button
              type="button"
              onClick={onWatchTour}
              className="flex-1 sm:flex-initial sm:w-auto inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full sm:rounded-lg border border-white/25 bg-[#3B1319]/70 sm:bg-white/10 backdrop-blur-xs px-4 py-3 sm:px-6 sm:py-3 font-display text-[12px] font-bold sm:font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer whitespace-nowrap"
            >
              <CirclePlay className="w-4 h-4 sm:hidden shrink-0 text-white" />
              <span className="hidden sm:flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#991B1B]">
                <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
              </span>
              <span className="sm:hidden">Campus Tour</span>
              <span className="hidden sm:inline">Watch Campus Tour</span>
            </button>
          ) : (
            <a
              href={tourUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial sm:w-auto inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full sm:rounded-lg border border-white/25 bg-[#3B1319]/70 sm:bg-white/10 backdrop-blur-xs px-4 py-3 sm:px-6 sm:py-3 font-display text-[12px] font-bold sm:font-semibold text-white hover:bg-white/20 transition-colors whitespace-nowrap"
            >
              <CirclePlay className="w-4 h-4 sm:hidden shrink-0 text-white" />
              <span className="hidden sm:flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#991B1B]">
                <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
              </span>
              <span className="sm:hidden">Campus Tour</span>
              <span className="hidden sm:inline">Watch Campus Tour</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}