// interface MetricItem {
//   value: string;
//   title: string;
//   subtitle: string;
//   accent: 'red' | 'cream';
// }

// const METRICS: MetricItem[] = [
//   {
//     value: '1,175+',
//     title: 'Companies Visited',
//     subtitle: 'Where learning meets industry',
//     accent: 'red',
//   },
//   {
//     value: '200+',
//     title: 'Academic Programs',
//     subtitle: 'Industry-Aligned Degrees',
//     accent: 'cream',
//   },
//   {
//     value: '35+',
//     title: 'Countries Represented',
//     subtitle: 'Vibrant Diversity',
//     accent: 'red',
//   },
//   {
//     value: '3,000+',
//     title: 'Hostel Capacity',
//     subtitle: 'Secure Campus Residencies',
//     accent: 'cream',
//   },
//   {
//     value: '120+',
//     title: 'Quantum Labs',
//     subtitle: 'Student Residences',
//     accent: 'red',
//   },
// ];

// export default function KeyHighlightMetrics() {
//   return (
//     <section className="w-full bg-[#0B0F19] py-10 sm:py-12 border-y border-white/5">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-6 text-center">
//           {METRICS.map((item, idx) => (
//             <div
//               key={item.title}
//               className={`flex flex-col items-center justify-center ${
//                 idx === METRICS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
//               }`}
//             >
//               <span
//                 className={`font-display text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-none ${
//                   item.accent === 'red' ? 'text-[#E31E24]' : 'text-[#F3E5AB]'
//                 }`}
//               >
//                 {item.value}
//               </span>

//               <h3 className="mt-2.5 font-display text-sm font-bold text-white tracking-wide">
//                 {item.title}
//               </h3>

//               <p className="mt-0.5 font-sans text-[12px] font-normal text-gray-400">
//                 {item.subtitle}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }






interface MetricItem {
  value: string;
  title: string;
  subtitle: string;
  accent: 'red' | 'cream';
}

const METRICS: MetricItem[] = [
  {
    value: '1,175+',
    title: 'Companies Visited',
    subtitle: 'Where learning meets industry',
    accent: 'red',
  },
  {
    value: '200+',
    title: 'Academic Programs',
    subtitle: 'Industry-Aligned Degrees',
    accent: 'cream',
  },
  {
    value: '35+',
    title: 'Countries Represented',
    subtitle: 'Vibrant Diversity',
    accent: 'red',
  },
  {
    value: '3,000+',
    title: 'Hostel Capacity',
    subtitle: 'Secure Campus Residencies',
    accent: 'cream',
  },
  {
    value: '120+',
    title: 'Quantum Labs',
    subtitle: 'Student Residences',
    accent: 'red',
  },
];

const MOBILE_METRICS = [
  { value: '1,175+', label: 'Recruiting Partners' },
  { value: '200+', label: 'Academic Programs' },
  { value: '35+', label: 'Countries Represented' },
  { value: '3,000+', label: 'Hostel Capacity' },
];

export default function KeyHighlightMetrics() {
  return (
    <section className="w-full bg-[#0A0F1A] lg:bg-[#0B0F19] py-7 lg:py-12 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* MOBILE VIEW: Combined Placement Milestone Banner + 2x2 Metric Cards */}
        <div className="lg:hidden space-y-3">
          {/* Top Crimson Milestone Card */}
          <div className="rounded-2xl bg-[#C81E1E] px-5 py-4 flex items-center justify-between gap-3 shadow-sm">
            <div>
              <span className="block font-sans text-[10px] font-bold uppercase tracking-[0.08em] text-white/90">
                PLACEMENT MILESTONE
              </span>
              <span className="mt-1 block font-sans text-[28px] font-extrabold tracking-tight text-white leading-none">
                ₹1.25 CR
              </span>
            </div>

            <span className="shrink-0 rounded-full bg-black/25 px-3.5 py-1.5 font-sans text-[10px] font-bold uppercase tracking-wider text-white">
              HIGHEST PACKAGE
            </span>
          </div>

          {/* 2x2 Dark Slate Metric Cards */}
          <div className="grid grid-cols-2 gap-3">
            {MOBILE_METRICS.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl bg-[#1A202C] border border-white/5 px-4 py-4 flex flex-col justify-center"
              >
                <span className="font-sans text-[24px] font-extrabold tracking-tight text-white leading-none">
                  {item.value}
                </span>
                <span className="mt-1.5 font-sans text-[12px] font-normal text-[#94A3B8] leading-snug">
                  {item.label}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* DESKTOP VIEW (Unchanged) */}
        <div className="hidden lg:grid grid-cols-5 gap-6 text-center">
          {METRICS.map((item) => (
            <div
              key={item.title}
              className="flex flex-col items-center justify-center"
            >
              <span
                className={`font-display text-[42px] font-black tracking-tight leading-none ${
                  item.accent === 'red' ? 'text-[#E31E24]' : 'text-[#F3E5AB]'
                }`}
              >
                {item.value}
              </span>

              <h3 className="mt-2.5 font-display text-sm font-bold text-white tracking-wide">
                {item.title}
              </h3>

              <p className="mt-0.5 font-sans text-[12px] font-normal text-gray-400">
                {item.subtitle}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}