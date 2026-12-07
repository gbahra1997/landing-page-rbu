import { BadgeCheck } from 'lucide-react';

export default function TopBar() {
  return (
    <div className="w-full bg-[#0A0E17] text-white border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-col sm:flex-row items-center justify-between gap-2">
        {/* Left Side: Inter 10px */}
        <div className="flex flex-wrap items-center justify-center sm:justify-start gap-2.5 sm:gap-3.5 font-sans text-[12px] leading-none">
          <span className="font-medium tracking-wide text-[#F4B8B8] uppercase">
            ADMISSIONS OPEN FOR SESSION 2027-28
          </span>

          <span
            aria-hidden="true"
            className="hidden xs:inline-block sm:inline-block h-3.5 w-[1px] bg-white/30"
          />

          <a
            href="tel:18001802040"
            className="text-gray-200 hover:text-white transition-colors"
          >
            Toll-Free:{' '}
            <span className="font-bold text-white tracking-wide">
              1800-180-2040
            </span>
          </a>
        </div>

        {/* Right Side: Space Grotesk 10px 600 (SemiBold) */}
        <div className="flex items-center gap-4 sm:gap-5 font-display text-[10px] font-semibold leading-none">
          <a
            href="#apply-form"
            className="text-white hover:text-gray-300 transition-colors"
          >
            Admission Helpdesk
          </a>

          <div className="flex items-center gap-1.5 text-[#F3E5AB]">
            <BadgeCheck className="w-4 h-4 text-[#F3E5AB] shrink-0" />
            <span>NAAC A+ Accredited</span>
          </div>
        </div>
      </div>
    </div>
  );
}