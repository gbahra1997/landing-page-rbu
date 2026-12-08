// 'use client';

// import { useState, useEffect, useCallback } from 'react';
// import Image from 'next/image';

// interface CampusSlide {
//   src: string;
//   alt: string;
// }

// const CAMPUS_SLIDES: CampusSlide[] = [
//   {
//     src: '/campus-life/campus-1.webp',
//     alt: 'Student enjoying campus life at Rayat Bahra University',
//   },
//   {
//     src: '/campus-life/campus-2.webp',
//     alt: 'Rayat Bahra University student portrait',
//   },
//   {
//     src: '/campus-life/campus-3.webp',
//     alt: 'Cultural and student activities at Rayat Bahra University',
//   },
//   {
//     src: '/campus-life/campus-4.webp',
//     alt: 'Vibrant campus community at Rayat Bahra University',
//   },
// ];

// // Clone first 2 slides at the end for an invisible seamless loop reset
// const EXTENDED_SLIDES: CampusSlide[] = [
//   ...CAMPUS_SLIDES,
//   CAMPUS_SLIDES[0],
//   CAMPUS_SLIDES[1],
// ];

// export default function CampusLife() {
//   const [currentIndex, setCurrentIndex] = useState<number>(0);
//   const [isTransitioning, setIsTransitioning] = useState<boolean>(true);
//   const [isPaused, setIsPaused] = useState<boolean>(false);

//   const totalUnique = CAMPUS_SLIDES.length;

//   const slideNext = useCallback(() => {
//     setIsTransitioning(true);
//     setCurrentIndex((prev) => (prev >= totalUnique ? 1 : prev + 1));
//   }, [totalUnique]);

//   // Auto-slide every 3.5 seconds
//   useEffect(() => {
//     if (isPaused) return;
//     const interval = setInterval(slideNext, 3500);
//     return () => clearInterval(interval);
//   }, [isPaused, slideNext]);

//   // Silently reset to index 0 only when the track itself finishes sliding to the cloned boundary
//   const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
//     if (e.target !== e.currentTarget) return;

//     if (currentIndex >= totalUnique) {
//       setIsTransitioning(false);
//       setCurrentIndex(0);
//     }
//   };

//   return (
//     <section
//       id="campus-life"
//       className="w-full bg-gradient-to-r from-[#FDF9F5] via-[#FDF5F3] to-[#FBEFF0] py-14 sm:py-20"
//     >
//       <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
//           {/* LEFT COLUMN: Campus Life Graphic Image & Description */}
//           <div className="lg:col-span-5 space-y-5">
//             <div className="relative h-24 w-48 sm:h-28 sm:w-56">
//               <Image
//                 src="/campus-life/logo.webp"
//                 alt="Campus Life"
//                 fill
//                 sizes="(max-width: 640px) 192px, 224px"
//                 className="object-contain object-left"
//               />
//             </div>

//             <p className="font-sans text-[14px] font-normal text-[#374151] leading-relaxed max-w-sm">
//               Campus life at our university is a vibrant blend of learning, creativity and
//               community. From lively cultural events and sports activities to
//               collaborative study spaces and student-led clubs, every corner inspires
//               growth and connection.
//             </p>
//           </div>

//           {/* RIGHT COLUMN: Smooth 2-Card Staggered Slider */}
//           <div
//             onMouseEnter={() => setIsPaused(true)}
//             onMouseLeave={() => setIsPaused(false)}
//             className="lg:col-span-7 min-w-0 overflow-hidden"
//           >
//             <div
//               onTransitionEnd={handleTransitionEnd}
//               style={{
//                 transform: `translate3d(-${currentIndex * 50}%, 0, 0)`,
//               }}
//               className={`flex items-center ${
//                 isTransitioning
//                   ? 'transition-transform duration-700 ease-in-out'
//                   : ''
//               }`}
//             >
//               {EXTENDED_SLIDES.map((slide, idx) => {
//                 const isShiftedUp = idx % 2 === 1;

//                 return (
//                   <div
//                     key={`${slide.src}-${idx}`}
//                     className="w-1/2 shrink-0 px-2 sm:px-2.5"
//                   >
//                     <div
//                       className={`relative h-72 sm:h-96 w-full overflow-hidden rounded-2xl shadow-lg ${
//                         isShiftedUp ? 'mb-4 sm:mb-8' : 'mt-4 sm:mt-8'
//                       }`}
//                     >
//                       <Image
//                         src={slide.src}
//                         alt={slide.alt}
//                         fill
//                         sizes="(max-width: 1024px) 50vw, 280px"
//                         className="object-cover object-top transition-transform duration-500 hover:scale-105"
//                       />
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }





'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';

interface CampusSlide {
  src: string;
  alt: string;
}

const CAMPUS_SLIDES: CampusSlide[] = [
  {
    src: '/campus-life/campus-1.webp',
    alt: 'Student enjoying campus life at Rayat Bahra University',
  },
  {
    src: '/campus-life/campus-2.webp',
    alt: 'Rayat Bahra University student portrait',
  },
  {
    src: '/campus-life/campus-3.webp',
    alt: 'Cultural and student activities at Rayat Bahra University',
  },
  {
    src: '/campus-life/campus-4.webp',
    alt: 'Vibrant campus community at Rayat Bahra University',
  },
];

// Clone first 2 slides at the end for an invisible seamless loop reset
const EXTENDED_SLIDES: CampusSlide[] = [
  ...CAMPUS_SLIDES,
  CAMPUS_SLIDES[0],
  CAMPUS_SLIDES[1],
];

export default function CampusLife() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isTransitioning, setIsTransitioning] = useState<boolean>(true);
  const [isPaused, setIsPaused] = useState<boolean>(false);

  const totalUnique = CAMPUS_SLIDES.length;

  const slideNext = useCallback(() => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => (prev >= totalUnique ? 1 : prev + 1));
  }, [totalUnique]);

  // Auto-slide every 3.5 seconds
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(slideNext, 3500);
    return () => clearInterval(interval);
  }, [isPaused, slideNext]);

  // Silently reset to index 0 only when the track itself finishes sliding to the cloned boundary
  const handleTransitionEnd = (e: React.TransitionEvent<HTMLDivElement>) => {
    if (e.target !== e.currentTarget) return;

    if (currentIndex >= totalUnique) {
      setIsTransitioning(false);
      setCurrentIndex(0);
    }
  };

  return (
    <section
      id="campus-life"
      className="w-full bg-[#FDF7F7] lg:bg-gradient-to-r lg:from-[#FDF9F5] lg:via-[#FDF5F3] lg:to-[#FBEFF0] py-10 sm:py-14 lg:py-20 overflow-hidden"
    >
      {/* Exact same container alignment as JourneySteps (starts under card 1, ends under card 4) */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-6 items-center">
          {/* LEFT COLUMN: Typography Lockup & Description */}
          <div className="lg:col-span-6 space-y-3 lg:space-y-5 relative z-20">
            {/* MOBILE INLINE HEADING */}
            <h2 className="lg:hidden flex items-baseline gap-2 leading-none">
              <span className="font-[family-name:var(--font-kaushan)] text-[30px] font-normal text-[#C81E1E]">
                Campus
              </span>
              <span className="font-[family-name:var(--font-space-grotesk)] text-[28px] font-bold uppercase tracking-tight text-[#0F172A]">
                LIFE
              </span>
            </h2>

            {/* DESKTOP STACKED OVERLAPPING TYPOGRAPHY */}
            <div
              aria-label="Campus Life"
              className="hidden lg:block select-none relative pt-1"
            >
              <span
                style={{
                  fontSize: '116px',
                  lineHeight: '116px',
                  letterSpacing: '-2.9px',
                  backgroundImage:
                    'linear-gradient(90deg, #F96332 0%, #F43F5E 60%, #E11D48 100%)',
                }}
                className="relative z-10 inline-block whitespace-nowrap pl-10 pr-4 pb-1 font-[family-name:var(--font-kaushan)] font-normal bg-clip-text text-transparent"
              >
                Campus
              </span>
              <span
                style={{
                  fontSize: '152px',
                  lineHeight: '152px',
                  letterSpacing: '-7.6px',
                  color: '#121214',
                }}
                className="relative z-0 -mt-[56px] block font-[family-name:var(--font-space-grotesk)] font-bold uppercase"
              >
                LIFE
              </span>
            </div>

            <p className="font-sans text-[13px] lg:text-[14px] font-normal text-[#475569] lg:text-[#374151] leading-relaxed lg:max-w-md">
              <span className="lg:hidden">
                Campus life at our university is a vibrant blend of learning,
                creativity, and community—from lively cultural events and sports
                to collaborative study spaces and student-led clubs.
              </span>
              <span className="hidden lg:inline">
                Campus life at our university is a vibrant blend of learning,
                creativity and community. From lively cultural events and sports
                activities to collaborative study spaces and student-led clubs,
                every corner inspires growth and connection.
              </span>
            </p>
          </div>

          {/* RIGHT COLUMN: Smooth 2-Card Slider Flush with Right Container Edge */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="lg:col-span-6 min-w-0 overflow-hidden -mx-1.5 lg:-mx-2.5 relative z-10"
          >
            <div
              onTransitionEnd={handleTransitionEnd}
              style={{
                transform: `translate3d(-${currentIndex * 50}%, 0, 0)`,
              }}
              className={`flex items-center ${
                isTransitioning
                  ? 'transition-transform duration-700 ease-in-out'
                  : ''
              }`}
            >
              {EXTENDED_SLIDES.map((slide, idx) => {
                const isShiftedUp = idx % 2 === 1;

                return (
                  <div
                    key={`${slide.src}-${idx}`}
                    className="w-1/2 shrink-0 px-1.5 sm:px-2.5"
                  >
                    <div
                      className={`relative h-40 sm:h-64 lg:h-96 w-full overflow-hidden rounded-2xl border border-slate-200/70 lg:border-none shadow-xs lg:shadow-lg ${
                        isShiftedUp ? 'lg:mb-8' : 'lg:mt-8'
                      }`}
                    >
                      <Image
                        src={slide.src}
                        alt={slide.alt}
                        fill
                        sizes="(max-width: 1024px) 50vw, 280px"
                        className="object-cover object-top transition-transform duration-500 hover:scale-105"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}