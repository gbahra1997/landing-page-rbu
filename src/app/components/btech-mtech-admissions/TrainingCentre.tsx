// src/app/components/btech-mtech/TrainingCentre.tsx
'use client';

import Image from 'next/image';

const TRAINING_STATS = [
  { value: '700+', label: 'Current Students' },
  { value: '580+', label: 'Successfully Placed' },
];

export default function TrainingCentre() {
  const scrollToForm = () => {
    const formEl = document.getElementById('apply-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="relative w-full bg-white py-10 sm:py-12 lg:py-14 overflow-hidden"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
        {/* Main Dark Navy Card */}
        <div className="rounded-[24px] lg:rounded-[28px] bg-[#0B1220] p-6 sm:p-8 lg:p-10 xl:p-12 shadow-[0_18px_45px_rgba(8,14,28,0.16)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 xl:gap-12 items-center">
            {/* Left Column (Text + Stats + Desktop CTA) */}
            <div className="lg:col-span-6 flex flex-col items-start text-left">
              {/* Eyebrow */}
              <span className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.08em] text-[#F8B4B4]">
                ROYAL ENFIELD TRAINING CENTER
              </span>

              {/* Heading */}
              <h2 className="mt-2.5 text-[28px] sm:text-[32px] lg:text-[34px] xl:text-[38px] leading-[1.18] tracking-tight text-white">
                <strong className="font-extrabold block">
                  North India’s Largest
                </strong>
                <span className="font-light text-white/95 block mt-0.5">
                  Skill Development Center
                </span>
              </h2>

              {/* Description */}
              <p className="mt-4 text-[12.5px] sm:text-[13px] leading-[1.6] text-[#94A3B8] max-w-lg">
                With its state-of-the-art infrastructure, the Center provides
                constant access to skilled and dedicated faculty that uses
                innovative methods of teaching in imparting quality education to
                all.
              </p>

              {/* Stat Cards */}
              <div className="mt-6 w-full grid grid-cols-2 gap-3.5 sm:gap-4 max-w-md">
                {TRAINING_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-[14px] bg-[#1D2432] border border-[#2D3648] px-4 py-4 sm:px-5 sm:py-4.5"
                  >
                    <div className="text-[24px] sm:text-[26px] lg:text-[28px] font-extrabold leading-none tracking-tight text-white">
                      {stat.value}
                    </div>
                    <p className="mt-1.5 text-[11px] sm:text-[11.5px] font-medium text-[#94A3B8]">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>

              {/* Desktop / Tablet CTA Button */}
              <button
                type="button"
                onClick={scrollToForm}
                className="hidden lg:inline-flex mt-7 rounded-lg bg-[#C81E24] hover:bg-[#AE181D] active:scale-[0.98] transition-all px-7 py-2.5 text-[12.5px] sm:text-[13px] font-bold text-white shadow-md cursor-pointer"
              >
                Get Skilled Today
              </button>
            </div>

            {/* Right Column (Asymmetric Leaf-Shaped Image) */}
            <div className="lg:col-span-6 w-full">
              <div className="relative w-full h-[210px] sm:h-[270px] lg:h-[300px] xl:h-[330px] rounded-tl-[48px] rounded-br-[48px] rounded-tr-none rounded-bl-none lg:rounded-tl-[72px] lg:rounded-br-[72px] overflow-hidden border-[2px] border-white bg-[#1D2432] shadow-lg">
                <Image
                  src="/btech-mtech/training-centre/bg.webp"
                  alt="Royal Enfield Training Center — Skill Development Center"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover object-center"
                />
              </div>

              {/* Mobile-only Full-Width CTA Button (below image) */}
              <button
                type="button"
                onClick={scrollToForm}
                className="lg:hidden mt-6 w-full rounded-lg bg-[#C81E24] hover:bg-[#AE181D] active:scale-[0.99] transition-all py-3.5 text-[13px] font-bold text-white shadow-md cursor-pointer"
              >
                Get Skilled Today
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}