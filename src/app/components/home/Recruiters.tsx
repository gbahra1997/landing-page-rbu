import Image from 'next/image';

interface RecruiterItem {
  name: string;
  logo: string;
}

const RECRUITERS: RecruiterItem[] = [
  // Row 1
  { name: 'Mahindra', logo: '/recruiters/Mahindra.webp' },
  { name: 'Tech Mahindra', logo: '/recruiters/TechMahindra.webp' },
  { name: 'Cisco', logo: '/recruiters/Cisco.webp' },
  { name: 'AWS', logo: '/recruiters/AWS.webp' },
  { name: 'American Red Cross', logo: '/recruiters/AmericanRedCross.webp' },
  { name: 'Anderson', logo: '/recruiters/Anderson.webp' },
  { name: 'Huawei', logo: '/recruiters/Huawei.webp' },
  { name: 'Airtel', logo: '/recruiters/Airtel.webp' },

  // Row 2
  { name: 'John Deere', logo: '/recruiters/JohnDeere.webp' },
  { name: 'Nestlé', logo: '/recruiters/Nestle.webp' },
  { name: 'HDFC Bank', logo: '/recruiters/HDFCBank.webp' },
  { name: 'Zensar', logo: '/recruiters/Zensar.webp' },
  { name: 'ICICI Bank', logo: '/recruiters/ICICIBank.webp' },
  { name: 'Sun Pharma', logo: '/recruiters/SunPharma.webp' },
  { name: 'Abbott', logo: '/recruiters/Abbott.webp' },
  { name: 'Cipla', logo: '/recruiters/Cipla.webp' },
];

export default function Recruiters() {
  return (
    <section id="recruiters" className="w-full bg-[#F6F3F1] py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading & Subtitle */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] text-[#0F172A] tracking-tight leading-snug">
            <span className="font-bold">Empowering Futures Through</span>{' '}
            <span className="font-normal">Industry Collaboration</span>
          </h2>
          <p className="mt-2.5 font-sans text-[14px] font-normal text-[#475569] leading-relaxed max-w-lg mx-auto">
            Over 500+ Fortune 500 multinationals actively recruit from RBPU campus drives
            each academic season.
          </p>
        </div>

        {/* 8-Column x 2-Row Logo Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3 sm:gap-3.5">
          {RECRUITERS.map((company) => (
            <div
              key={company.name}
              title={company.name}
              className="flex items-center justify-center h-16 sm:h-[72px] rounded-xl bg-white border border-gray-200/70 px-3.5 py-2.5 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm"
            >
              <div className="relative w-full h-9 sm:h-10">
                <Image
                  src={company.logo}
                  alt={company.name}
                  fill
                  sizes="(max-width: 640px) 140px, (max-width: 1024px) 150px, 120px"
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}