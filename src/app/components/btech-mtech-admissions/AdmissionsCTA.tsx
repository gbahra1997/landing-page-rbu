// src/app/components/btech-mtech/AdmissionsCTA.tsx
'use client';

import Image from 'next/image';

export default function AdmissionsCTA() {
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
        {/* Rounded CTA Banner Card */}
        <div className="relative rounded-[24px] lg:rounded-[26px] overflow-hidden bg-[#0E131D] shadow-[0_14px_34px_rgba(0,0,0,0.12)]">
          {/* Background Image (overlay built into the image) */}
          <div className="absolute inset-0 z-0">
            <Image
              src="/btech-mtech/cta/bg.webp"
              alt="Admissions 2027-28 at Rayat Bahra University"
              fill
              sizes="(max-width: 1440px) 100vw, 1440px"
              className="object-cover object-center sm:object-[65%_center] pointer-events-none select-none"
            />
          </div>

          {/* Content */}
          <div className="relative z-10 px-6 py-9 sm:px-10 sm:py-11 lg:px-12 lg:py-12 max-w-xl">
            <p className="text-[10.5px] sm:text-[11px] font-bold uppercase tracking-[0.06em] text-[#F8B4B4]">
              ADMISSIONS 2027-28
            </p>

            <h2 className="mt-2.5 text-[26px] sm:text-[30px] lg:text-[34px] font-extrabold leading-[1.18] tracking-tight text-white">
              Looking to secure your future with quality education?
            </h2>

            <p className="mt-3 text-[12.5px] sm:text-[13px] leading-[1.55] text-white/75">
              Step into future of learning, growth and endless opportunities.
            </p>

            <button
              type="button"
              onClick={scrollToForm}
              className="mt-6 w-full sm:w-auto rounded-lg bg-[#C81E24] hover:bg-[#AE181D] active:scale-[0.98] transition-all px-7 py-3 sm:py-2.5 text-[12.5px] sm:text-[13px] font-bold text-white shadow-md cursor-pointer"
            >
              Enquire Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}