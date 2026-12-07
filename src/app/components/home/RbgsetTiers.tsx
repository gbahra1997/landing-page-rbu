import { ArrowRight } from 'lucide-react';

interface TestSlab {
  criteria: string;
  highlight: string;
  description: string;
}

interface ScholarshipCategory {
  badge: string;
  title: string;
  description: string;
}

const TEST_SLABS: TestSlab[] = [
  {
    criteria: '90.01% – 100% Score:',
    highlight: '100% Fee Waiver',
    description: 'Top percentile merit admission across all disciplines',
  },
  {
    criteria: '80.00% – 90.00% Score:',
    highlight: '50% Direct Concession',
    description: 'Automatic deduction applied on semester billing',
  },
  {
    criteria: '70.00% – 79.99% Score:',
    highlight: '40% Merit Concession',
    description: 'Undergraduate & postgraduate degree programs',
  },
  {
    criteria: '60.00% – 69.99% Score:',
    highlight: '30% Merit Concession',
    description: 'Undergraduate qualifying eligibility tier concession',
  },
  {
    criteria: 'Single Girl Child (ESR):',
    highlight: 'Need-Based Exemption',
    description: 'Affirmative empowerment grant for female scholars',
  },
  {
    criteria: 'Armed Forces & NCC:',
    highlight: '25% Defense Support',
    description: 'Recognizing national service and paramilitary families',
  },
];

const CORE_CATEGORIES: ScholarshipCategory[] = [
  {
    badge: 'UP TO 50% OFF',
    title: 'Merit-Based Academic',
    description:
      'Automatic waiver calculated from 10+2 or graduation aggregate scores across CBSE, ISC & State boards.',
  },
  {
    badge: 'NEED-BASED',
    title: 'Social Welfare (ESR)',
    description:
      'Dedicated assistance for single-girl child, orphans, and lower-income scholars with documented credentials.',
  },
  {
    badge: '25% WARDS QUOTA',
    title: 'Defense & NCC Cadets',
    description:
      "Honoring armed forces martyrs, serving defense personnel, and 'A/B/C' NCC certificate holders.",
  },
  {
    badge: 'UP TO 100%',
    title: 'Sports Achievers',
    description:
      'Recognizing state, national, and international medal-winning athletes with full sports scholarships.',
  },
];

export default function RbgsetTiers() {
  return (
    <section
      id="rbgset"
      className="relative w-full overflow-hidden bg-white py-16 sm:py-20"
    >
      {/* Soft Red Ambient Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-96 w-[780px] rounded-full bg-[#E31E24]/[0.05] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -right-24 h-80 w-80 rounded-full bg-[#E31E24]/[0.04] blur-3xl"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading & Subtitle */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] text-[#0F172A] tracking-tight leading-snug">
            <span className="font-bold">RBGSET Entrance</span>{' '}
            <span className="font-normal">&amp; Merit Assessment Tiers</span>
          </h2>
          <p className="mt-2.5 font-sans text-[14px] font-normal text-[#475569] leading-relaxed">
            Calibrated transparent fee concession matrices designed to recognize academic
            mastery, armed forces wards, and premier sports athletes.
          </p>
        </div>

        {/* Main Box: Distinctive Features of RBGSET 2027 Test Slabs */}
        <div className="rounded-2xl border border-gray-200/90 bg-white/90 backdrop-blur-xs p-5 sm:p-7 lg:p-8 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">
          <h3 className="font-display text-sm sm:text-base font-bold text-[#111827] mb-5">
            Distinctive Features of RBGSET 2027 Test Slabs
          </h3>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            {/* Left 6 Slab Cards (2x3 Grid) */}
            <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {TEST_SLABS.map((slab) => (
                <div
                  key={slab.criteria}
                  className="rounded-xl bg-[#F3F4F6] border border-gray-200/60 px-4 py-3.5 transition-colors hover:border-[#D31126]/30"
                >
                  <p className="font-display text-[12px] font-bold text-[#111827] leading-snug">
                    {slab.criteria}{' '}
                    <span className="text-[#D31126]">{slab.highlight}</span>
                  </p>
                  <p className="mt-1 font-sans text-[12px] font-normal text-gray-500 leading-snug">
                    {slab.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Right CTA Column */}
            <div className="lg:col-span-4 lg:border-l lg:border-gray-200 lg:pl-6 flex flex-col items-center text-center justify-center space-y-3">
              <h4 className="font-display text-sm sm:text-base font-bold text-[#111827]">
                Apply for RBGSET Examination
              </h4>
              <p className="font-sans text-[12px] font-normal text-gray-500 leading-relaxed max-w-xs">
                Fast-track scholarship merit slot allotment with instant evaluation upon
                submission.
              </p>
              <button
                type="button"
                data-open-apply-modal
                className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#D31126] px-5 py-3 font-display text-[12px] font-bold uppercase tracking-wider text-white shadow-sm hover:bg-[#b50e20] transition-colors cursor-pointer"
              >
                <span>APPLY FOR RBGSET SCHOLARSHIP</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <p className="font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400">
                FREE MOCK TEST INCLUDED • FAST RESULTS
              </p>
            </div>
          </div>
        </div>

        {/* Core Scholarship Categories */}
        <div className="mt-12">
          <div className="flex items-center gap-2 mb-5">
            <span className="h-[2px] w-4 bg-[#D31126]" />
            <span className="font-display text-[11px] font-bold uppercase tracking-widest text-gray-600">
              CORE SCHOLARSHIP CATEGORIES
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {CORE_CATEGORIES.map((cat) => (
              <div
                key={cat.title}
                className="rounded-2xl bg-white border border-gray-200/80 p-5 sm:p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
              >
                <span className="inline-block rounded-md bg-[#FEE2E2] px-2.5 py-1 font-sans text-[10px] font-extrabold uppercase tracking-wider text-[#D31126]">
                  {cat.badge}
                </span>
                <h3 className="mt-3.5 font-display text-sm sm:text-base font-bold text-[#111827]">
                  {cat.title}
                </h3>
                <p className="mt-2 font-sans text-[12px] font-normal text-gray-500 leading-relaxed">
                  {cat.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Banner: RBU Alumni Higher Education Scholarship */}
        <div className="mt-7 rounded-2xl bg-white border border-gray-200/80 px-5 py-4 sm:px-7 sm:py-5 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h3 className="font-display text-sm sm:text-base font-bold text-[#111827]">
              RBU Alumni Higher Education Scholarship
            </h3>
            <p className="mt-0.5 font-sans text-[12px] font-normal text-gray-500">
              Exclusive continuing education discount for RBU graduates transitioning to PG or
              Ph.D. programs.
            </p>
          </div>
          <button
            type="button"
            data-open-apply-modal
            className="shrink-0 rounded-lg bg-[#0F172A] px-5 py-2.5 font-display text-[12px] font-bold uppercase tracking-wider text-white hover:bg-gray-800 transition-colors cursor-pointer"
          >
            APPLY NOW
          </button>
        </div>
      </div>
    </section>
  );
}