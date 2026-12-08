// import Image from 'next/image';

// interface StepItem {
//   number: string;
//   badgeColor: 'red' | 'dark';
//   eyebrow: string;
//   title: string;
//   description: string;
//   footerLabel: string;
//   footerColor: 'red' | 'dark';
// }

// const STEPS: StepItem[] = [
//   {
//     number: '01',
//     badgeColor: 'red',
//     eyebrow: '3–5 MINUTES',
//     title: 'Register & Apply',
//     description:
//       'Fill out the online application form with your personal and qualifying academic details.',
//     footerLabel: 'Step 1: Initiation',
//     footerColor: 'red',
//   },
//   {
//     number: '02',
//     badgeColor: 'dark',
//     eyebrow: 'FINAL ENROLMENT',
//     title: 'Application Fee',
//     description:
//       'Complete the nominal application fee via secure payment gateways, net banking, or UPI modes.',
//     footerLabel: 'Step 2: Scrutiny',
//     footerColor: 'dark',
//   },
//   {
//     number: '03',
//     badgeColor: 'dark',
//     eyebrow: 'FINAL ENROLMENT',
//     title: 'Confirm & Pay Fees',
//     description:
//       'Receive your provisional admission offer letter, select your eligible scholarship concession, and deposit course fees.',
//     footerLabel: 'Step 3: Processing',
//     footerColor: 'dark',
//   },
//   {
//     number: '04',
//     badgeColor: 'red',
//     eyebrow: 'WITHIN 24–48 HRS',
//     title: 'Submit Documents',
//     description:
//       'Upload mark sheets, entrance scorecards (if applicable), and qualifying certificates easily.',
//     footerLabel: 'Step 4: Allotment',
//     footerColor: 'red',
//   },
// ];

// export default function JourneySteps() {
//   return (
//     <section className="relative w-full overflow-hidden py-16 sm:py-20 bg-[#0B1120]">
//       {/* Background Campus Photo Shifted Right */}
//       <div className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[82%] translate-x-6 sm:translate-x-12">
//         <Image
//           src="/journey/bg.webp"
//           alt="Students walking on Rayat Bahra University campus"
//           fill
//           sizes="100vw"
//           className="object-cover object-center"
//         />
//       </div>

//       {/* Transparent Left-to-Right Dark Overlay */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090E1A]/90 via-[#090E1A]/75 to-[#090E1A]/45"
//       />

//       <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Heading & Subtitle */}
//         <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
//           <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] text-white tracking-tight leading-snug">
//             <span className="font-bold">Your Journey to</span>{' '}
//             <span className="font-normal">
//               Rayat Bahra University Starts Here
//             </span>
//           </h2>
//           <p className="mt-2.5 font-sans text-[14px] font-normal text-gray-200 leading-relaxed max-w-xl mx-auto">
//             A fast, transparent, 4-step digital pathway designed for seamless application,
//             fast verification, and immediate provisional seat lock.
//           </p>
//         </div>

//         {/* 4 Step Cards with Red Connector Dashes on Desktop */}
//         <div className="relative grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
//           {STEPS.map((step, idx) => (
//             <div key={step.number} className="relative flex">
//               {/* Connector Line Between Cards (Desktop) */}
//               {idx < STEPS.length - 1 && (
//                 <span
//                   aria-hidden="true"
//                   className="hidden lg:block absolute -right-4 top-10 w-2.5 h-[2px] bg-[#D31126] z-20"
//                 />
//               )}

//               <div className="w-full rounded-2xl bg-white/95 backdrop-blur-xs border border-white/20 p-6 shadow-[0_12px_32px_rgba(0,0,0,0.28)] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
//                 <div>
//                   {/* Number Badge */}
//                   <div
//                     className={`inline-flex h-10 w-10 items-center justify-center rounded-xl font-display text-sm font-extrabold text-white shadow-xs ${
//                       step.badgeColor === 'red' ? 'bg-[#D31126]' : 'bg-[#0F172A]'
//                     }`}
//                   >
//                     {step.number}
//                   </div>

//                   {/* Eyebrow */}
//                   <p className="mt-5 font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400">
//                     {step.eyebrow}
//                   </p>

//                   {/* Title */}
//                   <h3 className="mt-1 font-display text-base font-bold text-[#111827]">
//                     {step.title}
//                   </h3>

//                   {/* Description */}
//                   <p className="mt-2 font-sans text-[12px] font-normal text-gray-500 leading-relaxed">
//                     {step.description}
//                   </p>
//                 </div>

//                 {/* Bottom Step Footer */}
//                 <div className="mt-6 pt-3.5 border-t border-gray-100">
//                   <span
//                     className={`font-display text-[12px] font-bold ${
//                       step.footerColor === 'red' ? 'text-[#D31126]' : 'text-[#0F172A]'
//                     }`}
//                   >
//                     {step.footerLabel}
//                   </span>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Bottom CTA Button & Trust Indicators */}
//         <div className="mt-10 text-center">
//           <button
//             type="button"
//             data-open-apply-modal
//             className="inline-flex items-center justify-center rounded-lg bg-[#D31126] px-7 py-3.5 font-display text-[12px] font-bold uppercase tracking-wider text-white shadow-md hover:bg-[#b50e20] transition-colors cursor-pointer"
//           >
//             APPLY TODAY (TAKES ONLY 3-5 MINS)
//           </button>

//           <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 font-sans text-[12px] font-medium text-gray-200">
//             <span>100% Paperless Process</span>
//             <span className="text-gray-400">•</span>
//             <span>24/7 Secure Document Confirmation</span>
//             <span className="text-gray-400">•</span>
//             <span>Dedicated Helpline Support</span>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }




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
      'Fill out the online application form with personal and academic details.',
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
      'Complete the nominal registration fee securely via UPI or net banking.',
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
      'Receive your provisional offer letter and claim your eligible scholarship.',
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
      'Upload mark sheets, Aadhaar ID, and qualifying certificates online.',
    footerLabel: 'Step 4: Allotment',
    footerColor: 'red',
  },
];

export default function JourneySteps() {
  return (
    <section className="relative w-full overflow-hidden py-11 sm:py-20 bg-white lg:bg-[#0B1120]">
      {/* Background Campus Photo Shifted Right (Desktop Only) */}
      <div className="hidden lg:block pointer-events-none absolute inset-y-0 right-0 w-[82%] translate-x-12">
        <Image
          src="/journey/bg.webp"
          alt="Students walking on Rayat Bahra University campus"
          fill
          sizes="100vw"
          className="object-cover object-center"
        />
      </div>

      {/* Transparent Left-to-Right Dark Overlay (Desktop Only) */}
      <div
        aria-hidden="true"
        className="hidden lg:block pointer-events-none absolute inset-0 bg-gradient-to-r from-[#090E1A]/90 via-[#090E1A]/75 to-[#090E1A]/45"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading & Subtitle */}
        <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-12">
          <h2 className="font-display text-[23px] sm:text-3xl md:text-[34px] text-[#0F172A] lg:text-white tracking-tight leading-[1.22] sm:leading-snug">
            <span className="lg:hidden font-bold">
              Your Journey to Rayat <br />
              Bahra Starts Here
            </span>
            <span className="hidden lg:inline">
              <span className="font-bold">Your Journey to</span>{' '}
              <span className="font-normal">
                Rayat Bahra University Starts Here
              </span>
            </span>
          </h2>
          <p className="mt-2 sm:mt-2.5 font-sans text-[12.5px] sm:text-[14px] font-normal text-[#475569] lg:text-gray-200 leading-relaxed max-w-xl mx-auto">
            <span className="lg:hidden">
              A fast, transparent 4-step digital admission pathway.
            </span>
            <span className="hidden lg:inline">
              A fast, transparent, 4-step digital pathway designed for seamless
              application, fast verification, and immediate provisional seat
              lock.
            </span>
          </p>
        </div>

        {/* 4 Step Cards */}
        <div className="relative grid grid-cols-1 lg:grid-cols-4 gap-3.5 lg:gap-6">
          {STEPS.map((step, idx) => (
            <div key={step.number} className="relative flex">
              {/* Connector Line Between Cards (Desktop) */}
              {idx < STEPS.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden lg:block absolute -right-4 top-10 w-2.5 h-[2px] bg-[#D31126] z-20"
                />
              )}

              {/* MOBILE CARD LAYOUT */}
              <div className="lg:hidden w-full rounded-2xl bg-[#F8FAFC] border border-slate-200/80 p-4 flex items-start gap-3.5">
                <div className="shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#C81E1E] font-display text-[13px] font-bold text-white">
                  {step.number}
                </div>
                <div>
                  <h3 className="font-display text-[15px] font-bold text-[#0F172A] leading-snug">
                    {step.title}
                  </h3>
                  <p className="mt-1 font-sans text-[12.5px] font-normal text-[#475569] leading-relaxed">
                    {step.mobileDescription}
                  </p>
                </div>
              </div>

              {/* DESKTOP CARD LAYOUT (Unchanged) */}
              <div className="hidden lg:flex w-full rounded-2xl bg-white/95 backdrop-blur-xs border border-white/20 p-6 shadow-[0_12px_32px_rgba(0,0,0,0.28)] flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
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
        <div className="mt-6 lg:mt-10 text-center">
          <button
            type="button"
            data-open-apply-modal
            className="w-full lg:w-auto inline-flex items-center justify-center rounded-full lg:rounded-lg bg-[#C81E1E] lg:bg-[#D31126] px-7 py-3.5 font-display text-[12.5px] lg:text-[12px] font-bold uppercase tracking-wider text-white shadow-sm lg:shadow-md hover:bg-[#b50e20] transition-colors cursor-pointer"
          >
            <span className="lg:hidden">APPLY NOW (TAKES 3–5 MINS)</span>
            <span className="hidden lg:inline">
              APPLY TODAY (TAKES ONLY 3-5 MINS)
            </span>
          </button>

          <div className="hidden lg:flex mt-4 flex-wrap items-center justify-center gap-x-4 gap-y-1.5 font-sans text-[12px] font-medium text-gray-200">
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