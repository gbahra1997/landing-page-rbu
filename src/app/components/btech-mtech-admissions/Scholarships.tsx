// src/app/components/btech-mtech/Scholarships.tsx
'use client';

import Image from 'next/image';

interface MeritRow {
  range: string;
  benefit: string;
}

interface SpecialScholarship {
  percent: string;
  description: string;
  featured?: boolean;
}

const UG_MERIT: MeritRow[] = [
  { range: '90% or above', benefit: '75% Scholarship' },
  { range: '85% to 89.99%', benefit: '50% Scholarship' },
  { range: '75% to 84.99%', benefit: '30% Scholarship' },
  { range: '65% to 74.99%', benefit: '20% Scholarship' },
];

const PG_MERIT: MeritRow[] = [
  { range: '90% or above', benefit: '75% Scholarship' },
  { range: '80% to 89.99%', benefit: '50% Scholarship' },
  { range: '70% to 79.99%', benefit: '30% Scholarship' },
  { range: '60% to 69.99%', benefit: '20% Scholarship' },
];

const SPECIAL_SCHOLARSHIPS: SpecialScholarship[] = [
  {
    percent: '100% Scholarship',
    description: 'for Student whose both parents are not alive',
    featured: true,
  },
  {
    percent: '50% Scholarship',
    description: 'for Student whose father is not alive',
  },
  {
    percent: '25% Scholarship',
    description:
      'for Sibling Concession, Employee Ward Concession, Old Student Concession, Single Girl Child',
  },
  {
    percent: '20% Scholarship',
    description:
      'for Sports & Games, Bravery Award Winner, NCC, Cultural Activities, Words of Defence Person, Scouts & Guide, Ward of Award Winning Teacher, NSS Activities',
  },
];

export default function Scholarships() {
  const scrollToForm = () => {
    const formEl = document.getElementById('apply-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="relative w-full bg-[#FCFBF9] py-12 sm:py-14 lg:py-16 overflow-hidden"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
        {/* Outer Rounded Card Container (visible on desktop/tablet) */}
        <div className="md:rounded-[28px] md:bg-white md:border md:border-[#ECEAE2] md:p-8 lg:p-10 xl:p-12 md:shadow-[0_10px_35px_rgba(0,0,0,0.03)]">
          {/* Header Row */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 md:pb-8 md:border-b md:border-[#EAE7DF]">
            <div className="w-full md:w-auto">
              <p className="text-[11px] sm:text-[11.5px] font-bold uppercase tracking-[0.06em] text-[#C81E24]">
                CHOOSE THE RIGHT SCHOLARSHIP FOR YOU AT RBU
              </p>

              <h2 className="mt-2 text-[28px] sm:text-[32px] lg:text-[36px] font-extrabold leading-[1.15] tracking-tight text-[#111827]">
                Scholarship Upto 100%
              </h2>
              <p className="mt-1 text-[22px] sm:text-[26px] lg:text-[30px] font-light leading-[1.2] text-[#27272A]">
                worth ₹50 Crores*
              </p>

              <button
                type="button"
                onClick={scrollToForm}
                className="mt-5 w-full md:w-auto rounded-lg bg-[#C81E24] hover:bg-[#AE181D] active:scale-[0.99] transition-all px-7 py-3 md:py-2.5 text-[12.5px] sm:text-[13px] font-bold text-white shadow-sm cursor-pointer"
              >
                Apply Now
              </button>
            </div>

            {/* RBUset Logo Image */}
            <div className="shrink-0 self-start md:self-center">
              <Image
                src="/btech-mtech/scholarships/logo.webp"
                alt="RBUset Scholarship Entrance Test worth ₹50 Crores Scholarships"
                width={260}
                height={120}
                className="w-[180px] sm:w-[210px] md:w-[220px] lg:w-[250px] h-auto object-contain"
              />
            </div>
          </div>

          {/* Merit Based Scholarship (RBUset) */}
          <div className="mt-8 md:mt-7">
            <h3 className="text-[15px] sm:text-[16px] font-extrabold text-[#111827] mb-4">
              Merit Based Scholarship (RBUset)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
              {/* Under Graduate Table */}
              <div className="rounded-[18px] overflow-hidden border border-[#E7E5DE] bg-[#F8F6F1] md:bg-white shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                <div className="bg-[#C81E24] px-5 py-3.5 text-white">
                  <h4 className="text-[14px] font-bold">Under Graduate</h4>
                </div>
                <div className="divide-y divide-[#ECEAE2]">
                  {UG_MERIT.map((row) => (
                    <div
                      key={row.range}
                      className="flex items-center justify-between px-5 py-3.5 text-[12.5px] sm:text-[13px]"
                    >
                      <span className="text-[#4B5563] font-medium">
                        {row.range}
                      </span>
                      <span className="font-bold text-[#C81E24]">
                        {row.benefit}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Post Graduate Table */}
              <div className="rounded-[18px] overflow-hidden border border-[#E7E5DE] bg-[#F8F6F1] md:bg-white shadow-[0_2px_10px_rgba(0,0,0,0.02)]">
                <div className="bg-[#0B1220] px-5 py-3.5 text-white">
                  <h4 className="text-[14px] font-bold">Post Graduate</h4>
                </div>
                <div className="divide-y divide-[#ECEAE2]">
                  {PG_MERIT.map((row) => (
                    <div
                      key={row.range}
                      className="flex items-center justify-between px-5 py-3.5 text-[12.5px] sm:text-[13px]"
                    >
                      <span className="text-[#4B5563] font-medium">
                        {row.range}
                      </span>
                      <span className="font-bold text-[#0B1220]">
                        {row.benefit}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Special Scholarships */}
          <div className="mt-8 md:mt-9">
            <h3 className="text-[15px] sm:text-[16px] font-extrabold text-[#111827] mb-4">
              Special Scholarships
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-5">
              {SPECIAL_SCHOLARSHIPS.map((item) => (
                <div
                  key={item.percent}
                  className={`rounded-[20px] px-6 py-6 sm:px-7 sm:py-6 flex flex-col justify-center ${
                    item.featured
                      ? 'bg-[#080E1C] text-white'
                      : 'bg-[#F5F3EE] border border-[#E8E5DC] text-[#111827]'
                  }`}
                >
                  <h4
                    className={`text-[22px] sm:text-[24px] font-extrabold leading-tight tracking-tight ${
                      item.featured ? 'text-[#F8B4B4]' : 'text-[#C81E24]'
                    }`}
                  >
                    {item.percent}
                  </h4>
                  <p
                    className={`mt-2 text-[12px] sm:text-[12.5px] leading-[1.55] ${
                      item.featured ? 'text-[#CBD5E1]' : 'text-[#52525B]'
                    }`}
                  >
                    {item.description}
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