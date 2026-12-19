// src/app/components/btech-mtech/Alumni.tsx
'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight } from 'lucide-react';

const ALUMNI_IMAGES = [
  { src: '/btech-mtech/alumni/alumni-bg1.webp', alt: 'Amir Sahil - RBU Alumni' },
  { src: '/btech-mtech/alumni/alumni-bg2.webp', alt: 'RBU Alumni 2' },
  { src: '/btech-mtech/alumni/alumni-bg3.webp', alt: 'RBU Alumni 3' },
  { src: '/btech-mtech/alumni/alumni-bg4.webp', alt: 'RBU Alumni 4' },
  { src: '/btech-mtech/alumni/alumni-bg5.webp', alt: 'RBU Alumni 5' },
  { src: '/btech-mtech/alumni/alumni-bg6.webp', alt: 'RBU Alumni 6' },
  { src: '/btech-mtech/alumni/alumni-bg7.webp', alt: 'RBU Alumni 7' },
  { src: '/btech-mtech/alumni/alumni-bg8.webp', alt: 'RBU Alumni 8' },
  { src: '/btech-mtech/alumni/alumni-bg9.webp', alt: 'RBU Alumni 9' },
];

export default function Alumni() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef<boolean>(false);
  const indexRef = useRef<number>(0);

  const scrollToIndex = (nextIndex: number) => {
    const el = sliderRef.current;
    if (!el) return;

    const maxScroll = el.scrollWidth - el.clientWidth;
    if (maxScroll <= 0) return;

    indexRef.current = nextIndex;

    if (nextIndex === 0) {
      el.scrollTo({ left: 0, behavior: 'smooth' });
    } else {
      const target = el.children[nextIndex] as HTMLElement | undefined;
      if (target) {
        el.scrollTo({
          left: Math.min(target.offsetLeft, maxScroll),
          behavior: 'smooth',
        });
      }
    }
  };

  const handlePrev = () => {
    const prevIndex =
      (indexRef.current - 1 + ALUMNI_IMAGES.length) % ALUMNI_IMAGES.length;
    scrollToIndex(prevIndex);
  };

  const handleNext = () => {
    const nextIndex = (indexRef.current + 1) % ALUMNI_IMAGES.length;
    scrollToIndex(nextIndex);
  };

  useEffect(() => {
    const timer = setInterval(() => {
      if (pausedRef.current) return;
      handleNext();
    }, 3500);

    return () => clearInterval(timer);
  }, []);

  const handleScroll = () => {
    const el = sliderRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    if (!firstCard) return;
    const step = firstCard.offsetWidth + 20;
    const approxIndex = Math.round(el.scrollLeft / step);
    indexRef.current = Math.min(
      Math.max(approxIndex, 0),
      ALUMNI_IMAGES.length - 1
    );
  };

  return (
    <section
      className="relative w-full bg-white py-12 sm:py-14 lg:py-16 overflow-hidden"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
        {/* Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-5">
          <div className="max-w-xl">
            <h2 className="text-[28px] sm:text-[32px] lg:text-[36px] leading-tight tracking-tight text-[#111827]">
              <strong className="font-extrabold">Careers</strong>{' '}
              <span className="font-light text-[#27272A]">Beyond RBU</span>
            </h2>
            <p className="mt-3 text-[12.5px] sm:text-[13px] leading-[1.6] text-[#64748B]">
              Alumni of RBU are the true ambassadors of our university, making a
              mark across the globe in diverse fields. We celebrate their
              achievements and continue to foster lifelong connections beyond
              the classroom.
            </p>
          </div>

          {/* Navigation Arrows (Tablet/iPad/Desktop) */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous alumni"
              className="w-10 h-10 rounded-lg bg-[#0B1220] hover:bg-[#1E293B] active:scale-95 transition-all flex items-center justify-center text-white shadow-sm cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next alumni"
              className="w-10 h-10 rounded-lg bg-[#0B1220] hover:bg-[#1E293B] active:scale-95 transition-all flex items-center justify-center text-white shadow-sm cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Alumni Image Slider:
            Mobile: ~1.2 cards (w-[82vw])
            Tablet: ~1.6 cards (sm:w-[60vw])
            iPad: ~2.1 cards (md:w-[46vw])
            Desktop: 2.5 cards (lg:w-[39%]) */}
        <div
          ref={sliderRef}
          onScroll={handleScroll}
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
          }}
          onTouchStart={() => {
            pausedRef.current = true;
          }}
          onTouchEnd={() => {
            pausedRef.current = false;
          }}
          onTouchCancel={() => {
            pausedRef.current = false;
          }}
          className="mt-8 sm:mt-10 -mx-5 pl-5 pr-5 scroll-pl-5 sm:mx-0 sm:px-0 sm:scroll-pl-0 flex overflow-x-auto snap-x snap-mandatory gap-4 sm:gap-5 pb-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {ALUMNI_IMAGES.map((alumni) => (
            <div
              key={alumni.src}
              className="relative w-[82vw] max-w-[380px] sm:w-[60vw] sm:max-w-none md:w-[46vw] lg:w-[39%] shrink-0 snap-start select-none"
            >
              <Image
                src={alumni.src}
                alt={alumni.alt}
                width={720}
                height={480}
                sizes="(max-width: 640px) 82vw, (max-width: 768px) 60vw, (max-width: 1024px) 46vw, 39vw"
                className="w-full h-auto object-contain block"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}