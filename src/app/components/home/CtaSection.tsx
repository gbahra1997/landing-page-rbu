import { Phone } from 'lucide-react';

export default function CtaSection() {
  return (
    <section className="w-full bg-white pb-16 sm:pb-20 pt-2">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl bg-[#E31E24] px-6 py-9 sm:px-12 sm:py-11 shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-7">
          {/* Left Copy */}
          <div className="max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] text-white leading-[1.15] tracking-tight">
              <span className="font-bold">Secure Your</span>{' '}
              <span className="font-normal">
                Academic Seat &amp; Scholarship Today
              </span>
            </h2>
            <p className="mt-2.5 font-sans text-[14px] font-normal text-white/90 leading-relaxed">
              Applications for 2027 Phase-1 are closing soon. Apply early to lock your
              merit scholarship tier.
            </p>
          </div>

          {/* Right Action Buttons */}
          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <a
              href="#apply-form"
              className="inline-flex items-center justify-center rounded-xl bg-white px-6 py-3.5 font-display text-[12px] font-bold uppercase tracking-wide text-[#E31E24] shadow-sm hover:bg-gray-100 transition-colors"
            >
              APPLY ONLINE NOW
            </a>

            <a
              href="tel:18001802040"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0A0E17] px-6 py-3.5 font-display text-sm sm:text-base font-bold tracking-tight text-white shadow-sm hover:bg-gray-900 transition-colors"
            >
              <Phone className="w-4 h-4 text-[#F3E5AB] shrink-0" />
              <span>1800-180-2040</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}