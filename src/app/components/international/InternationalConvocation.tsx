'use client';

import Image from 'next/image';
import { ArrowRight, Award } from 'lucide-react';
import { useApplyModal } from '../modals/ApplyModalProvider';

export default function InternationalConvocation() {
  const { openModal } = useApplyModal();

  return (
    <section
      id="convocation"
      className="w-full bg-[#FAF6EE] md:bg-white py-12 sm:py-16 lg:py-20 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER BLOCK */}
        <div className="text-center md:text-left mb-7 sm:mb-9 lg:mb-10">
          <h2 className="font-display text-[32px] sm:text-[38px] lg:text-[42px] leading-[1.1] tracking-tight text-[#111827]">
            <span className="block md:inline font-extrabold">
              International
            </span>{' '}
            <span className="block md:inline font-light text-[#1F2937]">
              Convocation
            </span>
          </h2>

          {/* Mobile Subtitle (< md) */}
          <p className="mt-3 md:hidden font-sans text-[13px] leading-relaxed text-[#5C574F] max-w-sm mx-auto">
            Every year, graduates from 35+ nations gather with faculty and
            families to celebrate academic excellence.
          </p>

          {/* Tablet & Desktop Subtitle (md+) */}
          <p className="hidden md:block mt-3 font-sans text-[12.5px] lg:text-[13.5px] leading-relaxed text-gray-500 max-w-xl">
            Every year, graduates from 35+ nations gather with faculty and
            families to celebrate academic excellence and launch global careers
            across engineering, business, and healthcare.
          </p>
        </div>

        {/* MOBILE LAYOUT (< md): 2x2 Photo Grid + Dark Gathering Card */}
        <div className="md:hidden">
          <div className="grid grid-cols-2 gap-2.5">
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-gray-100">
              <Image
                src="/international/convocation/image-5.webp"
                alt="International graduates with faculty at Rayat Bahra University"
                fill
                sizes="50vw"
                className="object-cover object-top"
              />
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-gray-100">
              <Image
                src="/international/convocation/image-1.webp"
                alt="Two graduating international students in academic regalia"
                fill
                sizes="50vw"
                className="object-cover object-top"
              />
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-gray-100">
              <Image
                src="/international/convocation/image-3.webp"
                alt="Graduating student walking along convocation red carpet"
                fill
                sizes="50vw"
                className="object-cover object-top"
              />
            </div>

            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg bg-gray-100">
              <Image
                src="/international/convocation/image-4.webp"
                alt="Graduates posing at the 7th Convocation photo booth"
                fill
                sizes="50vw"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* Bottom Dark Pill Card */}
          <button
            type="button"
            onClick={() => openModal()}
            className="mt-4 w-full rounded-[28px] bg-[#161412] hover:bg-[#221F1C] px-6 py-5 flex items-center justify-between gap-4 text-left shadow-md transition-colors cursor-pointer group"
          >
            <div>
              <div className="font-display text-[10.5px] font-bold uppercase tracking-[0.12em] text-[#F28B82]">
                A GLOBAL GATHERING
              </div>
              <p className="mt-1.5 font-sans text-[13.5px] leading-snug text-white/95 max-w-[230px]">
                Celebrating years of learning, friendship, and personal growth.
              </p>
            </div>

            <ArrowRight className="w-5 h-5 text-[#F28B82] shrink-0 transition-transform group-hover:translate-x-1" />
          </button>
        </div>

        {/* TABLET & DESKTOP LAYOUT (md+): Asymmetric 5-Image Bento Grid */}
        <div className="hidden md:block space-y-4 lg:space-y-5">
          {/* Top Row: Large Left Image (image-1) + Right Stacked Image (image-2) & Milestone Card */}
          <div className="grid grid-cols-12 gap-4 lg:gap-5 items-stretch">
            {/* Left Featured Photo */}
            <div className="col-span-7">
              <div className="relative w-full h-full min-h-[340px] lg:min-h-[410px] rounded-2xl overflow-hidden bg-gray-100 shadow-xs">
                <Image
                  src="/international/convocation/image-1.webp"
                  alt="International graduates in convocation gowns and stoles"
                  fill
                  sizes="(max-width: 1024px) 58vw, 660px"
                  className="object-cover object-[center_15%] transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>
            </div>

            {/* Right Column: Top Photo + Dark Milestone Banner */}
            <div className="col-span-5 flex flex-col gap-4 lg:gap-5">
              <div className="relative w-full flex-1 min-h-[210px] lg:min-h-[260px] rounded-2xl overflow-hidden bg-gray-100 shadow-xs">
                <Image
                  src="/international/convocation/image-2.webp"
                  alt="University leadership and faculty in ceremonial robes"
                  fill
                  sizes="(max-width: 1024px) 42vw, 460px"
                  className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
                />
              </div>

              {/* Dark Milestone Callout Card */}
              <div className="rounded-2xl bg-[#161B26] px-5 py-4 lg:px-6 lg:py-5 flex items-center justify-between gap-4 shadow-sm">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 font-display text-[9.5px] lg:text-[10px] font-bold uppercase tracking-[0.12em] text-[#9CA3AF]">
                    <span>A GLOBAL MILESTONE</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-[#E31E24] shrink-0" />
                  </div>
                  <p className="mt-1.5 font-sans text-[11.5px] lg:text-[12.5px] leading-relaxed text-white/95">
                    International students celebrate years of learning,
                    friendship, and personal growth as they step forward into
                    the world.
                  </p>
                </div>

                {/* <button
                  type="button"
                  onClick={() => openModal()}
                  aria-label="Apply for International Admissions"
                  className="h-9 w-9 lg:h-10 lg:w-10 rounded-full bg-[#D61F26] hover:bg-[#b8191f] text-white flex items-center justify-center shrink-0 shadow-xs transition-colors cursor-pointer"
                >
                  <Award className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
                </button> */}

                <div
                  aria-hidden="true"
                  className="h-9 w-9 lg:h-10 lg:w-10 rounded-full bg-[#D61F26] text-white flex items-center justify-center shrink-0 shadow-xs"
                >
                  <Award className="w-4 h-4 lg:w-4.5 lg:h-4.5" />
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: 3 Equal Cards (image-3, image-4, image-5) */}
          <div className="grid grid-cols-3 gap-4 lg:gap-5">
            <div className="relative h-[200px] lg:h-[245px] rounded-2xl overflow-hidden bg-gray-100 shadow-xs">
              <Image
                src="/international/convocation/image-3.webp"
                alt="Graduating student celebrating on campus red carpet"
                fill
                sizes="(max-width: 1024px) 33vw, 370px"
                className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>

            <div className="relative h-[200px] lg:h-[245px] rounded-2xl overflow-hidden bg-gray-100 shadow-xs">
              <Image
                src="/international/convocation/image-4.webp"
                alt="International students at the 7th Convocation frame"
                fill
                sizes="(max-width: 1024px) 33vw, 370px"
                className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>

            <div className="relative h-[200px] lg:h-[245px] rounded-2xl overflow-hidden bg-gray-100 shadow-xs">
              <Image
                src="/international/convocation/image-5.webp"
                alt="International graduating cohort posing together outdoors"
                fill
                sizes="(max-width: 1024px) 33vw, 370px"
                className="object-cover object-top transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}