import Image from 'next/image';

interface InfraCardItem {
  image: string;
  title: string;
  description: string;
  tag: string;
}

const INFRA_CARDS: InfraCardItem[] = [
  {
    image: '/infra/1.webp',
    title: '120+ Advanced Labs',
    description:
      'Quantum computing clusters, AI development suites, robotics testbeds, and biomedical instrumentation.',
    tag: 'EXPLORE RESEARCH BAYS',
  },
  {
    image: '/infra/2.webp',
    title: '24/7 Digital Library',
    description:
      'Over 250,000 physical volumes, seamless access to IEEE, Springer, and global open-access repositories.',
    tag: 'LEARNING COMMONS',
  },
  {
    image: '/infra/3.webp',
    title: 'Olympic Sports Arena',
    description:
      'Full-size athletic tracks, badminton arenas, multi-turf football stadium, and professional indoor gymnasium.',
    tag: 'ATHLETIC COMPLEXES',
  },
  {
    image: '/infra/4.webp',
    title: 'Modern Living Spaces',
    description:
      'Fully air-conditioned residential towers with multi-cuisine dining, medical care center, and secure access.',
    tag: 'RESIDENTIAL SPECS',
  },
];

export default function Infrastructure() {
  return (
    <section id="infrastructure" className="w-full bg-white py-16 sm:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading & Subtitle */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] text-[#0F172A] tracking-tight leading-snug">
            <span className="font-bold">World-Class</span>{' '}
            <span className="font-normal">Campus Infrastructure</span>
          </h2>
          <p className="mt-2.5 font-sans text-[14px] font-normal text-[#475569] leading-relaxed max-w-xl mx-auto">
            Known for its academic excellence, cutting-edge research, and industry
            immersion, Rayat Bahra Professional University boasts world-class
            infrastructure sprawling over an expansive green campus.
          </p>
        </div>

        {/* Main Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">
          {/* LEFT COLUMN: Crimson Stats Card + Student Photo */}
          <div className="lg:col-span-5 flex flex-col overflow-hidden rounded-2xl bg-[#E31E24] text-white shadow-lg">
            {/* Top 3 Stacked Stats */}
            <div className="divide-y divide-white/15 px-6 sm:px-8">
              <div className="py-5 sm:py-6">
                <span className="block font-display text-3xl sm:text-4xl font-black tracking-tight leading-none">
                  3,000+
                </span>
                <span className="mt-1.5 block font-sans text-[12px] font-medium text-red-100 leading-tight">
                  Hostel <br />
                  Capacity
                </span>
              </div>

              <div className="py-5 sm:py-6">
                <span className="block font-display text-3xl sm:text-4xl font-black tracking-tight leading-none">
                  35+
                </span>
                <span className="mt-1.5 block font-sans text-[10px] font-bold uppercase tracking-wider text-red-100 leading-tight">
                  COUNTRIES <br />
                  REPRESENTED
                </span>
              </div>

              <div className="py-5 sm:py-6">
                <span className="block font-display text-3xl sm:text-4xl font-black tracking-tight leading-none">
                  1,175+
                </span>
                <span className="mt-1.5 block font-sans text-[12px] font-medium text-red-100 leading-tight">
                  Recruiters <br />
                  Visited
                </span>
              </div>
            </div>

            {/* Bottom Photo with Overlay Caption */}
            <div className="relative min-h-[280px] sm:min-h-[320px] flex-1 w-full">
              <Image
                src="/infra/girl.webp"
                alt="Rayat Bahra Professional University student on campus"
                fill
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-cover object-top"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/75 via-black/30 to-transparent"
              />
              <span className="absolute bottom-3.5 left-4 z-10 font-sans text-[11px] font-medium text-white/95">
                Innovation &amp; Incubation Ecosystem
              </span>
            </div>
          </div>

          {/* RIGHT COLUMN: Dark Smart Campus Header Card + 2x2 Facility Grid */}
          <div className="lg:col-span-7 flex flex-col gap-5">
            {/* Dark Navy Banner Card */}
            <div className="rounded-2xl bg-[#0F172A] px-6 py-7 sm:px-8 sm:py-8 text-white shadow-md">
              <h3 className="font-display text-xl sm:text-2xl font-extrabold leading-snug">
                200+ Acres Lush Green <br />
                Smart Campus
              </h3>
              <p className="mt-2.5 font-sans text-[12px] font-normal text-gray-300 leading-relaxed max-w-lg">
                Equipped with Wi-Fi enabled digital zones, solar-powered facilities, and
                serene avenues designed for immersive collaborative discovery.
              </p>
            </div>

            {/* 2x2 Infrastructure Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 flex-1">
              {INFRA_CARDS.map((card) => (
                <div
                  key={card.title}
                  className="group flex flex-col overflow-hidden rounded-2xl bg-white border border-gray-200/80 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                >
                  {/* Top Image */}
                  <div className="relative h-40 sm:h-44 w-full overflow-hidden bg-gray-100">
                    <Image
                      src={card.image}
                      alt={card.title}
                      fill
                      sizes="(max-width: 640px) 100vw, 320px"
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>

                  {/* Card Body */}
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h4 className="font-display text-sm sm:text-base font-bold text-[#111827]">
                        {card.title}
                      </h4>
                      <p className="mt-1.5 font-sans text-[12px] font-normal text-gray-500 leading-relaxed">
                        {card.description}
                      </p>
                    </div>

                    <span className="mt-4 inline-block font-display text-[10px] font-bold uppercase tracking-wider text-[#D31126]">
                      {card.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}