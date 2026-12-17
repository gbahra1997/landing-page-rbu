import Image from 'next/image';
import { Lightbulb, FlaskConical, Award, ArrowRight } from 'lucide-react';

interface JourneyStep {
  number: string;
  stage: string;
  title: string;
  subtitle: string;
  icon: typeof Lightbulb;
  desktopIconBg: string;
}

const JOURNEY_STEPS: JourneyStep[] = [
  {
    number: '01',
    stage: 'ASPIRATION',
    title: 'Bold Academic Goals',
    subtitle: 'Unlocked with ₹50+ Crores in RBGSET scholarships',
    icon: Lightbulb,
    desktopIconBg: 'bg-[#D91926]',
  },
  {
    number: '02',
    stage: 'TRANSFORMATION',
    title: 'Industry-Ready Mastery',
    subtitle: '120+ advanced labs & 300+ global programs',
    icon: FlaskConical,
    desktopIconBg: 'bg-[#2B3240] border border-white/15',
  },
  {
    number: '03',
    stage: 'REALITY',
    title: 'Global Career Launch',
    subtitle: '1,175+ recruiters & ₹1.25 CR highest package',
    icon: Award,
    desktopIconBg: 'bg-[#D91926]',
  },
];

export default function AspirationsToReality() {
  return (
    <section className="relative w-full overflow-hidden bg-[#181E2C] border-t-2 border-[#C8102E] py-12 sm:py-14 md:py-16 lg:py-20">
      {/* Background Image — shifted downward (object-top / 15%) so heads aren't cropped */}
      <Image
        src="/international/aspirations/bg.webp"
        alt=""
        fill
        sizes="100vw"
        className="object-cover object-[center_15%] md:object-[center_18%] z-0"
      />

      {/* Rich Dark Overlay for Crisp Contrast & Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-[#0E131F]/70"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 z-0 bg-gradient-to-r from-[#0B101B]/85 via-[#141A26]/65 to-[#0B101B]/75"
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 lg:gap-10 items-center">
          {/* LEFT COLUMN: Heading & Description */}
          <div className="md:col-span-6 lg:col-span-6">
            {/* Mobile Heading (< 768px) */}
            <h2 className="md:hidden font-display text-[28px] sm:text-[32px] font-extrabold uppercase tracking-tight leading-[1.12] text-white drop-shadow-sm">
              ASPIRATIONS{' '}
              <span className="inline-flex items-center align-middle text-[#FFA8A8]">
                <ArrowRight className="w-6 h-6 stroke-[2.75] mx-0.5" />
              </span>{' '}
              <span className="text-[#FFA8A8]">TO REALITY</span>
            </h2>

            {/* Tablet & Desktop Heading (>= 768px) */}
            <h2 className="hidden md:block font-display text-[30px] lg:text-[38px] xl:text-[42px] font-extrabold uppercase tracking-tight leading-[1.1] text-white drop-shadow-sm">
              <span className="block">ASPIRATIONS</span>
              <span className="mt-1 flex items-center gap-2 text-[#FF3B4E]">
                <ArrowRight className="w-7 h-7 lg:w-8 lg:h-8 stroke-[2.75] shrink-0" />
                <span>TO REALITY</span>
              </span>
            </h2>

            {/* Mobile Copy (< 768px) */}
            <p className="md:hidden mt-3.5 font-sans text-[13.5px] font-normal text-gray-100 leading-relaxed max-w-md drop-shadow-xs">
              Every scholar arrives with a vision. Through live labs and global
              industry mentorship, we transform bold student ambition into
              lifelong career outcomes.
            </p>

            {/* Tablet & Desktop Copy (>= 768px) */}
            <p className="hidden md:block mt-4 font-sans text-[13px] lg:text-[14px] font-normal text-gray-100 leading-relaxed max-w-lg drop-shadow-xs">
              Every scholar arrives with a vision. Through merit scholarships up
              to 100%, hands-on quantum and AI research labs, and global
              industry mentorship, we transform bold student ambition into
              lifelong career outcomes.
            </p>
          </div>

          {/* RIGHT COLUMN: 3 Step Cards */}
          <div className="md:col-span-6 lg:col-span-6 space-y-3.5 md:space-y-3">
            {JOURNEY_STEPS.map((step) => {
              const IconComponent = step.icon;
              return (
                <div
                  key={step.number}
                  className="rounded-full md:rounded-xl bg-[#1C2230]/85 backdrop-blur-md border border-white/15 px-4 py-3.5 sm:px-5 sm:py-4 md:px-5 md:py-3.5 flex items-center gap-4 shadow-lg transition-colors hover:border-white/25"
                >
                  {/* Icon Badge: Circle on Mobile / Rounded Square on Tablet & Desktop */}
                  <div
                    className={`w-11 h-11 md:w-10 md:h-10 rounded-full md:rounded-lg bg-[#D31920] ${step.desktopIconBg} flex items-center justify-center shrink-0 text-white shadow-sm`}
                  >
                    <IconComponent className="w-5 h-5 stroke-[2]" />
                  </div>

                  {/* Card Text */}
                  <div className="min-w-0">
                    {/* Mobile Tag: 01 | ASPIRATION */}
                    <div className="md:hidden font-sans text-[10.5px] font-bold uppercase tracking-wider text-[#FFA8A8]">
                      {step.number} <span className="mx-1 text-white/40">|</span>{' '}
                      {step.stage}
                    </div>

                    {/* Tablet & Desktop Tag: 01 • ASPIRATION */}
                    <div className="hidden md:flex items-center gap-1.5 font-sans text-[10px] font-bold uppercase tracking-wider text-[#FF7A85]">
                      <span>{step.number}</span>
                      <span>•</span>
                      <span>{step.stage}</span>
                    </div>

                    <h3 className="mt-0.5 font-display text-[15.5px] sm:text-[16.5px] md:text-[15px] lg:text-[16px] font-bold text-white leading-snug">
                      {step.title}
                    </h3>

                    {/* Subtitle shown on Tablet & Desktop */}
                    <p className="hidden md:block mt-0.5 font-sans text-[11.5px] font-normal text-gray-300 leading-snug">
                      {step.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}