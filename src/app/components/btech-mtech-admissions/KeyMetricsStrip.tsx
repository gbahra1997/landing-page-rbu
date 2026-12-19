// // src/app/components/btech-mtech/KeyMetricsStrip.tsx
// 'use client';

// import { useEffect, useRef, useState } from 'react';

// interface MetricItem {
//   value: string;
//   label: string;
//   color: 'red' | 'cream';
// }

// const METRICS: MetricItem[] = [
//   { value: '100+', label: 'Campus Offers', color: 'red' },
//   { value: '1175+', label: 'Recruiters Visited', color: 'cream' },
//   { value: '100+', label: 'Research Fellows', color: 'red' },
//   { value: '700+', label: 'Research Publications', color: 'cream' },
//   { value: '1.25 CR', label: 'Highest Package Offered', color: 'red' },
// ];

// export default function KeyMetricsStrip() {
//   const scrollRef = useRef<HTMLDivElement>(null);
//   const [activeIndex, setActiveIndex] = useState(0);
//   const [isPaused, setIsPaused] = useState(false);

//   const handleScroll = () => {
//     const el = scrollRef.current;
//     if (!el) return;
//     const maxScroll = el.scrollWidth - el.clientWidth;
//     if (maxScroll <= 0) {
//       setActiveIndex(0);
//       return;
//     }
//     const progress = el.scrollLeft / maxScroll;
//     setActiveIndex(Math.round(progress * (METRICS.length - 1)));
//   };

//   const scrollToSlide = (idx: number) => {
//     const el = scrollRef.current;
//     if (!el) return;
//     const target = el.children[idx] as HTMLElement | undefined;
//     if (target) {
//       el.scrollTo({
//         left: target.offsetLeft,
//         behavior: 'smooth',
//       });
//     }
//     setActiveIndex(idx);
//   };

//   useEffect(() => {
//     if (isPaused) return;

//     const timer = setInterval(() => {
//       const el = scrollRef.current;
//       if (!el) return;

//       const maxScroll = el.scrollWidth - el.clientWidth;
//       if (maxScroll <= 0) return; // Desktop grid — no sliding needed

//       const firstChild = el.children[0] as HTMLElement | undefined;
//       const step = firstChild ? firstChild.offsetWidth : el.clientWidth / 2;

//       if (el.scrollLeft + step >= maxScroll + 2) {
//         el.scrollTo({ left: 0, behavior: 'smooth' });
//       } else {
//         el.scrollTo({ left: el.scrollLeft + step, behavior: 'smooth' });
//       }
//     }, 3000);

//     return () => clearInterval(timer);
//   }, [isPaused]);

//   return (
//     <section
//       className="relative w-full bg-[#080C16] py-8 sm:py-10 lg:py-11 shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
//       style={{ fontFamily: "'Montserrat', sans-serif" }}
//     >
//       <div className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-10">
//         {/* Mobile: 2 per view | Tablet (sm/md): 3 per view | Desktop (lg+): 5-column grid */}
//         <div
//           ref={scrollRef}
//           onScroll={handleScroll}
//           onTouchStart={() => setIsPaused(true)}
//           onTouchEnd={() => setIsPaused(false)}
//           onMouseEnter={() => setIsPaused(true)}
//           onMouseLeave={() => setIsPaused(false)}
//           className="flex overflow-x-auto snap-x snap-mandatory scroll-smooth lg:grid lg:grid-cols-5 lg:gap-y-7 lg:gap-x-4 lg:overflow-visible items-center justify-items-center text-center [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
//         >
//           {METRICS.map((item) => (
//             <div
//               key={item.label}
//               className="w-1/2 sm:w-1/3 shrink-0 snap-start lg:w-auto lg:shrink flex flex-col items-center justify-center px-2 sm:px-3 lg:px-0"
//             >
//               <span
//                 className={`text-[30px] sm:text-[36px] lg:text-[42px] xl:text-[46px] font-extrabold leading-none tracking-tight ${
//                   item.color === 'red' ? 'text-[#E11D24]' : 'text-[#F5ECC7]'
//                 }`}
//               >
//                 {item.value}
//               </span>
//               <span className="mt-2 sm:mt-2.5 text-[11px] sm:text-[12px] lg:text-[12.5px] font-semibold tracking-wide text-white whitespace-nowrap">
//                 {item.label}
//               </span>
//             </div>
//           ))}
//         </div>

//         {/* Mobile & Tablet pagination dots */}
//         <div className="flex lg:hidden items-center justify-center gap-2 mt-5">
//           {METRICS.map((item, idx) => (
//             <button
//               key={item.label}
//               type="button"
//               onClick={() => scrollToSlide(idx)}
//               aria-label={`Show ${item.label}`}
//               className={`h-1.5 rounded-full transition-all cursor-pointer ${
//                 activeIndex === idx
//                   ? 'w-5 bg-[#E11D24]'
//                   : 'w-1.5 bg-white/30 hover:bg-white/50'
//               }`}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }




// src/app/components/btech-mtech/KeyMetricsStrip.tsx
'use client';

interface MetricItem {
  value: string;
  label: string;
  color: 'red' | 'cream';
}

const METRICS: MetricItem[] = [
  { value: '100+', label: 'Campus Offers', color: 'red' },
  { value: '1175+', label: 'Recruiters Visited', color: 'cream' },
  { value: '100+', label: 'Research Fellows', color: 'red' },
  { value: '700+', label: 'Research Publications', color: 'cream' },
  { value: '1.25 CR', label: 'Highest Package Offered', color: 'red' },
];

export default function KeyMetricsStrip() {
  // Duplicate items so the track loops seamlessly with no blank gap
  const marqueeItems = [...METRICS, ...METRICS, ...METRICS];

  return (
    <section
      className="relative w-full overflow-hidden bg-[#080C16] py-8 sm:py-10 lg:py-11 shadow-[0_8px_24px_rgba(0,0,0,0.12)]"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      <style jsx>{`
        @keyframes marquee-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-33.3333%);
          }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee-scroll 25s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
      `}</style>

      {/* Subtle left/right edge fade for a polished continuous strip */}
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-16 bg-gradient-to-r from-[#080C16] to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-16 bg-gradient-to-l from-[#080C16] to-transparent" />

      <div className="w-full overflow-hidden">
        <div className="animate-marquee items-center text-center">
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.label}-${idx}`}
              className="flex shrink-0 flex-col items-center justify-center px-8 sm:px-12 lg:px-16"
            >
              <span
                className={`text-[30px] sm:text-[36px] lg:text-[42px] xl:text-[46px] font-extrabold leading-none tracking-tight ${
                  item.color === 'red' ? 'text-[#E11D24]' : 'text-[#F5ECC7]'
                }`}
              >
                {item.value}
              </span>
              <span className="mt-2 sm:mt-2.5 text-[11px] sm:text-[12px] lg:text-[12.5px] font-semibold tracking-wide text-white whitespace-nowrap">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}