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

export default function KeyHighlightMetrics() {
  return (
    <section className="w-full bg-[#0B0F19] py-10 sm:py-12 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-8 sm:gap-6 text-center">
          {METRICS.map((item, idx) => (
            <div
              key={item.title}
              className={`flex flex-col items-center justify-center ${
                idx === METRICS.length - 1 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <span
                className={`font-display text-3xl sm:text-4xl lg:text-[42px] font-black tracking-tight leading-none ${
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