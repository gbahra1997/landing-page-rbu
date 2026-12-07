'use client';

import { Play } from 'lucide-react';

interface AchieveBannerProps {
  onWatchTour?: () => void;
  tourUrl?: string;
}

export default function AchieveBanner({
  onWatchTour,
  tourUrl = 'https://www.youtube.com/@RayatBahraUniversityMohali',
}: AchieveBannerProps) {
  return (
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#1A0508] via-[#6B0D1A] to-[#C8102E] py-16 sm:py-20">
      {/* Subtle Giant "RBG" Watermark */}
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 flex items-center justify-center"
      >
        <span className="font-display text-[120px] sm:text-[170px] font-black tracking-widest text-white/[0.06] leading-none">
          RBG
        </span>
      </div>

      {/* Foreground Content */}
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] uppercase tracking-tight text-white leading-tight">
          <span className="block font-bold">ACHIEVE BIGGER WITH</span>
          <span className="block font-light mt-0.5">RBGSET 2027</span>
        </h2>

        <p className="mt-3 font-sans text-[12px] font-semibold uppercase tracking-[0.2em] text-red-100/90">
          UP TO 100% SCHOLARSHIPS AWAIT!
        </p>

        {/* Action Buttons */}
        <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3.5">
          <button
            type="button"
            data-open-apply-modal
            className="w-full sm:w-auto rounded-lg bg-white px-6 py-3 font-display text-[12px] font-bold text-[#991B1B] shadow-md hover:bg-gray-100 transition-colors cursor-pointer"
          >
            Apply For Scholarship
          </button>

          {onWatchTour ? (
            <button
              type="button"
              onClick={onWatchTour}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 backdrop-blur-xs px-6 py-3 font-display text-[12px] font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#991B1B]">
                <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
              </span>
              <span>Watch Campus Tour</span>
            </button>
          ) : (
            <a
              href={tourUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 backdrop-blur-xs px-6 py-3 font-display text-[12px] font-semibold text-white hover:bg-white/20 transition-colors"
            >
              <span className="flex h-4 w-4 items-center justify-center rounded-full bg-white text-[#991B1B]">
                <Play className="w-2.5 h-2.5 fill-current ml-0.5" />
              </span>
              <span>Watch Campus Tour</span>
            </a>
          )}
        </div>
      </div>
    </section>
  );
}