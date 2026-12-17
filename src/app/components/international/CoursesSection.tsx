'use client';

import { useState, useMemo } from 'react';
import { Search, X, ChevronDown } from 'lucide-react';
import { useApplyModal } from '../modals/ApplyModalProvider';

interface ProgramCategory {
  id: string;
  title: string;
  modalProgram?: string;
  courses: string[];
}

const INTERNATIONAL_COURSES: ProgramCategory[] = [
  {
    id: '01',
    title: 'Engineering  (B.Tech & M.Tech)',
    modalProgram: 'B.Tech. Computer Science & Engineering (CSE)',
    courses: [
      'B.Tech Mechanical Engineering',
      'B.Tech Civil Engineering',
      'B.Tech Mechatronics Engineering',
      'B.Tech Electronics & Communication Engineering',
      'B.Tech Electrical Engineering',
      'B.Tech Internet of Things (IOT)',
      'B.Tech Automobile Engineering',
      'B.Tech Biomedical Engineering',
      'B.Tech Artificial Intelligence & Machine Learning',
      'B.Tech Computer Science Engineering',
      'B.Tech CSE (Cyber Security)',
      'B.Tech CSE (Data Science)',
      'B.Tech CSE (Full Stack)',
      'B.Tech Electric Vehicle Technology',
    ],
  },
  {
    id: '02',
    title: 'Computing(BCA/MCA)',
    modalProgram: 'BCA / B.Sc. IT',
    courses: [
      'BCA (General)',
      'BCA (Artificial Intelligence)',
      'BCA (Cyber Security)',
      'BCA (Data Science)',
      'BCA (Full Stack Development)',
      'MCA (Master of Computer Applications)',
    ],
  },
  {
    id: '03',
    title: 'Diploma',
    modalProgram: 'Diploma & PG Diploma Programs',
    courses: [
      'Diploma in Computer Science & Engineering',
      'Diploma in Mechanical Engineering',
      'Diploma in Civil Engineering',
      'Diploma in Electrical Engineering',
    ],
  },
  {
    id: '04',
    title: 'Pharma Sciences',
    modalProgram: 'B.Pharmacy / Pharm.D',
    courses: [
      'B.Pharmacy (4-Year Degree)',
      'Pharm.D (Doctor of Pharmacy)',
      'M.Pharmacy (Pharmaceutics & Pharmacology)',
    ],
  },
  {
    id: '05',
    title: 'Management(BBA/MBA)',
    modalProgram: 'BBA / B.Com',
    courses: [
      'BBA (General)',
      'BBA - International Business',
      'MBA - International Business (Flagship)',
      'MBA (Dual Specialization)',
    ],
  },
  {
    id: '06',
    title: 'Airline & Airport Management',
    modalProgram: 'Tourism, Airlines & Hotel Management (UG)',
    courses: [
      'B.Sc. (Airlines & Airport Management)',
      'Bachelor in Tourism & Travel Management (BTTM)',
      'Diploma in Airlines Cabin Crew & Hospitality',
    ],
  },
  {
    id: '07',
    title: 'Legal Studies',
    modalProgram: 'Law & Legal Studies (UG)',
    courses: [
      'B.A. LL.B. (5-Year Integrated)',
      'BBA LL.B. (5-Year Integrated)',
      'LL.B. (3-Year Program)',
    ],
  },
  {
    id: '08',
    title: 'Biotechnology & Biosciences',
    modalProgram: 'B.Sc. (Hons.) Sciences',
    courses: [
      'B.Sc. (Hons.) Biotechnology',
      'B.Sc. (Hons.) Microbiology',
      'M.Sc. Biotechnology',
      'M.Sc. Clinical Embryology',
    ],
  },
  {
    id: '09',
    title: 'Allied Health Sciences',
    modalProgram: 'Allied Health Sciences (UG)',
    courses: [
      'Bachelor of Physiotherapy (BPT)',
      'Bachelor in Medical Laboratory Science (BMLS)',
      'Bachelor in Optometry',
      'Bachelor in Radiology & Imaging Technology',
      'B.Sc. in Forensic Science',
    ],
  },
  {
    id: '10',
    title: 'Hotel Management & Tourism',
    modalProgram: 'Tourism, Airlines & Hotel Management (UG)',
    courses: [
      'Bachelor in Hotel Management & Catering Technology (BHMCT)',
      'Bachelor in Hotel Management (BHM)',
      'Diploma in Culinary Arts / Food Production',
    ],
  },
  {
    id: '11',
    title: 'Agricultural Sciences',
    modalProgram: 'Agricultural Sciences (UG)',
    courses: [
      'B.Sc. (Hons.) Agriculture',
      'B.Sc. Food Science & Technology',
      'M.Sc. Agriculture (Agronomy / Horticulture)',
    ],
  },
  {
    id: '12',
    title: 'Social Sciences & Journalism',
    modalProgram: 'Social Sciences, Education & Journalism (UG)',
    courses: [
      'B.A. (Hons.) Psychology',
      'B.A. (Hons.) Political Science',
      'Bachelor of Journalism & Mass Communication (BJMC)',
    ],
  },
];

export default function CoursesSection() {
  const [selectedId, setSelectedId] = useState<string>(
    INTERNATIONAL_COURSES[0].id
  );
  const [searchQuery, setSearchQuery] = useState('');
  const { openModal } = useApplyModal();

  // Filter categories & courses when user searches
  const filteredCategories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return INTERNATIONAL_COURSES;

    return INTERNATIONAL_COURSES.map((category) => {
      const categoryMatches = category.title.toLowerCase().includes(q);
      const matchingCourses = category.courses.filter((course) =>
        course.toLowerCase().includes(q)
      );

      if (categoryMatches) {
        return category;
      }
      if (matchingCourses.length > 0) {
        return { ...category, courses: matchingCourses };
      }
      return null;
    }).filter((item): item is ProgramCategory => item !== null);
  }, [searchQuery]);

  // Keep active category valid during search filtering
  const activeCategory = useMemo(() => {
    if (filteredCategories.length === 0) return null;
    return (
      filteredCategories.find((cat) => cat.id === selectedId) ??
      filteredCategories[0]
    );
  }, [filteredCategories, selectedId]);

  const handleCourseClick = (category: ProgramCategory, courseName: string) => {
    openModal({
      program: category.modalProgram,
      specialization: courseName,
    });
  };

  return (
    <section
      id="courses"
      className="w-full bg-[#FBF9F4] pb-12 sm:pb-16 lg:pb-20 scroll-mt-20"
    >
      {/* Top Crimson Red Banner */}
      <div className="w-full bg-[#C81E24] pt-9 sm:pt-12 lg:pt-14 pb-20 sm:pb-24 lg:pb-28 px-4 text-center">
        <h2 className="font-display text-[24px] sm:text-3xl lg:text-[34px] tracking-wide text-white uppercase">
          <span className="font-extrabold">COURSES</span>{' '}
          <span className="font-light">OFFERED</span>
        </h2>
      </div>

      {/* Main Overlapping Card Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-13 sm:-mt-16 lg:-mt-20">
        <div className="rounded-3xl bg-white border border-[#ECE8DF] shadow-[0_12px_40px_rgba(15,23,42,0.05)] p-4 sm:p-6 md:p-8 lg:p-10">
          {/* Top Search Row */}
          <div className="flex justify-end mb-5 md:mb-7">
            <div className="relative w-full md:w-[420px] lg:w-[440px]">
              <Search className="w-4 h-4 text-gray-500 md:text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search degree or school (e.g., B.Tech, AI, Law)..."
                aria-label="Search degree or school"
                className="w-full h-10.5 rounded-full md:rounded-xl bg-[#FAF8F4] border border-[#E6E1D6] pl-10 pr-9 font-sans text-[12.5px] text-gray-800 placeholder:text-gray-400 focus:bg-white focus:border-[#C81E24] focus:outline-none transition-colors"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-700 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>
          </div>

          {filteredCategories.length === 0 ? (
            <div className="py-12 text-center">
              <p className="font-sans text-sm text-gray-500">
                No programs matched{' '}
                <span className="font-semibold text-gray-800">
                  &ldquo;{searchQuery}&rdquo;
                </span>
                .
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-3 inline-flex items-center rounded-lg border border-gray-200 px-4 py-1.5 font-sans text-xs font-semibold text-gray-700 hover:bg-gray-50 cursor-pointer"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <>
              {/* MOBILE VIEW (< md): Academic School Dropdown + Nested Course Box */}
              <div className="md:hidden">
                <label
                  htmlFor="mobile-academic-school"
                  className="block font-display text-[10.5px] font-bold uppercase tracking-[0.08em] text-[#6B665E] mb-2"
                >
                  ACADEMIC SCHOOL
                </label>

                <div className="relative mb-4">
                  <select
                    id="mobile-academic-school"
                    value={activeCategory?.id ?? ''}
                    onChange={(e) => setSelectedId(e.target.value)}
                    className="w-full h-11 appearance-none rounded-xl bg-[#FAF8F4] border border-[#E6E1D6] pl-3.5 pr-10 font-sans text-[13px] font-semibold text-[#111827] focus:bg-white focus:border-[#C81E24] focus:outline-none transition-colors cursor-pointer"
                  >
                    {filteredCategories.map((category) => (
                      <option key={category.id} value={category.id}>
                        {category.title}
                      </option>
                    ))}
                  </select>
                  <ChevronDown className="w-4 h-4 text-gray-500 absolute right-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                </div>

                {activeCategory && (
                  <div className="rounded-2xl bg-[#FAF8F4] border border-[#ECE8DF] p-4">
                    <h3 className="font-display text-[16px] font-bold text-[#111827] pb-3 mb-3 border-b border-[#E6E1D6]">
                      {activeCategory.title}
                    </h3>

                    <div className="flex flex-col space-y-3">
                      {activeCategory.courses.map((course) => (
                        <button
                          key={course}
                          type="button"
                          onClick={() =>
                            handleCourseClick(activeCategory, course)
                          }
                          className="group flex items-start gap-2.5 text-left active:text-[#C81E24] transition-colors cursor-pointer"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[4px] text-[9px] leading-none text-[#C81E24] shrink-0"
                          >
                            &#9656;
                          </span>
                          <span className="font-sans text-[13px] leading-snug font-medium text-[#27272A] group-hover:text-[#C81E24] transition-colors">
                            {course}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* TABLET & DESKTOP VIEW (md+): Sidebar List + 2-Column Course Grid */}
              <div className="hidden md:grid md:grid-cols-12 gap-6 lg:gap-8 items-start">
                {/* Left Sidebar: Academic Programs */}
                <div className="md:col-span-5 lg:col-span-4 rounded-xl border border-[#ECE8DF] bg-[#FCFAF6] overflow-hidden">
                  <div className="px-4 py-2.5 border-b border-[#ECE8DF] bg-[#F8F5EE]">
                    <span className="font-display text-[10px] font-bold uppercase tracking-[0.12em] text-gray-500">
                      ACADEMIC PROGRAMS
                    </span>
                  </div>

                  <div
                    role="tablist"
                    aria-label="Academic Programs"
                    className="max-h-[340px] lg:max-h-[360px] overflow-y-auto divide-y divide-[#ECE8DF] [scrollbar-width:thin] [scrollbar-color:#D8D1C5_transparent] [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-[#D8D1C5] hover:[&::-webkit-scrollbar-thumb]:bg-[#C81E24]/70"
                  >
                    {filteredCategories.map((category) => {
                      const isActive = activeCategory?.id === category.id;
                      return (
                        <button
                          key={category.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setSelectedId(category.id)}
                          className={`w-full px-3.5 py-3 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-[#FDF1F1] border-l-[3px] border-l-[#C81E24] text-[#111827]'
                              : 'bg-transparent border-l-[3px] border-l-transparent text-gray-600 hover:bg-[#F5F2EB] hover:text-gray-900'
                          }`}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <span
                              className={`font-mono text-[11px] font-bold shrink-0 ${
                                isActive ? 'text-[#C81E24]' : 'text-gray-400'
                              }`}
                            >
                              {category.id}
                            </span>
                            <span
                              className={`font-sans text-[12.5px] truncate ${
                                isActive
                                  ? 'font-semibold text-[#111827]'
                                  : 'font-medium text-gray-700'
                              }`}
                            >
                              {category.title}
                            </span>
                          </div>

                          <span
                            className={`font-mono text-[11px] font-bold shrink-0 ${
                              isActive ? 'text-[#C81E24]' : 'text-gray-400'
                            }`}
                          >
                            {category.courses.length}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right Panel: Selected Category Courses */}
                {activeCategory && (
                  <div
                    role="tabpanel"
                    className="md:col-span-7 lg:col-span-8 pt-1"
                  >
                    <div className="pb-3.5 mb-3 border-b border-[#ECE8DF] flex items-center justify-between gap-2">
                      <h3 className="font-display text-[15px] lg:text-[17px] font-bold text-[#111827]">
                        {activeCategory.title}
                      </h3>
                      <span className="font-sans text-[11px] font-medium text-gray-400 shrink-0">
                        {activeCategory.courses.length}{' '}
                        {activeCategory.courses.length === 1
                          ? 'Program'
                          : 'Programs'}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8">
                      {activeCategory.courses.map((course) => (
                        <button
                          key={course}
                          type="button"
                          onClick={() =>
                            handleCourseClick(activeCategory, course)
                          }
                          className="group py-3 border-b border-[#F1EDE4] flex items-start gap-2.5 text-left hover:text-[#C81E24] transition-colors cursor-pointer"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-[5px] text-[9px] leading-none text-[#C81E24] shrink-0 transition-transform group-hover:translate-x-0.5"
                          >
                            &#9656;
                          </span>
                          <span className="font-sans text-[12.5px] leading-snug font-medium text-gray-700 group-hover:text-[#C81E24] transition-colors">
                            {course}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </>
          )}
        </div>

        {/* Bottom Guidance Callout Box */}
        <div className="mt-4 sm:mt-5 rounded-3xl md:rounded-2xl bg-white border border-[#ECE8DF] p-5 sm:px-7 md:px-8 md:py-5 shadow-[0_6px_24px_rgba(15,23,42,0.03)] flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
          <div>
            <h4 className="font-display text-[17px] md:text-[15.5px] font-bold leading-snug text-[#111827]">
              Need personalized guidance selecting your{' '}
              <span className="md:hidden">major?</span>
              <span className="hidden md:inline">academic major?</span>
            </h4>
            <p className="mt-1 md:mt-0.5 font-sans text-[12.5px] md:text-[12px] leading-relaxed text-gray-500">
              Our professional counselors are ready to evaluate your career
              goals.
            </p>
          </div>

          <button
            type="button"
            data-open-apply-modal
            className="w-full md:w-auto shrink-0 rounded-xl md:rounded-lg bg-[#C81E24] hover:bg-[#a8171c] active:scale-[0.99] px-6 py-3 md:py-2.5 font-display text-[13px] md:text-[12px] font-bold text-white shadow-xs transition-all cursor-pointer"
          >
            Apply Now
          </button>
        </div>
      </div>
    </section>
  );
}