// 'use client';

// import { useState, useEffect, useCallback } from 'react';
// import Image from 'next/image';

// interface CampusSlide {
//   src: string;
//   alt: string;
// }

// const CAMPUS_SLIDES: CampusSlide[] = [
//   {
//     src: '/campus-life/1.webp',
//     alt: 'Student enjoying campus life at Rayat Bahra University',
//   },
//   {
//     src: '/campus-life/2.webp',
//     alt: 'Rayat Bahra University student portrait',
//   },
//   {
//     src: '/campus-life/3.webp',
//     alt: 'Cultural and student activities at Rayat Bahra University',
//   },
//   {
//     src: '/campus-life/4.webp',
//     alt: 'Vibrant campus community at Rayat Bahra University',
//   },
// ];

// // Append the first 2 slides at the end for an invisible seamless loop reset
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
//     setCurrentIndex((prev) => prev + 1);
//   }, []);

//   // Auto-slide every 3.5 seconds
//   useEffect(() => {
//     if (isPaused) return;
//     const interval = setInterval(slideNext, 3500);
//     return () => clearInterval(interval);
//   }, [isPaused, slideNext]);

//   // When the slide reaches the cloned boundary, silently snap back to index 0
//   const handleTransitionEnd = () => {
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
//             {/* Track slides by exactly 50% (1 card width) per step */}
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
//                 // Even index = shifted down (Slot 1), Odd index = shifted up (Slot 2)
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
      className="w-full bg-gradient-to-r from-[#FDF9F5] via-[#FDF5F3] to-[#FBEFF0] py-14 sm:py-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT COLUMN: Campus Life Graphic Image & Description */}
          <div className="lg:col-span-5 space-y-5">
            <div className="relative h-24 w-48 sm:h-28 sm:w-56">
              <Image
                src="/campus-life/logo.webp"
                alt="Campus Life"
                fill
                sizes="(max-width: 640px) 192px, 224px"
                className="object-contain object-left"
              />
            </div>

            <p className="font-sans text-[14px] font-normal text-[#374151] leading-relaxed max-w-sm">
              Campus life at our university is a vibrant blend of learning, creativity and
              community. From lively cultural events and sports activities to
              collaborative study spaces and student-led clubs, every corner inspires
              growth and connection.
            </p>
          </div>

          {/* RIGHT COLUMN: Smooth 2-Card Staggered Slider */}
          <div
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            className="lg:col-span-7 min-w-0 overflow-hidden"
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
                    className="w-1/2 shrink-0 px-2 sm:px-2.5"
                  >
                    <div
                      className={`relative h-72 sm:h-96 w-full overflow-hidden rounded-2xl shadow-lg ${
                        isShiftedUp ? 'mb-4 sm:mb-8' : 'mt-4 sm:mt-8'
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