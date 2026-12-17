'use client';

import { useState, useMemo } from 'react';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { useApplyModal } from '../modals/ApplyModalProvider';

type RegionFilter = 'All' | 'Africa' | 'Asia' | 'Middle East' | 'North America';

interface CountryItem {
  name: string;
  mobileName?: string;
  subRegion: string;
  region: Exclude<RegionFilter, 'All'>;
  flagFile: string;
}

const COUNTRIES_DATA: CountryItem[] = [
  {
    name: 'Tanzania',
    subRegion: 'East Africa',
    region: 'Africa',
    flagFile: '/international/students/tanzania.webp',
  },
  {
    name: 'Nepal',
    subRegion: 'South Asia',
    region: 'Asia',
    flagFile: '/international/students/nepal.webp',
  },
  {
    name: 'Zambia',
    subRegion: 'Southern Africa',
    region: 'Africa',
    flagFile: '/international/students/zambia.webp',
  },
  {
    name: 'Liberia',
    subRegion: 'West Africa',
    region: 'Africa',
    flagFile: '/international/students/liberia.webp',
  },
  {
    name: 'Sudan',
    subRegion: 'North Africa',
    region: 'Africa',
    flagFile: '/international/students/sudan.webp',
  },
  {
    name: 'Canada',
    subRegion: 'North America',
    region: 'North America',
    flagFile: '/international/students/canada.webp',
  },
  {
    name: 'Lesotho',
    subRegion: 'Southern Africa',
    region: 'Africa',
    flagFile: '/international/students/lesotho.webp',
  },
  {
    name: 'Rwanda',
    subRegion: 'East Africa',
    region: 'Africa',
    flagFile: '/international/students/rwanda.webp',
  },
  {
    name: 'Malawi',
    subRegion: 'Southern Africa',
    region: 'Africa',
    flagFile: '/international/students/malawi.webp',
  },
  {
    name: 'United Arab Emirates',
    mobileName: 'UAE',
    subRegion: 'Middle East',
    region: 'Middle East',
    flagFile: '/international/students/uae.webp',
  },
  {
    name: 'Saudi Arabia',
    subRegion: 'Middle East',
    region: 'Middle East',
    flagFile: '/international/students/saudi-arabia.webp',
  },
  {
    name: 'South Africa',
    subRegion: 'Southern Africa',
    region: 'Africa',
    flagFile: '/international/students/south-africa.webp',
  },
  {
    name: 'Iraq',
    subRegion: 'Middle East',
    region: 'Middle East',
    flagFile: '/international/students/iraq.webp',
  },
  {
    name: 'Myanmar',
    subRegion: 'Southeast Asia',
    region: 'Asia',
    flagFile: '/international/students/myanmar.webp',
  },
  {
    name: 'Zimbabwe',
    subRegion: 'Southern Africa',
    region: 'Africa',
    flagFile: '/international/students/zimbabwe.webp',
  },
  {
    name: 'Swaziland',
    subRegion: 'Southern Africa',
    region: 'Africa',
    flagFile: '/international/students/swaziland.webp',
  },
  {
    name: 'Namibia',
    subRegion: 'Southern Africa',
    region: 'Africa',
    flagFile: '/international/students/namibia.webp',
  },
];

const REGION_TABS: RegionFilter[] = [
  'All',
  'Africa',
  'Asia',
  'Middle East',
  'North America',
];

export default function InternationalStudents() {
  const [activeRegion, setActiveRegion] = useState<RegionFilter>('All');
  const { openModal } = useApplyModal();

  const filteredCountries = useMemo(() => {
    if (activeRegion === 'All') return COUNTRIES_DATA;
    return COUNTRIES_DATA.filter((item) => item.region === activeRegion);
  }, [activeRegion]);

  return (
    <section
      id="international-students"
      className="w-full bg-[#0D121D] text-white py-12 sm:py-16 lg:py-20 scroll-mt-20"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* TOP SECTION: Heading, Stats & Campus Photo */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-stretch">
          {/* Left Column (Desktop): Title + Subcopy + 2 Stat Cards */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h2 className="font-display text-[30px] sm:text-[36px] lg:text-[40px] leading-[1.12] tracking-tight text-white">
                <span className="block font-extrabold">
                  International Students
                </span>
                <span className="block font-light text-white/95 mt-0.5">
                  From 35+ Nations
                </span>
              </h2>

              <p className="mt-3.5 sm:mt-4 font-sans text-[13px] sm:text-[13.5px] leading-relaxed text-[#9CA3AF] max-w-lg">
                Students from across Asia, Africa, and the Middle East study
                side-by-side at Rayat Bahra University—supported by dedicated
                international admissions, residential hostels, and global career
                pathways.
              </p>
            </div>

            {/* Mobile & Tablet Photo (< lg) */}
            <div className="relative w-full h-[230px] sm:h-[310px] rounded-2xl overflow-hidden my-5 lg:hidden border border-white/10">
              <Image
                src="/international/students/bg.webp"
                alt="International students walking together on campus"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-center"
              />
            </div>

            {/* Two Stat Cards Row */}
            <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:mt-8">
              {/* Card 1: Dark Enrolled Card */}
              <div className="rounded-2xl bg-[#1C212E] border border-white/[0.07] p-4 sm:p-5 flex flex-col justify-between min-h-[138px] sm:min-h-[154px]">
                <div className="flex items-center justify-between gap-2">
                  <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-[#262C3B] flex items-center justify-center shrink-0">
                    <Image
                      src="/international/students/icon1.webp"
                      alt="Students enrolled icon"
                      width={30}
                      height={30}
                      className="object-contain"
                    />
                  </div>
                  <span className="hidden sm:inline font-display text-[9.5px] font-bold uppercase tracking-[0.12em] text-[#9CA3AF]">
                    ENROLLED
                  </span>
                </div>

                <div className="mt-5 sm:mt-6">
                  <div className="font-display text-[28px] sm:text-[34px] font-extrabold leading-none text-white">
                    3,000+
                  </div>
                  <div className="mt-1.5 font-sans text-[12px] sm:text-[12.5px] font-medium text-[#D1D5DB]">
                    Students Enrolled
                  </div>
                </div>
              </div>

              {/* Card 2: Crimson Red Countries Card */}
              <div className="rounded-2xl bg-[#D61F26] p-4 sm:p-5 flex flex-col justify-between min-h-[138px] sm:min-h-[154px] shadow-[0_10px_30px_rgba(214,31,38,0.25)]">
                <div className="flex items-center justify-between gap-2">
                  <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-black/20 flex items-center justify-center shrink-0">
                    <Image
                      src="/international/students/icon2.webp"
                      alt="Countries represented icon"
                      width={30}
                      height={30}
                      className="object-contain"
                    />
                  </div>
                  <span className="hidden sm:inline font-display text-[9.5px] font-bold uppercase tracking-[0.12em] text-white/85">
                    WORLDWIDE
                  </span>
                </div>

                <div className="mt-5 sm:mt-6">
                  <div className="font-display text-[28px] sm:text-[34px] font-extrabold leading-none text-white">
                    35+
                  </div>
                  <div className="mt-1.5 font-sans text-[12px] sm:text-[12.5px] font-medium text-white/95">
                    Countries
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column (Desktop): Large Rounded Campus Photo */}
          <div className="hidden lg:block lg:col-span-6">
            <div className="relative w-full h-full min-h-[360px] rounded-2xl overflow-hidden border border-white/10 shadow-xl">
              <Image
                src="/international/students/bg.webp"
                alt="International students walking together on campus"
                fill
                sizes="50vw"
                className="object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* BOTTOM CONTAINER: Nations Represented on Campus */}
        <div className="mt-7 sm:mt-10 rounded-3xl bg-[#131824] border border-white/[0.07] p-4 sm:p-6 lg:p-8">
          {/* Header & Filter Pills */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-5 sm:mb-6">
            <div>
              <h3 className="font-display text-[16px] sm:text-[18px] font-bold text-white">
                Nations Represented on Campus
              </h3>
              <p className="mt-0.5 font-sans text-[11.5px] sm:text-[12px] text-[#9CA3AF]">
                Filter by region to explore our global student cohort
              </p>
            </div>

            {/* Region Filter Tabs */}
            <div
              role="tablist"
              aria-label="Filter nations by region"
              className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0"
            >
              {REGION_TABS.map((region) => {
                const isActive = activeRegion === region;
                return (
                  <button
                    key={region}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveRegion(region)}
                    className={`shrink-0 rounded-full px-3.5 sm:px-4 py-1.5 font-sans text-[11.5px] sm:text-[12px] font-semibold transition-all cursor-pointer ${
                      isActive
                        ? 'bg-[#D61F26] text-white shadow-xs'
                        : 'bg-[#191F2E] border border-white/[0.08] text-[#D1D5DB] hover:bg-[#22293B] hover:text-white'
                    }`}
                  >
                    {region === 'All'
                      ? `All (${COUNTRIES_DATA.length})`
                      : region}
                  </button>
                );
              })}
            </div>
          </div>

          {/* UNIFIED COUNTRY GRID: 2 cols on mobile & sm, 4 cols on md+ */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3.5">
            {filteredCountries.map((country) => (
              <div
                key={country.name}
                className="rounded-xl bg-[#161C29] hover:bg-[#1B2232] border border-white/[0.07] px-3 sm:px-4 py-3 sm:py-3.5 flex items-center gap-2.5 sm:gap-3.5 transition-colors"
              >
                <div className="relative h-5 w-7 sm:w-8 rounded-[3px] overflow-hidden shrink-0 bg-white/5 border border-white/10">
                  <Image
                    src={country.flagFile}
                    alt={`${country.name} flag`}
                    fill
                    sizes="(max-width: 640px) 28px, 32px"
                    className="object-cover"
                  />
                </div>
                <div className="min-w-0">
                  <div className="font-display text-[12.5px] sm:text-[13px] font-bold text-white truncate">
                    <span className="sm:hidden">
                      {country.mobileName ?? country.name}
                    </span>
                    <span className="hidden sm:inline">{country.name}</span>
                  </div>
                  <div className="font-sans text-[10.5px] sm:text-[11px] text-[#9CA3AF] truncate">
                    {country.subRegion}
                  </div>
                </div>
              </div>
            ))}

            {/* +18 More Nations Banner Card (spans remaining space cleanly on All tab) */}
            {activeRegion === 'All' && (
              <button
                type="button"
                onClick={() => openModal()}
                className="col-span-2 md:col-span-3 rounded-xl bg-[#D61F26] hover:bg-[#bd1920] px-4 sm:px-5 py-3 sm:py-3.5 flex items-center justify-between gap-4 text-left transition-colors cursor-pointer group"
              >
                <div>
                  <div className="font-display text-[13px] sm:text-[13.5px] font-bold text-white">
                    +18 More Nations
                  </div>
                  <div className="font-sans text-[10.5px] sm:text-[11px] text-white/90">
                    35+ Countries Total Represented Across Campus
                  </div>
                </div>
                <ArrowRight className="w-4 h-4 text-white shrink-0 transition-transform group-hover:translate-x-1" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}