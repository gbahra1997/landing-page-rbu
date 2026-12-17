import Image from 'next/image';

interface RecruiterItem {
  name: string;
  logo: string;
}

const ROW_1_RECRUITERS: RecruiterItem[] = [
  { name: 'Mahindra', logo: '/home/recruiters/Mahindra.webp' },
  { name: 'Tech Mahindra', logo: '/home/recruiters/TechMahindra.webp' },
  { name: 'Cisco', logo: '/home/recruiters/Cisco.webp' },
  { name: 'AWS', logo: '/home/recruiters/AWS.webp' },
  { name: 'American Red Cross', logo: '/home/recruiters/AmericanRedCross.webp' },
  { name: 'Anderson', logo: '/home/recruiters/Anderson.webp' },
  { name: 'Huawei', logo: '/home/recruiters/Huawei.webp' },
  { name: 'Airtel', logo: '/home/recruiters/Airtel.webp' },
];

const ROW_2_RECRUITERS: RecruiterItem[] = [
  { name: 'John Deere', logo: '/home/recruiters/JohnDeere.webp' },
  { name: 'Nestlé', logo: '/home/recruiters/Nestle.webp' },
  { name: 'HDFC Bank', logo: '/home/recruiters/HDFCBank.webp' },
  { name: 'Zensar', logo: '/home/recruiters/Zensar.webp' },
  { name: 'ICICI Bank', logo: '/home/recruiters/ICICIBank.webp' },
  { name: 'Sun Pharma', logo: '/home/recruiters/SunPharma.webp' },
  { name: 'Abbott', logo: '/home/recruiters/Abbott.webp' },
  { name: 'Cipla', logo: '/home/recruiters/Cipla.webp' },
];

// Duplicated once per track for an exact -50% seamless infinite loop
const ROW_1_TRACK = [...ROW_1_RECRUITERS, ...ROW_1_RECRUITERS];
const ROW_2_TRACK = [...ROW_2_RECRUITERS, ...ROW_2_RECRUITERS];

export default function Recruiters() {
  return (
    <section
      id="recruiters"
      className="w-full bg-[#F6F3F1] py-16 sm:py-20 overflow-hidden"
    >
      {/* Scoped keyframes for smooth opposing horizontal marquee tracks */}
      <style>{`
        @keyframes recruiterMarqueeLeft {
          0% {
            transform: translate3d(0%, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        @keyframes recruiterMarqueeRight {
          0% {
            transform: translate3d(-50%, 0, 0);
          }
          100% {
            transform: translate3d(0%, 0, 0);
          }
        }
        .recruiter-track-left {
          animation: recruiterMarqueeLeft 28s linear infinite;
        }
        .recruiter-track-right {
          animation: recruiterMarqueeRight 28s linear infinite;
        }
        .recruiter-marquee-group:hover .recruiter-track-left,
        .recruiter-marquee-group:hover .recruiter-track-right {
          animation-play-state: paused;
        }
      `}</style>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading & Subtitle */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] text-[#0F172A] tracking-tight leading-snug">
            <span className="font-bold">Empowering Futures Through</span>{' '}
            <span className="font-normal">Industry Collaboration</span>
          </h2>
          <p className="mt-2.5 font-sans text-[14px] font-normal text-[#475569] leading-relaxed max-w-lg mx-auto">
            Over 500+ Fortune 500 multinationals actively recruit from RBU campus drives
            each academic season.
          </p>
        </div>

        {/* Dual-Row Opposing Logo Marquee with Soft Edge Fade */}
        <div
          className="recruiter-marquee-group relative space-y-3.5 sm:space-y-4 overflow-hidden py-1"
          style={{
            maskImage:
              'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
            WebkitMaskImage:
              'linear-gradient(to right, transparent, black 6%, black 94%, transparent)',
          }}
        >
          {/* ROW 1: Right -> Left */}
          <div className="recruiter-track-left flex flex-nowrap w-max">
            {ROW_1_TRACK.map((company, idx) => (
              <div
                key={`row1-${company.name}-${idx}`}
                className="shrink-0 pr-3 sm:pr-3.5"
              >
                <div
                  title={company.name}
                  className="flex items-center justify-center w-36 sm:w-44 h-16 sm:h-[72px] rounded-xl bg-white border border-gray-200/70 px-4 py-2.5 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <div className="relative w-full h-9 sm:h-10">
                    <Image
                      src={company.logo}
                      alt={company.name}
                      fill
                      sizes="(max-width: 640px) 144px, 176px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ROW 2: Left -> Right */}
          <div className="recruiter-track-right flex flex-nowrap w-max">
            {ROW_2_TRACK.map((company, idx) => (
              <div
                key={`row2-${company.name}-${idx}`}
                className="shrink-0 pr-3 sm:pr-3.5"
              >
                <div
                  title={company.name}
                  className="flex items-center justify-center w-36 sm:w-44 h-16 sm:h-[72px] rounded-xl bg-white border border-gray-200/70 px-4 py-2.5 shadow-2xs transition-all duration-300 hover:-translate-y-0.5 hover:shadow-sm"
                >
                  <div className="relative w-full h-9 sm:h-10">
                    <Image
                      src={company.logo}
                      alt={company.name}
                      fill
                      sizes="(max-width: 640px) 144px, 176px"
                      className="object-contain"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}