// src/app/components/btech-mtech/Stats.tsx
'use client';

interface StatCard {
  rank: string;
  description: string;
  featured?: boolean;
}

const STATS: StatCard[] = [
  {
    rank: '3rd',
    description: 'Ranked Amongst Top Universities of India by Outlook',
  },
  {
    rank: '2nd',
    description:
      'Ranked in Top Prominent Engineering Colleges of India by CSR-GHRDC',
    featured: true,
  },
  {
    rank: '16th',
    description: 'India’s Best B-School by Outlook',
  },
];

export default function Stats() {
  return (
    <section
      className="relative w-full bg-[#090D16] py-10 sm:py-12 lg:py-16 overflow-hidden"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
        {/* Mobile: 1 col | Tablet: 2 cols (3rd spans/centered) | iPad & Desktop (md+): 3 cols */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 items-stretch">
          {STATS.map((item, idx) => (
            <div
              key={item.rank}
              className={`rounded-[20px] sm:rounded-[22px] p-6 sm:p-7 lg:p-8 flex flex-col justify-end md:justify-between min-h-[150px] sm:min-h-[180px] md:min-h-[205px] lg:min-h-[225px] transition-transform duration-200 hover:-translate-y-1 ${
                idx === 2 ? 'sm:col-span-2 md:col-span-1' : ''
              } ${
                item.featured
                  ? 'bg-[#C81E24] text-white shadow-[0_14px_34px_rgba(200,30,36,0.28)]'
                  : 'bg-[#1D2432] border border-[#2D3648] text-white shadow-[0_12px_28px_rgba(0,0,0,0.25)]'
              }`}
            >
              {/* Short top accent bar (hidden on mobile, visible on tablet/iPad/desktop) */}
              <span
                className={`hidden md:block w-8 h-[3px] rounded-full mb-10 lg:mb-12 ${
                  item.featured ? 'bg-white' : 'bg-[#F8B4B4]'
                }`}
              />

              {/* Rank & Description */}
              <div>
                <div
                  className={`text-[36px] sm:text-[38px] lg:text-[42px] font-extrabold leading-none tracking-tight ${
                    item.featured ? 'text-white' : 'text-[#F8B4B4]'
                  }`}
                >
                  {item.rank}
                </div>
                <p className="mt-3 text-[13px] sm:text-[13px] lg:text-[14px] font-bold leading-[1.4] text-white">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}