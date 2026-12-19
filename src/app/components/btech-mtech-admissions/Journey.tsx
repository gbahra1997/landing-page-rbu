// src/app/components/btech-mtech/Journey.tsx
'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

interface StepItem {
  number: string;
  eyebrow: string;
  title: string;
  description: string;
  footerLabel: string;
  accent: 'red' | 'dark';
}

const STEPS: StepItem[] = [
  {
    number: '01',
    eyebrow: '~ 3-5 MINUTES',
    title: 'Register & Apply',
    description:
      'Fill out the online application form with your personal and qualifying academic details.',
    footerLabel: 'Step 1: Initiation',
    accent: 'red',
  },
  {
    number: '02',
    eyebrow: 'FINAL ENROLMENT',
    title: 'Application Fee',
    description:
      'Complete the nominal application fee via secure payment gateways, net banking, or UPI modes.',
    footerLabel: 'Step 2: Scrutiny',
    accent: 'dark',
  },
  {
    number: '03',
    eyebrow: 'FINAL ENROLMENT FINAL ENROLMENT',
    title: 'Confirm & Pay Fees',
    description:
      'Receive your provisional admission offer letter, select your eligible scholarship concession, and deposit course fees.',
    footerLabel: 'Step 3: Processing',
    accent: 'dark',
  },
  {
    number: '04',
    eyebrow: 'WITHIN 24-48 HRS',
    title: 'Submit Documents',
    description:
      'Upload mark sheets, entrance scorecards (if applicable), and qualifying certificates easily.',
    footerLabel: 'Step 4: Allotment',
    accent: 'red',
  },
];

export default function Journey() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef<boolean>(false);
  const indexRef = useRef<number>(0);

  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;

    const timer = setInterval(() => {
      if (pausedRef.current) return;

      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return; // Tablet/Desktop grid — no scrolling needed

      const nextIndex = (indexRef.current + 1) % STEPS.length;
      indexRef.current = nextIndex;

      if (nextIndex === 0) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        const target = el.children[nextIndex] as HTMLElement | undefined;
        if (target) {
          const leftPos = Math.min(target.offsetLeft - 20, maxScroll);
          el.scrollTo({ left: leftPos, behavior: 'smooth' });
        }
      }
    }, 3000);

    return () => clearInterval(timer);
  }, []);

  const handleScroll = () => {
    const el = sliderRef.current;
    if (!el) return;
    const firstCard = el.firstElementChild as HTMLElement | null;
    if (!firstCard) return;
    const cardStep = firstCard.offsetWidth + 14;
    const approxIndex = Math.round(el.scrollLeft / cardStep);
    indexRef.current = Math.min(Math.max(approxIndex, 0), STEPS.length - 1);
  };

  const scrollToForm = () => {
    const formEl = document.getElementById('apply-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="relative w-full bg-black py-12 sm:py-14 lg:py-16 overflow-hidden"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      {/* Right-side Background Image (Desktop/Tablet) with Left-to-Right Black Overlay */}
      <div className="hidden sm:block absolute inset-y-0 right-0 w-[68%] lg:w-[60%] z-0 pointer-events-none select-none">
        <Image
          src="/btech-mtech/journey/bg.webp"
          alt="Rayat Bahra Professional University Students"
          fill
          sizes="(max-width: 1024px) 68vw, 60vw"
          className="object-cover object-top"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, #000000 0%, rgba(0,0,0,0.88) 28%, rgba(0,0,0,0.45) 62%, rgba(0,0,0,0.12) 100%)',
          }}
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
        {/* Heading Block */}
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-[28px] sm:text-[32px] lg:text-[36px] xl:text-[38px] leading-[1.2] tracking-tight text-white">
            <strong className="font-extrabold">Your Journey to</strong>{' '}
            <span className="font-light text-white/95">
              Rayat Bahra Professional University Starts Here
            </span>
          </h2>
          <p className="mt-3.5 text-[12px] sm:text-[13px] leading-[1.6] text-white/80 max-w-xl mx-auto">
            A fast, transparent, 4-step digital pathway designed for seamless
            application, fast verification, and immediate provisional seat lock.
          </p>
        </div>

        {/* Step Cards:
            Mobile: Continuous auto-slider (01 → 02 → 03 → 04 → 01) with left gap & ~1.2 cards visible
            Tablet (sm/md): 2x2 grid
            Desktop (lg+): 4-column grid */}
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
          className="mt-8 sm:mt-10 -mx-5 pl-5 pr-5 scroll-pl-5 sm:mx-0 sm:px-0 sm:scroll-pl-0 flex overflow-x-auto snap-x snap-mandatory gap-3.5 pb-2 sm:pb-0 sm:overflow-visible sm:grid sm:grid-cols-2 lg:grid-cols-4 sm:gap-5 items-stretch [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="w-[78vw] max-w-[310px] shrink-0 snap-start sm:w-auto sm:max-w-none sm:shrink rounded-[18px] bg-white p-5 sm:p-6 flex flex-col justify-between shadow-[0_14px_34px_rgba(0,0,0,0.28)] sm:min-h-[300px] lg:min-h-[325px]"
            >
              <div>
                {/* Mobile: Badge + Eyebrow/Title side-by-side | Tablet/Desktop: Stacked */}
                <div className="flex items-center gap-3.5 sm:block">
                  <div
                    className={`w-12 h-12 sm:w-10 sm:h-10 rounded-xl flex items-center justify-center shrink-0 text-[18px] sm:text-[15px] font-extrabold text-white shadow-sm ${
                      step.accent === 'red' ? 'bg-[#C81E24]' : 'bg-[#0B1220]'
                    }`}
                  >
                    {step.number}
                  </div>

                  <div className="sm:mt-6 min-w-0">
                    <p className="text-[9px] sm:text-[9.5px] font-bold uppercase tracking-[0.06em] text-[#64748B] truncate">
                      {step.eyebrow}
                    </p>
                    <h3 className="mt-0.5 sm:mt-1 text-[16px] sm:text-[17px] font-extrabold leading-snug text-[#111827]">
                      {step.title}
                    </h3>
                  </div>
                </div>

                {/* Description */}
                <p className="mt-4 sm:mt-2.5 text-[12px] sm:text-[11.5px] lg:text-[12px] leading-[1.6] text-[#475569]">
                  {step.description}
                </p>
              </div>

              {/* Footer Step Label */}
              <div className="mt-5 sm:mt-6 pt-3.5 sm:border-t sm:border-[#F1F5F9]">
                <span
                  className={`text-[11px] sm:text-[10.5px] font-bold ${
                    step.accent === 'red' ? 'text-[#C81E24]' : 'text-[#111827]'
                  }`}
                >
                  {step.footerLabel}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Button */}
        <div className="mt-8 sm:mt-10 flex justify-center">
          <button
            type="button"
            onClick={scrollToForm}
            className="w-full sm:w-auto rounded-lg bg-[#E11D24] hover:bg-[#C81E24] active:scale-[0.98] transition-all px-7 sm:px-9 py-3.5 sm:py-3 text-[12.5px] sm:text-[13px] font-extrabold uppercase tracking-wider text-white shadow-[0_10px_25px_rgba(225,29,36,0.35)] cursor-pointer"
          >
            APPLY NOW (TAKES ONLY 3-5 MINS)
          </button>
        </div>

        {/* Trust Line */}
        <div className="mt-4 sm:mt-5 flex flex-wrap items-center justify-center gap-x-3 sm:gap-x-6 gap-y-1.5 text-center text-[10.5px] sm:text-[11px] font-medium text-white/80">
          <span>100% Paperless Process</span>
          <span className="sm:hidden text-white/40">|</span>
          <span>24/7 Secure Document Confirmation</span>
          <span className="sm:hidden text-white/40">|</span>
          <span>Dedicated Helpline Support</span>
        </div>
      </div>
    </section>
  );
}