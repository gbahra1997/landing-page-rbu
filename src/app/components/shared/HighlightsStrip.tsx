import Image from 'next/image';
import { Check } from 'lucide-react';

export default function HighlightsStrip() {
  return (
    <section className="w-full bg-[#F6F4EF] md:bg-white py-5 sm:py-6 lg:py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* ================= MOBILE VIEW (< 768px) ================= */}
        <div className="md:hidden rounded-3xl bg-white border border-[#EAE5DC] p-5 shadow-[0_6px_24px_rgba(0,0,0,0.04)]">
          {/* Top Row: QS Logo & Highest Package Badge */}
          <div className="flex items-center justify-between gap-3">
            <div className="relative h-12 w-36 shrink-0">
              <Image
                src="/home/strip/qs-logo.webp"
                alt="QS World University Rankings"
                fill
                sizes="144px"
                className="object-contain object-left"
              />
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-[#A6192E] via-[#881324] to-[#560B15] px-4 py-2.5 text-right text-white shadow-sm shrink-0">
              <div className="font-display text-xl font-black tracking-tight leading-none">
                ₹1.25 CR
              </div>
              <div className="mt-1 font-sans text-[9px] font-bold uppercase tracking-wider text-red-100">
                HIGHEST PACKAGE
              </div>
            </div>
          </div>

          {/* Horizontal Divider */}
          <hr className="my-4 border-[#EAE5DC]" />

          {/* 2x2 Stat Boxes */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-[#FAF8F5] border border-[#EAE5DC] px-3.5 py-3">
              <div className="font-display text-xl font-black text-[#A6192E] leading-tight">
                1,175+
              </div>
              <div className="mt-0.5 font-sans text-xs font-semibold text-gray-600">
                Global Recruiters
              </div>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] border border-[#EAE5DC] px-3.5 py-3">
              <div className="font-display text-xl font-black text-[#A6192E] leading-tight">
                3,000+
              </div>
              <div className="mt-0.5 font-sans text-xs font-semibold text-gray-600">
                Global Alumni
              </div>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] border border-[#EAE5DC] px-3.5 py-3">
              <div className="font-display text-xl font-black text-[#A6192E] leading-tight">
                300+
              </div>
              <div className="mt-0.5 font-sans text-xs font-semibold text-gray-600">
                Global Programs
              </div>
            </div>

            <div className="rounded-2xl bg-[#FAF8F5] border border-[#EAE5DC] px-3.5 py-3">
              <div className="font-display text-xl font-black text-[#A6192E] leading-tight">
                35+
              </div>
              <div className="mt-0.5 font-sans text-xs font-semibold text-gray-600">
                Countries Represented
              </div>
            </div>
          </div>
        </div>

        {/* ================= TABLET & DESKTOP VIEW (>= 768px) ================= */}
        <div className="hidden md:block relative overflow-hidden rounded-2xl border border-gray-200/80 p-4 lg:px-7 lg:py-5 shadow-xs">
          {/* Background Image */}
          <Image
            src="/home/strip/bg.webp"
            alt=""
            fill
            sizes="(max-width: 1280px) 100vw, 1280px"
            className="object-cover object-center"
          />

          <div className="relative z-10 grid grid-cols-12 gap-3 lg:gap-5 items-center">
            {/* LEFT: QS World University Rankings Logo */}
            <div className="col-span-3 xl:col-span-3 flex items-center justify-start">
              <div className="relative h-14 lg:h-16 xl:h-[72px] w-full max-w-[235px]">
                <Image
                  src="/home/strip/qs-logo.webp"
                  alt="QS World University Rankings"
                  fill
                  sizes="(max-width: 1024px) 180px, 240px"
                  className="object-contain object-left"
                />
              </div>
            </div>

            {/* CENTER: Corporate Drive & Highest CTC Split Card */}
            <div className="col-span-5 lg:col-span-5">
              <div className="rounded-xl bg-white/95 p-1.5 lg:p-2 shadow-[0_6px_24px_rgba(0,0,0,0.06)] border border-gray-100 grid grid-cols-12 gap-1.5 lg:gap-2 items-stretch">
                {/* Left Sub-card: 1,175+ Companies Visited */}
                <div className="col-span-5 rounded-lg bg-[#FFFDF9] border border-amber-100/80 p-2.5 lg:p-3.5 flex flex-col justify-between">
                  <div className="flex flex-wrap items-center justify-between gap-1 font-sans text-[8px] lg:text-[9px] font-bold uppercase tracking-wider">
                    <span className="flex items-center gap-1 text-[#D97706]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#D97706] shrink-0" />
                      CORPORATE DRIVE
                    </span>
                    <span className="hidden xl:inline text-gray-400">
                      TOP RECRUITERS
                    </span>
                  </div>

                  <div className="my-1 lg:my-1.5 font-display text-xl lg:text-[26px] xl:text-[30px] font-black tracking-tight text-[#D97706] leading-none">
                    1,175+
                  </div>

                  <p className="font-sans text-[8px] lg:text-[9.5px] font-extrabold uppercase tracking-wide text-gray-800 leading-tight">
                    COMPANIES VISITED{' '}
                    <span className="hidden xl:inline font-semibold text-gray-400">
                      | ON-CAMPUS
                    </span>
                  </p>
                </div>

                {/* Right Sub-card: ₹1.25 CR Highest Package */}
                <div className="col-span-7 rounded-lg bg-gradient-to-r from-[#B91C1C] via-[#991B1B] to-[#6B1218] p-2.5 lg:p-3.5 text-white flex flex-col justify-between shadow-inner">
                  <div>
                    <span className="inline-block rounded bg-white/15 px-2 py-0.5 font-sans text-[8px] lg:text-[9px] font-bold uppercase tracking-wider text-white">
                      HIGHEST CTC
                    </span>
                  </div>

                  <div className="my-1 flex flex-wrap items-baseline gap-1.5 lg:gap-2">
                    <span className="font-display text-xl lg:text-[26px] xl:text-[32px] font-black tracking-tight leading-none">
                      ₹1.25 CR
                    </span>
                    <span className="font-sans text-[8px] lg:text-[9.5px] font-bold uppercase tracking-wider text-red-100">
                      HIGHEST PACKAGE
                    </span>
                  </div>

                  <div className="flex items-center gap-1 font-sans text-[8px] lg:text-[9px] font-semibold uppercase tracking-wider text-red-100/90 leading-tight">
                    <Check className="w-3 h-3 text-red-200 shrink-0" />
                    <span>OFFERED BY TOP MULTINATIONALS</span>
                  </div>
                </div>
              </div>
            </div>

            {/* RIGHT: 2x2 Metrics Grid (Hostel, Academic, Countries, Labs) */}
            <div className="col-span-4 lg:col-span-4 grid grid-cols-2 gap-x-3 gap-y-2.5 lg:gap-x-4 lg:gap-y-3 pl-1 lg:pl-2">
              {/* Top-Left: Hostel */}
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8102E] shrink-0" />
                  <span className="font-sans text-[8.5px] lg:text-[9.5px] font-bold uppercase tracking-wider text-gray-500">
                    HOSTEL
                  </span>
                </div>
                <div className="mt-0.5 font-display text-lg lg:text-[22px] xl:text-[24px] font-black text-[#C8102E] leading-none">
                  3000+
                </div>
                <p className="mt-1 font-sans text-[9px] lg:text-[10px] font-extrabold uppercase text-gray-900 leading-tight">
                  HOSTEL CAPACITY
                </p>
                <p className="font-sans text-[8px] lg:text-[8.5px] font-bold uppercase text-[#C8102E] leading-tight">
                  SECURE CAMPUS RESIDENCIES
                </p>
              </div>

              {/* Top-Right: Academic */}
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D97706] shrink-0" />
                  <span className="font-sans text-[8.5px] lg:text-[9.5px] font-bold uppercase tracking-wider text-gray-500">
                    ACADEMIC
                  </span>
                </div>
                <div className="mt-0.5 font-display text-lg lg:text-[22px] xl:text-[24px] font-black text-[#D97706] leading-none">
                  300+
                </div>
                <p className="mt-1 font-sans text-[9px] lg:text-[10px] font-extrabold uppercase text-gray-900 leading-tight">
                  GLOBAL PROGRAMS
                </p>
                <p className="font-sans text-[8px] lg:text-[8.5px] font-bold uppercase text-gray-600 leading-tight">
                  INDUSTRY-ALIGNED DEGREE
                </p>
              </div>

              {/* Bottom-Left: Countries */}
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#C8102E] shrink-0" />
                  <span className="font-sans text-[8.5px] lg:text-[9.5px] font-bold uppercase tracking-wider text-gray-500">
                    COUNTRIES
                  </span>
                </div>
                <div className="mt-0.5 font-display text-lg lg:text-[22px] xl:text-[24px] font-black text-[#C8102E] leading-none">
                  35+
                </div>
                <p className="mt-1 font-sans text-[9px] lg:text-[10px] font-extrabold uppercase text-gray-900 leading-tight">
                  COUNTRIES REPRESENTED
                </p>
                <p className="font-sans text-[8px] lg:text-[8.5px] font-bold uppercase text-[#C8102E] leading-tight">
                  VIBRANT DIVERSITY
                </p>
              </div>

              {/* Bottom-Right: Labs */}
              <div>
                <div className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#D97706] shrink-0" />
                  <span className="font-sans text-[8.5px] lg:text-[9.5px] font-bold uppercase tracking-wider text-gray-500">
                    LABS
                  </span>
                </div>
                <div className="mt-0.5 font-display text-lg lg:text-[22px] xl:text-[24px] font-black text-[#D97706] leading-none">
                  120+
                </div>
                <p className="mt-1 font-sans text-[9px] lg:text-[10px] font-extrabold uppercase text-gray-900 leading-tight">
                  QUANTUM LABS
                </p>
                <p className="font-sans text-[8px] lg:text-[8.5px] font-bold uppercase text-gray-600 leading-tight">
                  STUDENT RESIDENCES
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}