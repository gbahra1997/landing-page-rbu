'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { Play, Volume2, Maximize, X } from 'lucide-react';

interface CampusVideoSectionProps {
  youtubeUrl?: string;
  durationLabel?: string;
}

function extractYouTubeId(url: string): string {
  const clean = url.trim();
  const match = clean.match(
    /(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/|v\/))([a-zA-Z0-9_-]{11})/
  );
  return match ? match[1] : '6lI3ge6N9Nw';
}

export default function CampusVideoSection({
  youtubeUrl = 'https://www.youtube.com/watch?v=6lI3ge6N9Nw',
  durationLabel = '03:23',
}: CampusVideoSectionProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  const embedSrc = useMemo(() => {
    const id = extractYouTubeId(youtubeUrl);
    return `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&rel=0&modestbranding=1&playsinline=1`;
  }, [youtubeUrl]);

  return (
    <section
      id="campus-video"
      className="w-full bg-white py-6 sm:py-10 md:py-0 scroll-mt-20"
    >
      {/* Mobile padded container (< md), full-bleed on Tablet & Desktop (md+) */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:max-w-none md:px-0">
        <div className="relative w-full h-[260px] sm:h-[380px] md:h-[560px] lg:h-[680px] xl:h-[760px] rounded-2xl md:rounded-none overflow-hidden bg-[#111318] shadow-md md:shadow-none">
          {!isPlaying ? (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              aria-label="Play international students campus video"
              className="group relative w-full h-full block text-left cursor-pointer focus:outline-none"
            >
              {/* Thumbnail Image */}
              <Image
                src="/international/video/bg.webp"
                alt="International students celebrating at Rayat Bahra University"
                fill
                sizes="100vw"
                className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.02]"
              />

              {/* Subtle Dark Contrast Overlay */}
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-black/25 md:bg-black/30 transition-colors group-hover:bg-black/20"
              />

              {/* Bottom Vignette for Desktop Player Controls */}
              <div
                aria-hidden="true"
                className="hidden md:block absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/80 via-black/35 to-transparent"
              />

              {/* Centered Red Play Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="relative flex h-14 w-14 sm:h-16 sm:w-16 md:h-[68px] md:w-[68px] items-center justify-center rounded-full bg-[#D61F26] text-white shadow-[0_10px_30px_rgba(214,31,38,0.55)] transition-transform duration-300 group-hover:scale-110">
                  <Play className="w-6 h-6 sm:w-7 sm:h-7 fill-white text-white ml-0.5" />
                </span>
              </div>

              {/* Tablet & Desktop Bottom Player Preview Bar (md+) */}
              <div
                aria-hidden="true"
                className="hidden md:flex flex-col gap-2.5 absolute inset-x-0 bottom-0 px-6 lg:px-10 pb-4 lg:pb-5 text-white"
              >
                <div className="w-full h-1 rounded-full bg-white/35 overflow-hidden">
                  <div className="h-full w-[4%] rounded-full bg-white" />
                </div>

                <div className="flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-3.5">
                    <Play className="w-3.5 h-3.5 fill-white text-white" />
                    <span className="tracking-wide text-white/95">
                      00:00 / {durationLabel}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-white/90">
                    <Volume2 className="w-4 h-4" />
                    <Maximize className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </button>
          ) : (
            <div className="relative w-full h-full overflow-hidden bg-black">
              {/* Close / Back to Thumbnail Button */}
              <button
                type="button"
                onClick={() => setIsPlaying(false)}
                aria-label="Close video player"
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-black/75 hover:bg-[#D61F26] text-white border border-white/15 transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Full-Cover 16:9 YouTube Iframe (no left/right black bars) */}
              <iframe
                src={embedSrc}
                title="Rayat Bahra University International Students Video"
                referrerPolicy="strict-origin-when-cross-origin"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full min-w-[177.78vh] h-full min-h-[56.25vw] border-0"
              />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}