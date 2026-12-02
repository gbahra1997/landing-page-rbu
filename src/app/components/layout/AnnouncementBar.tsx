'use client';

import { useState } from 'react';
import { Megaphone, ArrowRight, X } from 'lucide-react';

interface AnnouncementItem {
  text: string;
  href: string;
  tag?: string;
}

const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    tag: 'NEW',
    text: 'Admissions Open for Session 2026–27 across 200+ UG, PG, Diploma & Ph.D. Programs — Apply Online Now',
    href: '#apply-form',
  },
  {
    tag: 'SCHOLARSHIP',
    text: 'RBGSET 2027 Entrance & Merit Scholarship Test: Avail up to 100% Tuition Fee Waiver Worth ₹50+ Crores',
    href: '#rbgset',
  },
  {
    tag: 'PLACEMENTS',
    text: 'Highest Package ₹1.25 Cr | 1,175+ Top Multinational Recruiters Visited Rayat Bahra University Campus',
    href: '#recruiters',
  },
  {
    tag: 'HELPLINE',
    text: 'Free Career Counseling & Instant Provisional Seat Allotment — Call Toll-Free: 1800-180-2040',
    href: 'tel:18001802040',
  },
];

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  // Duplicate list for seamless continuous infinite ticker
  const tickerItems = [...ANNOUNCEMENTS, ...ANNOUNCEMENTS];

  return (
    <div
      role="region"
      aria-label="University Announcements"
      className="fixed bottom-0 inset-x-0 z-50 w-full bg-[#0A0E17]/95 backdrop-blur-md text-white border-t border-white/15 shadow-[0_-4px_20px_rgba(0,0,0,0.25)]"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-10 sm:h-11 flex items-center gap-3">
        {/* Left Fixed Badge */}
        <div className="shrink-0 inline-flex items-center gap-1.5 rounded-md bg-[#E31E24] px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-wider text-white shadow-xs">
          <Megaphone className="w-3.5 h-3.5 shrink-0" />
          <span className="hidden xs:inline sm:inline">ANNOUNCEMENTS</span>
        </div>

        {/* Center Scrolling Marquee Ticker */}
        <div className="relative flex-1 overflow-hidden group">
          <div className="animate-marquee group-hover:[animation-play-state:paused] flex items-center gap-8 whitespace-nowrap">
            {tickerItems.map((item, idx) => (
              <a
                key={`${item.text}-${idx}`}
                href={item.href}
                className="inline-flex items-center gap-2 font-sans text-[12px] font-normal text-gray-200 hover:text-white transition-colors"
              >
                {item.tag && (
                  <span className="rounded bg-white/10 px-1.5 py-0.5 font-display text-[10px] font-bold uppercase tracking-wider text-[#F3E5AB]">
                    {item.tag}
                  </span>
                )}
                <span>{item.text}</span>
                <span className="text-[#E31E24] font-bold ml-4">•</span>
              </a>
            ))}
          </div>
        </div>

        {/* Right Quick Action & Close Button */}
        <div className="shrink-0 flex items-center gap-2">
          <a
            href="#apply-form"
            className="hidden md:inline-flex items-center gap-1 rounded-md bg-white/10 hover:bg-[#E31E24] px-2.5 py-1 font-display text-[11px] font-bold uppercase tracking-wide text-white transition-colors"
          >
            <span>Apply Now</span>
            <ArrowRight className="w-3 h-3" />
          </a>

          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="Close announcement bar"
            className="p-1 rounded text-gray-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}