import Image from 'next/image';

interface StepItem {
  number: string;
  badgeColor: 'red' | 'dark';
  eyebrow: string;
  title: string;
  description: string;
  mobileDescription: string;
  footerLabel: string;
  footerColor: 'red' | 'dark';
}

const STEPS: StepItem[] = [
  {
    number: '01',
    badgeColor: 'red',
    eyebrow: '3–5 MINUTES',
    title: 'Register & Apply',
    description:
      'Fill out the online application form with your personal and qualifying academic details.',
    mobileDescription:
      'Fill the online form with personal & academic details.',
    footerLabel: 'Step 1: Initiation',
    footerColor: 'red',
  },
  {
    number: '02',
    badgeColor: 'dark',
    eyebrow: 'FINAL ENROLMENT',
    title: 'Application Fee',
    description:
      'Complete the nominal application fee via secure payment gateways, net banking, or UPI modes.',
    mobileDescription:
      'Pay securely via card, UPI, or net banking.',
    footerLabel: 'Step 2: Scrutiny',
    footerColor: 'dark',
  },
  {
    number: '03',
    badgeColor: 'dark',
    eyebrow: 'FINAL ENROLMENT',
    title: 'Confirm & Pay Fees',
    description:
      'Receive your provisional admission offer letter, select your eligible scholarship concession, and deposit course fees.',
    mobileDescription:
      'Receive provisional offer letter & reserve your seat.',
    footerLabel: 'Step 3: Processing',
    footerColor: 'dark',
  },
  {
    number: '04',
    badgeColor: 'red',
    eyebrow: 'WITHIN 24–48 HRS',
    title: 'Submit Documents',
    description:
      'Upload mark sheets, entrance scorecards (if applicable), and qualifying certificates easily.',
    mobileDescription:
      'Upload mark sheets & ID for instant verification.',
    footerLabel: 'Step 4: Allotment',
    footerColor: 'red',
  },
];

export default function JourneySteps() {
  return (
    <section className="relative w-full overflow-hidden py-12 sm:py-16 lg:py-20 bg-[#FAF8F5]">
      {/* Background Campus Photo: Full on Mobile / Right-Aligned & Top-Anchored on Tablet & Desktop */}
      <div className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[68%] lg:w-[62%] z-0">
        <Image
          src="/journey/bg.webp"
          alt="Students walking on Rayat Bahra Professional University campus"
          fill
          sizes="(max-width: 768px) 100vw, 65vw"
          className="object-cover object-top"
        />
        {/* Smooth Left-Edge Blend into #FAF8F5 on Tablet & Desktop */}
        <div
          aria-hidden="true"
          className="hidden md:block absolute inset-0 bg-gradient-to-r from-[#FAF8F5] via-[#FAF8F5]/55 to-transparent"
        />
      </div>

      {/* Soft Cream Wash on Mobile Only */}
      <div
        aria-hidden="true"
        className="md:hidden pointer-events-none absolute inset-0 z-0 bg-[#FAF8F5]/75"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading & Subtitle */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-12">
          {/* Mobile Heading (< 768px) */}
          <h2 className="md:hidden font-display text-[26px] sm:text-3xl text-[#14171F] tracking-tight leading-[1.18]">
            <span className="font-extrabold">
              Your Journey to Rayat <br />
              Bahra
            </span>{' '}
            <span className="font-light text-[#1E232D]">Starts Here</span>
          </h2>

          {/* Tablet & Desktop Heading (>= 768px) */}
          <h2 className="hidden md:block font-display text-[30px] lg:text-[36px] text-[#14171F] tracking-tight leading-[1.2]">
            <span className="font-bold">Your Journey to</span>{' '}
            <span className="font-normal">
              Rayat Bahra Professional <br className="hidden lg:inline" />
              University Starts Here
            </span>
          </h2>

          {/* Subtitle */}
          <p className="mt-2.5 font-sans text-[13px] sm:text-[14px] font-normal text-[#374151] leading-relaxed max-w-xl mx-auto">
            <span className="md:hidden">
              A fast, transparent 4-step digital pathway for seamless admission.
            </span>
            <span className="hidden md:inline">
              A fast, transparent, 4-step digital pathway designed for seamless
              application, fast verification, and immediate provisional seat
              lock.
            </span>
          </p>
        </div>

        {/* 4 Step Cards: 2x2 Grid on Mobile & Tablet, 4-Column Row on Desktop */}
        <div className="relative grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
          {STEPS.map((step, idx) => (
            <div key={step.number} className="relative flex">
              {/* Red Connector Line Between Cards (Desktop) */}
              {idx < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden lg:block absolute -right-4 top-11 w-2.5 h-[2px] bg-[#D31126] z-20"
                />
              )}

              {/* MOBILE CARD LAYOUT (< 768px) */}
              <div className="md:hidden w-full rounded-2xl bg-[#FAF8F5]/95 backdrop-blur-xs border border-[#E5E0D8] p-4 shadow-[0_6px_20px_rgba(0,0,0,0.06)] flex flex-col">
                <div className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#C8161D] font-display text-[13px] font-bold text-white shadow-xs">
                  {step.number}
                </div>
                <h3 className="mt-3.5 font-display text-[16px] font-bold text-[#14171F] leading-snug">
                  {step.title}
                </h3>
                <p className="mt-1.5 font-sans text-[12.5px] font-normal text-[#4B5563] leading-relaxed">
                  {step.mobileDescription}
                </p>
              </div>

              {/* TABLET & DESKTOP CARD LAYOUT (>= 768px) */}
              <div className="hidden md:flex w-full rounded-2xl bg-white/95 backdrop-blur-xs border border-gray-200/80 p-6 shadow-[0_10px_28px_rgba(15,23,42,0.08)] flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
                <div>
                  {/* Number Badge */}
                  <div
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-xl font-display text-sm font-extrabold text-white shadow-xs ${
                      step.badgeColor === 'red' ? 'bg-[#D31126]' : 'bg-[#0F172A]'
                    }`}
                  >
                    {step.number}
                  </div>

                  {/* Eyebrow */}
                  <p className="mt-5 font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    {step.eyebrow}
                  </p>

                  {/* Title */}
                  <h3 className="mt-1 font-display text-base font-bold text-[#111827]">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="mt-2 font-sans text-[12px] font-normal text-gray-500 leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Bottom Step Footer */}
                <div className="mt-6 pt-3.5 border-t border-gray-100">
                  <span
                    className={`font-display text-[12px] font-bold ${
                      step.footerColor === 'red'
                        ? 'text-[#D31126]'
                        : 'text-[#0F172A]'
                    }`}
                  >
                    {step.footerLabel}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA Button & Trust Indicators */}
        <div className="mt-7 md:mt-10 text-center">
          <button
            type="button"
            data-open-apply-modal
            className="w-full md:w-auto inline-flex items-center justify-center rounded-full md:rounded-lg bg-[#C8161D] md:bg-[#D31126] px-8 py-3.5 font-display text-[12.5px] md:text-[12px] font-bold uppercase tracking-wider text-white shadow-md hover:bg-[#b50e20] transition-colors cursor-pointer"
          >
            APPLY NOW (TAKES ONLY 3-5 MINS)
          </button>

          <div className="hidden md:flex mt-4 flex-wrap items-center justify-center gap-x-4 gap-y-1.5 font-sans text-[12px] font-medium text-[#1F2937]">
            <span>100% Paperless Process</span>
            <span className="text-gray-400">•</span>
            <span>24/7 Secure Document Confirmation</span>
            <span className="text-gray-400">•</span>
            <span>Dedicated Helpline Support</span>
          </div>
        </div>
      </div>
    </section>
  );
}