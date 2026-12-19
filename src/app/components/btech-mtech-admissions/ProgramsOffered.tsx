// src/app/components/btech-mtech/ProgramsOffered.tsx
'use client';

import { useEffect, useRef, useState } from 'react';

type DegreeTab = 'btech' | 'mtech';

interface ProgramItem {
  id: string;
  title: string;
  degreeType: string;
  duration: string;
  overview: string;
  eligibility: string;
}

const BTECH_PROGRAMS: ProgramItem[] = [
  {
    id: 'civil',
    title: 'B.Tech Civil Engineering',
    degreeType: 'UNDERGRADUATE DEGREE',
    duration: '4 Years',
    overview:
      'Master structural analysis, sustainable infrastructure, geotechnical engineering, and smart urban construction with hands-on surveying and materials labs.',
    eligibility:
      '10+2 with Physics & Mathematics + one subject (Chemistry/Biology/Tech Vocational) with 45% (40% reserved) OR Diploma in Engineering',
  },
  {
    id: 'cse',
    title: 'B.Tech Computer Science Engineering',
    degreeType: 'UNDERGRADUATE DEGREE',
    duration: '4 Years',
    overview:
      'Build strong foundations in algorithms, operating systems, databases, cloud computing, and software engineering with intensive coding labs and industry projects.',
    eligibility:
      '10+2 with Physics & Mathematics + one subject (Chemistry/Biology/Tech Vocational) with 45% (40% reserved) OR Diploma in Engineering',
  },
  {
    id: 'android',
    title: 'B.Tech CSE (Android Development)',
    degreeType: 'UNDERGRADUATE DEGREE',
    duration: '4 Years',
    overview:
      'Design, build, and deploy native and cross-platform mobile applications with Kotlin, Java, UI/UX principles, and scalable backend APIs.',
    eligibility:
      '10+2 with Physics & Mathematics + one subject (Chemistry/Biology/Tech Vocational) with 45% (40% reserved) OR Diploma in Engineering',
  },
  {
    id: 'aiml',
    title: 'B.Tech CSE (AI & ML)',
    degreeType: 'UNDERGRADUATE DEGREE',
    duration: '4 Years',
    overview:
      'Dive into machine learning, deep learning, natural language processing, computer vision, and applied artificial intelligence systems.',
    eligibility:
      '10+2 with Physics & Mathematics + one subject (Chemistry/Biology/Tech Vocational) with 45% (40% reserved) OR Diploma in Engineering',
  },
  {
    id: 'ds',
    title: 'B.Tech CSE (Data Science)',
    degreeType: 'UNDERGRADUATE DEGREE',
    duration: '4 Years',
    overview:
      'Learn statistical modeling, big data analytics, data visualization, Python engineering, and predictive decision-making for enterprise scale.',
    eligibility:
      '10+2 with Physics & Mathematics + one subject (Chemistry/Biology/Tech Vocational) with 45% (40% reserved) OR Diploma in Engineering',
  },
  {
    id: 'fullstack',
    title: 'B.Tech CSE (Full Stack)',
    degreeType: 'UNDERGRADUATE DEGREE',
    duration: '4 Years',
    overview:
      'Master modern frontend frameworks, backend microservices, REST/GraphQL APIs, DevOps pipelines, and cloud deployment workflows.',
    eligibility:
      '10+2 with Physics & Mathematics + one subject (Chemistry/Biology/Tech Vocational) with 45% (40% reserved) OR Diploma in Engineering',
  },
  {
    id: 'mechanical',
    title: 'B.Tech Mechanical Engineering',
    degreeType: 'UNDERGRADUATE DEGREE',
    duration: '4 Years',
    overview:
      'Explore CAD/CAM design, thermodynamics, robotics, manufacturing automation, and thermal engineering through workshop-driven learning.',
    eligibility:
      '10+2 with Physics & Mathematics + one subject (Chemistry/Biology/Tech Vocational) with 45% (40% reserved) OR Diploma in Engineering',
  },
  {
    id: 'ece',
    title: 'B.Tech Electronics & Communication',
    degreeType: 'UNDERGRADUATE DEGREE',
    duration: '4 Years',
    overview:
      'Gain expertise in VLSI design, embedded systems, digital signal processing, wireless communication, and semiconductor technologies.',
    eligibility:
      '10+2 with Physics & Mathematics + one subject (Chemistry/Biology/Tech Vocational) with 45% (40% reserved) OR Diploma in Engineering',
  },
  {
    id: 'electrical',
    title: 'B.Tech Electrical Engineering',
    degreeType: 'UNDERGRADUATE DEGREE',
    duration: '4 Years',
    overview:
      'Focus on power systems, renewable energy grids, control systems, power electronics, and smart industrial instrumentation.',
    eligibility:
      '10+2 with Physics & Mathematics + one subject (Chemistry/Biology/Tech Vocational) with 45% (40% reserved) OR Diploma in Engineering',
  },
  {
    id: 'mechatronics',
    title: 'B.Tech Mechatronics',
    degreeType: 'UNDERGRADUATE DEGREE',
    duration: '4 Years',
    overview:
      'Combine mechanical systems, electronics, sensors, and intelligent control software to engineer next-generation autonomous machines.',
    eligibility:
      '10+2 with Physics & Mathematics + one subject (Chemistry/Biology/Tech Vocational) with 45% (40% reserved) OR Diploma in Engineering',
  },
  {
    id: 'cyber',
    title: 'B.Tech CSE (Cyber Security)',
    degreeType: 'UNDERGRADUATE DEGREE',
    duration: '4 Years',
    overview:
      'Specialize in ethical hacking, network defense, cryptography, digital forensics, and cloud security architecture.',
    eligibility:
      '10+2 with Physics & Mathematics + one subject (Chemistry/Biology/Tech Vocational) with 45% (40% reserved) OR Diploma in Engineering',
  },
  {
    id: 'biomedical',
    title: 'B.Tech Biomedical Engineering',
    degreeType: 'UNDERGRADUATE DEGREE',
    duration: '4 Years',
    overview:
      'Bridge engineering and healthcare with medical imaging, biomechanics, wearable diagnostics, and clinical instrumentation.',
    eligibility:
      '10+2 with Physics & Mathematics + one subject (Chemistry/Biology/Tech Vocational) with 45% (40% reserved) OR Diploma in Engineering',
  },
  {
    id: 'ev',
    title: 'B.Tech Electric Vehicle Technology',
    degreeType: 'UNDERGRADUATE DEGREE',
    duration: '4 Years',
    overview:
      'Study EV powertrains, battery management systems, charging infrastructure, and sustainable mobility engineering.',
    eligibility:
      '10+2 with Physics & Mathematics + one subject (Chemistry/Biology/Tech Vocational) with 45% (40% reserved) OR Diploma in Engineering',
  },
  {
    id: 'auto',
    title: 'B.Tech Automobile Engineering',
    degreeType: 'UNDERGRADUATE DEGREE',
    duration: '4 Years',
    overview:
      'Learn vehicle dynamics, aerodynamics, engine systems, automotive electronics, and modern manufacturing practices.',
    eligibility:
      '10+2 with Physics & Mathematics + one subject (Chemistry/Biology/Tech Vocational) with 45% (40% reserved) OR Diploma in Engineering',
  },
  {
    id: 'drone',
    title: 'Drone Technology',
    degreeType: 'UNDERGRADUATE DEGREE',
    duration: '4 Years',
    overview:
      'Hands-on specialization in UAV aerodynamics, flight controllers, autonomous navigation, payload integration, and aerial analytics.',
    eligibility:
      '10+2 with Physics & Mathematics + one subject (Chemistry/Biology/Tech Vocational) with 45% (40% reserved) OR Diploma in Engineering',
  },
  {
    id: 'iot',
    title: 'Internet of Things (IoT)',
    degreeType: 'UNDERGRADUATE DEGREE',
    duration: '4 Years',
    overview:
      'Build connected smart devices using microcontrollers, sensor networks, edge computing, and cloud IoT platforms.',
    eligibility:
      '10+2 with Physics & Mathematics + one subject (Chemistry/Biology/Tech Vocational) with 45% (40% reserved) OR Diploma in Engineering',
  },
];

const MTECH_PROGRAMS: ProgramItem[] = [
  {
    id: 'mtech-cse',
    title: 'M.Tech Computer Science Engineering',
    degreeType: 'POSTGRADUATE DEGREE',
    duration: '2 Years',
    overview:
      'Advanced research and specialization in distributed computing, machine intelligence, software architecture, and high-performance systems.',
    eligibility:
      'B.E. / B.Tech in CSE/IT or equivalent with minimum 50% marks (45% for reserved category) or valid GATE score',
  },
  {
    id: 'mtech-aiml',
    title: 'M.Tech CSE (AI & ML)',
    degreeType: 'POSTGRADUATE DEGREE',
    duration: '2 Years',
    overview:
      'Deep research-oriented program covering generative AI, neural architectures, optimization, and enterprise ML deployment.',
    eligibility:
      'B.E. / B.Tech in CSE/IT/ECE or equivalent with minimum 50% marks (45% for reserved category)',
  },
  {
    id: 'mtech-civil',
    title: 'M.Tech Structural Engineering',
    degreeType: 'POSTGRADUATE DEGREE',
    duration: '2 Years',
    overview:
      'Specialize in earthquake-resistant design, finite element analysis, bridge engineering, and sustainable structural materials.',
    eligibility:
      'B.E. / B.Tech in Civil Engineering with minimum 50% marks (45% for reserved category)',
  },
  {
    id: 'mtech-ece',
    title: 'M.Tech Electronics & Communication',
    degreeType: 'POSTGRADUATE DEGREE',
    duration: '2 Years',
    overview:
      'Focus on next-gen wireless networks, VLSI chip design, RF systems, and embedded signal processing research.',
    eligibility:
      'B.E. / B.Tech in ECE/EEE or equivalent with minimum 50% marks (45% for reserved category)',
  },
];

export default function ProgramsOffered() {
  const [activeTab, setActiveTab] = useState<DegreeTab>('btech');
  const [selectedId, setSelectedId] = useState<string>(BTECH_PROGRAMS[0].id);

  const sliderRef = useRef<HTMLDivElement>(null);
  const pausedRef = useRef<boolean>(false);

  const programs = activeTab === 'btech' ? BTECH_PROGRAMS : MTECH_PROGRAMS;
  const selectedIndex = Math.max(
    0,
    programs.findIndex((p) => p.id === selectedId)
  );
  const activeProgram = programs[selectedIndex] || programs[0];

  // Auto-slide for mobile/tablet horizontal scroll (stops on hover/touch, resumes automatically)
  useEffect(() => {
    const el = sliderRef.current;
    if (!el) return;

    const interval = setInterval(() => {
      if (pausedRef.current) return;

      const maxScroll = el.scrollWidth - el.clientWidth;
      if (maxScroll <= 0) return; // Desktop 2-col grid — no scroll needed

      const firstCard = el.firstElementChild as HTMLElement | null;
      const step = firstCard ? firstCard.offsetWidth + 10 : 220;

      if (el.scrollLeft + step >= maxScroll + 4) {
        el.scrollTo({ left: 0, behavior: 'smooth' });
      } else {
        el.scrollTo({ left: el.scrollLeft + step, behavior: 'smooth' });
      }
    }, 2600);

    return () => clearInterval(interval);
  }, [activeTab]);

  const handleTabSwitch = (tab: DegreeTab) => {
    setActiveTab(tab);
    const list = tab === 'btech' ? BTECH_PROGRAMS : MTECH_PROGRAMS;
    setSelectedId(list[0].id);
    if (sliderRef.current) {
      sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  };

  const handleProgramClick = (id: string) => {
    setSelectedId(id);
    // Ensure slider resumes smoothly after click/tap
    pausedRef.current = false;
  };

  const scrollToForm = () => {
    const formEl = document.getElementById('apply-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      className="relative w-full bg-[#FCFBF7] py-12 sm:py-14 lg:py-16 overflow-hidden"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      <div className="w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-14 xl:px-20">
        {/* Header Row */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 pb-6 border-b border-[#EAE7DF]">
          <div className="max-w-md">
            <h2 className="text-[28px] sm:text-[32px] lg:text-[36px] leading-tight tracking-tight text-[#111827]">
              <strong className="font-extrabold">Programs</strong>{' '}
              <span className="font-light text-[#27272A]">Offered</span>
            </h2>
            <p className="mt-2 text-[12.5px] sm:text-[13px] leading-relaxed text-[#64748B]">
              Select a specialization to inspect degree duration, curriculum
              focus, and admission eligibility.
            </p>
          </div>

          {/* Tab Switcher */}
          <div className="grid grid-cols-2 md:inline-flex items-center p-1 rounded-xl bg-[#F0EFEA] border border-[#E6E4DC] shrink-0">
            <button
              type="button"
              onClick={() => handleTabSwitch('btech')}
              className={`px-4 sm:px-5 py-2.5 md:py-2 rounded-lg text-[12px] sm:text-[12.5px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'btech'
                  ? 'bg-[#C81E24] text-white shadow-sm'
                  : 'text-[#52525B] hover:text-[#111827]'
              }`}
            >
              B.Tech Programs
            </button>
            <button
              type="button"
              onClick={() => handleTabSwitch('mtech')}
              className={`px-4 sm:px-5 py-2.5 md:py-2 rounded-lg text-[12px] sm:text-[12.5px] font-bold transition-all cursor-pointer whitespace-nowrap ${
                activeTab === 'mtech'
                  ? 'bg-[#C81E24] text-white shadow-sm'
                  : 'text-[#52525B] hover:text-[#111827]'
              }`}
            >
              M.Tech Programs
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="mt-6 lg:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
          {/* Left: Specializations List */}
          <div className="lg:col-span-7 min-w-0">
            {/* Mobile-only header with counter */}
            <div className="flex md:hidden items-center justify-between mb-3">
              <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B]">
                Specializations
              </span>
              <span className="text-[11.5px] font-bold text-[#C81E24]">
                {selectedIndex + 1} of {programs.length}
              </span>
            </div>

            {/* Mobile: 2-row horizontal auto-slider showing ~1.5 cards per row | Desktop/Tablet: 2-col grid */}
            <div
              ref={sliderRef}
              onMouseEnter={() => {
                pausedRef.current = true;
              }}
              onMouseLeave={() => {
                pausedRef.current = false;
              }}
              onTouchStart={() => {
                pausedRef.current = true;
              }}
              onTouchEnd={() => {
                pausedRef.current = false;
              }}
              onTouchCancel={() => {
                pausedRef.current = false;
              }}
              className="grid grid-flow-col grid-rows-2 auto-cols-[64%] sm:auto-cols-[44%] gap-2.5 overflow-x-auto pb-2 md:pb-0 md:overflow-visible md:grid-flow-row md:grid-rows-none md:grid-cols-2 md:gap-3 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
            >
              {programs.map((program) => {
                const isActive = program.id === activeProgram.id;
                return (
                  <button
                    key={program.id}
                    type="button"
                    onClick={() => handleProgramClick(program.id)}
                    className={`w-full text-left rounded-xl px-4 py-3.5 text-[12.5px] sm:text-[13px] font-bold leading-snug transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-[#C81E24] border-[#C81E24] text-white shadow-sm'
                        : 'bg-white border-[#E7E5DE] text-[#18181B] hover:border-[#C81E24] hover:bg-[#C81E24] hover:text-white'
                    }`}
                  >
                    {program.title}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Dark Program Details Card */}
          <div className="lg:col-span-5">
            <div className="rounded-[24px] bg-[#080E1C] p-6 sm:p-7 text-white shadow-[0_18px_45px_rgba(8,14,28,0.18)]">
              {/* Top Meta Row */}
              <div className="flex items-center justify-between gap-3">
                <span className="text-[10.5px] font-semibold uppercase tracking-[0.08em] text-[#94A3B8]">
                  {activeProgram.degreeType}
                </span>
                <span className="inline-flex items-center rounded-full bg-[#1B2437] border border-[#2C3A54] px-3 py-1 text-[11px] font-bold text-white whitespace-nowrap">
                  {activeProgram.duration}
                </span>
              </div>

              {/* Title */}
              <h3 className="mt-3.5 text-[24px] sm:text-[26px] font-extrabold leading-[1.2] tracking-tight text-white">
                {activeProgram.title}
              </h3>

              {/* Divider */}
              <div className="my-5 h-px w-full bg-white/10" />

              {/* Overview */}
              <div>
                <h4 className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#F87171]">
                  Overview
                </h4>
                <p className="mt-2 text-[12.5px] sm:text-[13px] leading-[1.6] text-[#CBD5E1]">
                  {activeProgram.overview}
                </p>
              </div>

              {/* Eligibility */}
              <div className="mt-5">
                <h4 className="text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#F87171]">
                  Eligibility
                </h4>
                <p className="mt-2 text-[12.5px] sm:text-[13px] leading-[1.6] text-[#CBD5E1]">
                  {activeProgram.eligibility}
                </p>
              </div>

              {/* Divider */}
              <div className="my-6 h-px w-full bg-white/10" />

              {/* CTA */}
              <button
                type="button"
                onClick={scrollToForm}
                className="w-full h-11 rounded-xl bg-[#C81E24] hover:bg-[#AE181D] active:scale-[0.99] transition-all text-[13px] font-bold text-white shadow-md cursor-pointer"
              >
                Apply Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}