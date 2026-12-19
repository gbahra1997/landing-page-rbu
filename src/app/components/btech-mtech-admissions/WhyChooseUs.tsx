// src/app/components/btech-mtech/WhyChooseUs.tsx
'use client';

import Image from 'next/image';

const FEATURES = [
  {
    title: 'Industry-Oriented Engineering Curriculum',
  },
  {
    title: 'Hands-on Training in Modern Labs & Technologies',
  },
  {
    title: 'Specializations in AI, Data Science, IoT & Emerging Fields',
  },
  {
    title: 'Strong Career Opportunities in Core & Tech Industries',
  },
];

export default function WhyChooseUs() {
  const scrollToForm = () => {
    const formEl = document.getElementById('apply-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="relative w-full bg-white py-8 sm:py-12 lg:py-14 overflow-hidden"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-12 xl:gap-16 items-stretch">
          {/* Left Content */}
          <div className="lg:col-span-5 flex flex-col justify-between items-start text-left gap-3 lg:gap-4">
            <div className="w-full">
              {/* Plain red text on mobile, pill badge on desktop */}
              <span className="inline-flex items-center text-[11.5px] sm:text-[12px] font-bold text-[#C81E24] lg:rounded-full lg:bg-white lg:border lg:border-gray-200 lg:px-4 lg:py-1.5 lg:shadow-[0_2px_10px_rgba(0,0,0,0.06)]">
                Why Choose Engineering Programs?
              </span>

              {/* Headline: natural wrap on mobile, exact 7 lines on desktop */}
              <h2 className="mt-2.5 lg:mt-5 text-[27px] sm:text-[30px] lg:text-[28px] xl:text-[31px] font-light leading-[1.2] lg:leading-[1.22] tracking-tight text-gray-700">
                <strong className="font-extrabold text-[#0B1220]">
                  Build a future-ready career
                </strong>
                <br className="hidden lg:block" />{' '}
                with cutting-edge
                <br className="hidden lg:block" />{' '}
                engineering knowledge,
                <br className="hidden lg:block" />{' '}
                practical training, and
                <br className="hidden lg:block" />{' '}
                strong opportunities in
                <br className="hidden lg:block" />{' '}
                technology and
                <br className="hidden lg:block" />{' '}
                innovation.
              </h2>
            </div>

            {/* Full-width button on mobile, auto-width parallel with card bottom on desktop */}
            <button
              type="button"
              onClick={scrollToForm}
              className="w-full lg:w-auto rounded-lg bg-[#0B1220] hover:bg-[#1E293B] active:scale-[0.98] transition-all px-6 py-3 lg:py-2.5 text-[13px] font-semibold text-white shadow-sm cursor-pointer"
            >
              Register Your Interest
            </button>
          </div>

          {/* Right Media + Feature Cards */}
          <div className="lg:col-span-7 flex flex-col gap-4 lg:gap-3">
            {/* Top Image: sharp corners on mobile, rounded on desktop */}
            <div className="relative w-full h-[200px] sm:h-[230px] lg:h-[220px] xl:h-[235px] rounded-none lg:rounded-[22px] overflow-hidden shadow-sm">
              <Image
                src="/btech-mtech/why-us/bg.webp"
                alt="Students working in modern engineering lab"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center"
              />
            </div>

            {/* Feature Cards: stacked on mobile, 2x2 grid on desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 lg:gap-x-3.5 lg:gap-y-2.5">
              {FEATURES.map((feature) => (
                <div
                  key={feature.title}
                  className="rounded-[20px] lg:rounded-[18px] bg-white border border-[#ECEAE2] lg:border-gray-100 px-5 py-5 sm:py-5 lg:py-4.5 flex flex-col justify-center shadow-[0_2px_10px_rgba(0,0,0,0.02)] lg:shadow-[0_4px_18px_rgba(0,0,0,0.05)]"
                >
                  <span className="w-7 h-[3px] lg:w-6 lg:h-[2.5px] rounded-full bg-[#C81E24] mb-3 lg:mb-2.5" />
                  <p className="text-[14px] lg:text-[14px] font-bold leading-[1.35] text-[#0B1220]">
                    {feature.title}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
