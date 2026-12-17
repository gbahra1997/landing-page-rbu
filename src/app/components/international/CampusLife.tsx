// 'use client';

// import { useRef, useEffect, useState } from 'react';
// import Image from 'next/image';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

// const CAMPUS_SLIDES = [
//   {
//     src: '/international/campus-life/image-1.webp',
//     alt: 'International students walking across Rayat Bahra University campus',
//   },
//   {
//     src: '/international/campus-life/image-2.webp',
//     alt: 'Students collaborating in an engineering and electronics lab',
//   },
//   {
//     src: '/international/campus-life/image-3.webp',
//     alt: 'Student participating in an international cultural runway event',
//   },
//   {
//     src: '/international/campus-life/image-4.webp',
//     alt: 'Graduating international student celebrating convocation day',
//   },
//   {
//     src: '/international/campus-life/image-5.webp',
//     alt: 'Students enjoying campus festival and cultural celebrations',
//   },
//   {
//     src: '/international/campus-life/image-6.webp',
//     alt: 'Graduates in academic regalia posing together on campus',
//   },
// ];

// // Duplicated set for seamless infinite marquee loop
// const LOOPED_SLIDES = [...CAMPUS_SLIDES, ...CAMPUS_SLIDES];

// export default function CampusLife() {
//   const trackRef = useRef<HTMLDivElement | null>(null);
//   const offsetRef = useRef(0);
//   const lastTimeRef = useRef<number | null>(null);
//   const isPausedRef = useRef(false);
//   const isDraggingRef = useRef(false);
//   const dragStartXRef = useRef(0);
//   const dragStartOffsetRef = useRef(0);

//   const [isDragging, setIsDragging] = useState(false);

//   useEffect(() => {
//     let animationFrameId: number;
//     const speedPxPerSecond = 42; // Smooth continuous speed

//     const step = (timestamp: number) => {
//       if (lastTimeRef.current === null) {
//         lastTimeRef.current = timestamp;
//       }
//       const deltaSeconds = (timestamp - lastTimeRef.current) / 1000;
//       lastTimeRef.current = timestamp;

//       const track = trackRef.current;
//       if (track && !isPausedRef.current && !isDraggingRef.current) {
//         const halfWidth = track.scrollWidth / 2;
//         if (halfWidth > 0) {
//           offsetRef.current += speedPxPerSecond * deltaSeconds;
//           if (offsetRef.current >= halfWidth) {
//             offsetRef.current -= halfWidth;
//           }
//           track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
//         }
//       }

//       animationFrameId = requestAnimationFrame(step);
//     };

//     animationFrameId = requestAnimationFrame(step);
//     return () => cancelAnimationFrame(animationFrameId);
//   }, []);

//   const nudgeSlide = (direction: 'prev' | 'next') => {
//     const track = trackRef.current;
//     if (!track) return;
//     const halfWidth = track.scrollWidth / 2;
//     if (halfWidth <= 0) return;

//     const stepSize = 240;
//     offsetRef.current += direction === 'next' ? stepSize : -stepSize;

//     // Wrap cleanly within [0, halfWidth)
//     if (offsetRef.current >= halfWidth) {
//       offsetRef.current -= halfWidth;
//     } else if (offsetRef.current < 0) {
//       offsetRef.current += halfWidth;
//     }

//     track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
//   };

//   // Pointer / Touch drag handlers so mobile swipe & desktop drag both feel natural
//   const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
//     isDraggingRef.current = true;
//     setIsDragging(true);
//     dragStartXRef.current = e.clientX;
//     dragStartOffsetRef.current = offsetRef.current;
//   };

//   const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
//     if (!isDraggingRef.current || !trackRef.current) return;
//     const halfWidth = trackRef.current.scrollWidth / 2;
//     if (halfWidth <= 0) return;

//     const deltaX = dragStartXRef.current - e.clientX;
//     let nextOffset = (dragStartOffsetRef.current + deltaX) % halfWidth;
//     if (nextOffset < 0) nextOffset += halfWidth;

//     offsetRef.current = nextOffset;
//     trackRef.current.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
//   };

//   const handlePointerUp = () => {
//     isDraggingRef.current = false;
//     setIsDragging(false);
//   };

//   return (
//     <section
//       id="campus-life"
//       className="w-full bg-[#FAF6EE] md:bg-[#050505] py-12 sm:py-16 lg:py-20 overflow-hidden scroll-mt-20"
//     >
//       {/* HEADER BLOCK */}
//       <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center mb-7 sm:mb-10 lg:mb-12">
//         {/* Optional Campus Life Emblem / Logo */}
//         <div className="mb-2.5 flex justify-center">
//           <Image
//             src="/international/campus-life/logo.webp"
//             alt="Rayat Bahra University Campus Life"
//             width={110}
//             height={32}
//             className="h-7 w-auto object-contain opacity-90"
//             onError={(e) => {
//               e.currentTarget.style.display = 'none';
//             }}
//           />
//         </div>

//         <h2 className="leading-none flex items-baseline justify-center gap-2 sm:gap-2.5">
//           <span
//             style={{ fontFamily: 'var(--font-kaushan), cursive' }}
//             className="text-[36px] sm:text-[42px] lg:text-[48px] text-[#A8141A] md:text-[#FF5744] font-normal tracking-normal"
//           >
//             Campus
//           </span>
//           <span className="font-display text-[30px] sm:text-[36px] lg:text-[42px] font-extrabold uppercase tracking-tight text-[#1A1817] md:text-white">
//             LIFE
//           </span>
//         </h2>

//         {/* Mobile Subtitle */}
//         <p className="mt-3 md:hidden font-sans text-[13px] leading-relaxed text-[#5C574F] max-w-xs mx-auto">
//           Campus life at our university is a vibrant blend of learning,
//           creativity, cultural events, and student-led clubs.
//         </p>

//         {/* Tablet & Desktop Subtitle */}
//         <p className="hidden md:block mt-3.5 font-sans text-[13px] lg:text-[13.5px] leading-relaxed text-[#9CA3AF] max-w-2xl mx-auto">
//           Campus life at our university is a vibrant blend of learning,
//           creativity and community. From lively cultural events and sports
//           activities to collaborative study spaces and student-led clubs, every
//           corner inspires growth and connection.
//         </p>
//       </div>

//       {/* CONTINUOUS INFINITE SLIDER TRACK (NO SCROLLBAR) */}
//       <div
//         className="relative group w-full overflow-hidden select-none"
//         onMouseEnter={() => {
//           isPausedRef.current = true;
//         }}
//         onMouseLeave={() => {
//           isPausedRef.current = false;
//           handlePointerUp();
//         }}
//       >
//  {/* Desktop Hover Prev/Next Controls */}
//         <button
//           type="button"
//           onClick={() => nudgeSlide('prev')}
//           aria-label="Previous campus life photos"
//           className="hidden md:flex opacity-0 invisible pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto focus:opacity-100 focus:visible focus:pointer-events-auto absolute left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-black/70 hover:bg-[#FF5744] text-white border border-white/15 backdrop-blur-xs transition-all cursor-pointer"
//         >
//           <ChevronLeft className="w-5 h-5" />
//         </button>

//         <button
//           type="button"
//           onClick={() => nudgeSlide('next')}
//           aria-label="Next campus life photos"
//           className="hidden md:flex opacity-0 invisible pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto focus:opacity-100 focus:visible focus:pointer-events-auto absolute right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-black/70 hover:bg-[#FF5744] text-white border border-white/15 backdrop-blur-xs transition-all cursor-pointer"
//         >
//           <ChevronRight className="w-5 h-5" />
//         </button>

//         {/* Animated GPU Track */}
//         <div
//           ref={trackRef}
//           onPointerDown={handlePointerDown}
//           onPointerMove={handlePointerMove}
//           onPointerUp={handlePointerUp}
//           onPointerCancel={handlePointerUp}
//           className={`flex w-max will-change-transform touch-pan-y ${
//             isDragging ? 'cursor-grabbing' : 'cursor-grab'
//           }`}
//         >
//           {LOOPED_SLIDES.map((slide, index) => (
//             <div
//               key={`${slide.src}-${index}`}
//               className="shrink-0 pr-3.5 md:pr-4 lg:pr-5 w-[185px] sm:w-[225px] md:w-[250px] lg:w-[275px]"
//             >
//               <div className="relative w-full h-[250px] sm:h-[290px] md:h-[315px] lg:h-[340px] rounded-3xl md:rounded-none overflow-hidden border border-[#E5DEC9] md:border-none bg-white md:bg-[#141414] shadow-xs md:shadow-none">
//                 <Image
//                   src={slide.src}
//                   alt={slide.alt}
//                   fill
//                   draggable={false}
//                   sizes="(max-width: 640px) 185px, (max-width: 768px) 225px, (max-width: 1024px) 250px, 275px"
//                   priority={index < 6}
//                   className="object-cover object-center pointer-events-none transition-transform duration-500 hover:scale-105"
//                 />
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       {/* MOBILE BOTTOM NAVIGATION BAR (< md) */}
//       <div className="mt-6 flex md:hidden items-center justify-center gap-5 px-4">
//         <button
//           type="button"
//           onClick={() => nudgeSlide('prev')}
//           aria-label="Slide left"
//           className="h-10 w-10 rounded-full bg-white border border-[#E5DEC9] text-[#1A1817] hover:border-[#A8141A] active:scale-95 flex items-center justify-center shadow-2xs transition-all cursor-pointer"
//         >
//           <ChevronLeft className="w-4 h-4" />
//         </button>

//         <span className="font-sans text-[12.5px] font-medium text-[#5C574F] tracking-wide">
//           Swipe to explore
//         </span>

//         <button
//           type="button"
//           onClick={() => nudgeSlide('next')}
//           aria-label="Slide right"
//           className="h-10 w-10 rounded-full bg-white border border-[#E5DEC9] text-[#1A1817] hover:border-[#A8141A] active:scale-95 flex items-center justify-center shadow-2xs transition-all cursor-pointer"
//         >
//           <ChevronRight className="w-4 h-4" />
//         </button>
//       </div>
//     </section>
//   );
// }




'use client';

import { useRef, useEffect, useState } from 'react';
import Image from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CAMPUS_SLIDES = [
  {
    src: '/international/campus-life/image-1.webp',
    alt: 'International students walking across Rayat Bahra University campus',
  },
  {
    src: '/international/campus-life/image-2.webp',
    alt: 'Students collaborating in an engineering and electronics lab',
  },
  {
    src: '/international/campus-life/image-3.webp',
    alt: 'Student participating in an international cultural runway event',
  },
  {
    src: '/international/campus-life/image-4.webp',
    alt: 'Graduating international student celebrating convocation day',
  },
  {
    src: '/international/campus-life/image-5.webp',
    alt: 'Students enjoying campus festival and cultural celebrations',
  },
  {
    src: '/international/campus-life/image-6.webp',
    alt: 'Graduates in academic regalia posing together on campus',
  },
];

// Duplicated set for seamless infinite marquee loop
const LOOPED_SLIDES = [...CAMPUS_SLIDES, ...CAMPUS_SLIDES];

export default function CampusLife() {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const offsetRef = useRef(0);
  const lastTimeRef = useRef<number | null>(null);
  const isPausedRef = useRef(false);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const dragStartOffsetRef = useRef(0);

  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    let animationFrameId: number;
    const speedPxPerSecond = 42;

    const step = (timestamp: number) => {
      if (lastTimeRef.current === null) {
        lastTimeRef.current = timestamp;
      }
      const deltaSeconds = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      const track = trackRef.current;
      if (track && !isPausedRef.current && !isDraggingRef.current) {
        const halfWidth = track.scrollWidth / 2;
        if (halfWidth > 0) {
          offsetRef.current += speedPxPerSecond * deltaSeconds;
          if (offsetRef.current >= halfWidth) {
            offsetRef.current -= halfWidth;
          }
          track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
        }
      }

      animationFrameId = requestAnimationFrame(step);
    };

    animationFrameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animationFrameId);
  }, []);

  const nudgeSlide = (direction: 'prev' | 'next') => {
    const track = trackRef.current;
    if (!track) return;
    const halfWidth = track.scrollWidth / 2;
    if (halfWidth <= 0) return;

    const stepSize = 240;
    offsetRef.current += direction === 'next' ? stepSize : -stepSize;

    if (offsetRef.current >= halfWidth) {
      offsetRef.current -= halfWidth;
    } else if (offsetRef.current < 0) {
      offsetRef.current += halfWidth;
    }

    track.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    setIsDragging(true);
    dragStartXRef.current = e.clientX;
    dragStartOffsetRef.current = offsetRef.current;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current || !trackRef.current) return;
    const halfWidth = trackRef.current.scrollWidth / 2;
    if (halfWidth <= 0) return;

    const deltaX = dragStartXRef.current - e.clientX;
    let nextOffset = (dragStartOffsetRef.current + deltaX) % halfWidth;
    if (nextOffset < 0) nextOffset += halfWidth;

    offsetRef.current = nextOffset;
    trackRef.current.style.transform = `translate3d(-${offsetRef.current}px, 0, 0)`;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
    setIsDragging(false);
  };

  return (
    <section
      id="campus-life"
      className="w-full bg-white py-12 sm:py-16 lg:py-20 overflow-hidden scroll-mt-20"
    >
      {/* HEADER BLOCK */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center mb-7 sm:mb-10 lg:mb-12">
        {/* Optional Campus Life Emblem / Logo */}
        <div className="mb-2.5 flex justify-center">
          <Image
            src="/international/campus-life/logo.webp"
            alt="Rayat Bahra University Campus Life"
            width={110}
            height={32}
            className="h-7 w-auto object-contain"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        </div>

        <h2 className="leading-none flex items-baseline justify-center gap-2 sm:gap-2.5">
          <span
            style={{ fontFamily: 'var(--font-kaushan), cursive' }}
            className="text-[36px] sm:text-[42px] lg:text-[48px] text-[#C81E24] font-normal tracking-normal"
          >
            Campus
          </span>
          <span className="font-display text-[30px] sm:text-[36px] lg:text-[42px] font-extrabold uppercase tracking-tight text-[#111827]">
            LIFE
          </span>
        </h2>

        {/* Mobile Subtitle */}
        <p className="mt-3 md:hidden font-sans text-[13px] leading-relaxed text-gray-600 max-w-xs mx-auto">
          Campus life at our university is a vibrant blend of learning,
          creativity, cultural events, and student-led clubs.
        </p>

        {/* Tablet & Desktop Subtitle */}
        <p className="hidden md:block mt-3.5 font-sans text-[13px] lg:text-[13.5px] leading-relaxed text-gray-600 max-w-2xl mx-auto">
          Campus life at our university is a vibrant blend of learning,
          creativity and community. From lively cultural events and sports
          activities to collaborative study spaces and student-led clubs, every
          corner inspires growth and connection.
        </p>
      </div>

      {/* CONTINUOUS INFINITE SLIDER TRACK (NO SCROLLBAR) */}
      <div
        className="relative group w-full overflow-hidden select-none"
        onMouseEnter={() => {
          isPausedRef.current = true;
        }}
        onMouseLeave={() => {
          isPausedRef.current = false;
          handlePointerUp();
        }}
      >
        {/* Desktop Hover Prev/Next Controls */}
        <button
          type="button"
          onClick={() => nudgeSlide('prev')}
          aria-label="Previous campus life photos"
          className="hidden md:flex opacity-0 invisible pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto focus:opacity-100 focus:visible focus:pointer-events-auto absolute left-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-white/95 hover:bg-[#C81E24] text-gray-900 hover:text-white border border-gray-200 shadow-md transition-all cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        <button
          type="button"
          onClick={() => nudgeSlide('next')}
          aria-label="Next campus life photos"
          className="hidden md:flex opacity-0 invisible pointer-events-none group-hover:opacity-100 group-hover:visible group-hover:pointer-events-auto focus:opacity-100 focus:visible focus:pointer-events-auto absolute right-4 top-1/2 -translate-y-1/2 z-20 h-10 w-10 items-center justify-center rounded-full bg-white/95 hover:bg-[#C81E24] text-gray-900 hover:text-white border border-gray-200 shadow-md transition-all cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Animated GPU Track */}
        <div
          ref={trackRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className={`flex w-max will-change-transform touch-pan-y ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {LOOPED_SLIDES.map((slide, index) => (
            <div
              key={`${slide.src}-${index}`}
              className="shrink-0 pr-3.5 md:pr-4 lg:pr-5 w-[185px] sm:w-[225px] md:w-[250px] lg:w-[275px]"
            >
              <div className="relative w-full h-[250px] sm:h-[290px] md:h-[315px] lg:h-[340px] rounded-3xl md:rounded-2xl overflow-hidden border border-gray-200/80 bg-gray-100 shadow-xs">
                <Image
                  src={slide.src}
                  alt={slide.alt}
                  fill
                  draggable={false}
                  sizes="(max-width: 640px) 185px, (max-width: 768px) 225px, (max-width: 1024px) 250px, 275px"
                  priority={index < 6}
                  className="object-cover object-center pointer-events-none transition-transform duration-500 hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MOBILE BOTTOM NAVIGATION BAR (< md) */}
      <div className="mt-6 flex md:hidden items-center justify-center gap-5 px-4">
        <button
          type="button"
          onClick={() => nudgeSlide('prev')}
          aria-label="Slide left"
          className="h-10 w-10 rounded-full bg-white border border-gray-200 text-gray-900 hover:border-[#C81E24] active:scale-95 flex items-center justify-center shadow-2xs transition-all cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>

        <span className="font-sans text-[12.5px] font-medium text-gray-600 tracking-wide">
          Swipe to explore
        </span>

        <button
          type="button"
          onClick={() => nudgeSlide('next')}
          aria-label="Slide right"
          className="h-10 w-10 rounded-full bg-white border border-gray-200 text-gray-900 hover:border-[#C81E24] active:scale-95 flex items-center justify-center shadow-2xs transition-all cursor-pointer"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
    </section>
  );
}