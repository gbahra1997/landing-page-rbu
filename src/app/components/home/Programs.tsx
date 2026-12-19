'use client';

import { useState, useMemo } from 'react';
import { ChevronRight, ChevronDown, Search, X } from 'lucide-react';
import { PROGRAM_CATEGORIES, ProgramCategory } from '@/app/data/programs';

// interface ProgramCategory {
//   id: string;
//   name: string;
//   degreeCountLabel: string;
//   courses: string[];
// }

// const PROGRAM_CATEGORIES: ProgramCategory[] = [
//   {
//     id: 'engineering',
//     name: 'Engineering (B.Tech & M.Tech)',
//     degreeCountLabel: '14 Degrees',
//     courses: [
//       'B.Tech Mechanical Engineering',
//       'B.Tech Civil Engineering',
//       'B.Tech Mechatronics Engineering',
//       'B.Tech Electronics & Communication Engineering',
//       'B.Tech Electrical Engineering',
//       'B.Tech Internet of Things (IOT)',
//       'B.Tech Automobile Engineering',
//       'B.Tech Biomedical Engineering',
//       'B.Tech Artificial Intelligence & Machine Learning',
//       'B.Tech Data Science',
//       'B.Tech Cyber Security & Ethical Hacking',
//       'M.Tech Mechanical Engineering',
//       'M.Tech Civil Engineering',
//       'M.Tech Electronics & Communication Engineering',
//     ],
//   },
//   {
//     id: 'computing',
//     name: 'Computing (BCA/MCA)',
//     degreeCountLabel: '11 Degrees',
//     courses: [
//       'BCA (Bachelor of Computer Applications)',
//       'BCA (Hons. with Research)',
//       'BCA (Artificial Intelligence)',
//       'BCA (Cyber Security)',
//       'BCA (Data Science)',
//       'BCA (Full Stack Development)',
//       'B.Sc. Information Technology (IT)',
//       'BCA + MCA / BCA + MBA (Integrated)',
//       'MCA (Master of Computer Applications)',
//       'MCA (Artificial Intelligence & Machine Learning)',
//       'M.Sc. Information Technology (M.Sc. IT)',
//     ],
//   },
//   {
//     id: 'diploma',
//     name: 'Diploma',
//     degreeCountLabel: '16 Diplomas',
//     courses: [
//       'Diploma in Computer Science & Engineering',
//       'Diploma in Mechanical Engineering',
//       'Diploma in Civil Engineering',
//       'Diploma in Electrical Engineering',
//       'Diploma in Electronics & Communication Engineering',
//       'D.Pharmacy (Diploma in Pharmacy)',
//       'Diploma in Medical Lab Technology (DMLT)',
//       'Diploma in Operation Theatre Technology',
//       'Diploma (Culinary Arts)',
//       'Diploma (Airlines Cabin Crew & Hospitality)',
//       'Diploma in Food Production',
//       'Diploma in Bar Tending',
//       'PG Diploma (Travel and Tourism Management)',
//       'PG Diploma in Healthcare Hygiene & Housekeeping Aide',
//       'Post Graduate Diploma in Computer Applications (PGDCA)',
//       'Certificate in French Language',
//     ],
//   },
//   {
//     id: 'pharma',
//     name: 'Pharma Sciences',
//     degreeCountLabel: '7 Degrees',
//     courses: [
//       'B.Pharmacy (4-Year Degree)',
//       'B.Pharmacy (Lateral Entry)',
//       'B.Pharmacy (Practice - 2-Year Course)',
//       'Pharm.D (Doctor of Pharmacy)',
//       'M.Pharmacy (Pharmaceutics)',
//       'M.Pharmacy (Pharmacology)',
//       'M.Pharmacy (Pharmaceutical Chemistry)',
//     ],
//   },
//   {
//     id: 'management',
//     name: 'Management (BBA/MBA)',
//     degreeCountLabel: '15 Degrees',
//     courses: [
//       'BBA (Bachelor of Business Administration)',
//       'BBA - International Business',
//       'BBA with Finance & FinTech',
//       'BBA with Business Analytics',
//       'BBA with Digital Marketing',
//       'BBA with Human Resource Management',
//       'B.Com (Bachelor of Commerce)',
//       'B.Com (Hons.) Accounting & Finance',
//       'MBA - International Business (Flagship)',
//       'MBA (Dual Specialization)',
//       'MBA Finance & Financial Analytics',
//       'MBA Marketing & Digital Marketing',
//       'MBA Human Resource Management',
//       'MBA Logistics & Supply Chain Management',
//       'M.Com (Master of Commerce)',
//     ],
//   },
//   {
//     id: 'airline-hospitality',
//     name: 'Airline & Airport Management',
//     degreeCountLabel: '6 Degrees',
//     courses: [
//       'B.Sc. (Airlines & Airport Management)',
//       'Bachelor in Hotel Management & Catering Technology (BHMCT)',
//       'BHMCT (Lateral Entry)',
//       'Bachelor in Hotel Management (BHM)',
//       'Bachelor in Tourism & Travel Management (BTTM)',
//       'MBA (Tourism and Hospitality Management)',
//     ],
//   },
//   {
//     id: 'allied-health',
//     name: 'Allied Health Sciences',
//     degreeCountLabel: '11 Degrees',
//     courses: [
//       'Bachelor in Medical Laboratory Science (BMLS)',
//       'Bachelor in Optometry',
//       'B.Sc. in Forensic Science',
//       'Bachelor in Dialysis Therapy Technology',
//       'Bachelor in Operation Theatre Technology',
//       'Bachelor in Radiology & Imaging Technology',
//       'Bachelor of Physiotherapy (BPT)',
//       'Master of Medical Laboratory Science (Medical Microbiology)',
//       'M.Sc. Clinical Embryology',
//       'M.Sc. Forensic Science',
//       'Master of Physiotherapy (MPT)',
//     ],
//   },
//   {
//     id: 'sciences',
//     name: 'Sciences (B.Sc & M.Sc)',
//     degreeCountLabel: '9 Degrees',
//     courses: [
//       'B.Sc. (Hons.) Non-Medical',
//       'B.Sc. (Hons.) Physics',
//       'B.Sc. (Hons.) Chemistry',
//       'B.Sc. (Hons.) Mathematics',
//       'B.Sc. (Hons.) Data Science & Computing',
//       'B.Sc. (Hons.) Computer Science',
//       'M.Sc. Physics',
//       'M.Sc. Chemistry',
//       'M.Sc. Mathematics',
//     ],
//   },
//   {
//     id: 'law',
//     name: 'Law & Legal Studies',
//     degreeCountLabel: '4 Degrees',
//     courses: [
//       'B.A. LL.B. (5-Year Integrated)',
//       'B.Com. LL.B. (5-Year Integrated)',
//       'BBA LL.B. (5-Year Integrated)',
//       'LL.B. (3-Year Program)',
//     ],
//   },
//   {
//     id: 'social-sciences',
//     name: 'Social Sciences & Education',
//     degreeCountLabel: '12 Degrees',
//     courses: [
//       'Bachelor of Arts (B.A.) with Specialisations',
//       'B.A. (Hons.) Psychology',
//       'B.A. (Hons.) Political Science',
//       'B.A. (Hons.) Sociology & Public Administration',
//       'B.A. (Digital Media & Liberal Arts)',
//       'B.A. B.Ed. (Secondary Stage – 4-Year ITEP)',
//       'B.Sc. B.Ed. (Secondary Stage – 4-Year ITEP)',
//       'B.Ed. (Bachelor of Education)',
//       'M.A. Psychology',
//       'M.A. Political Science',
//       'M.A. Economics',
//       'M.Ed. (Master of Education)',
//     ],
//   },
//   {
//     id: 'agriculture',
//     name: 'Agricultural Sciences',
//     degreeCountLabel: '6 Degrees',
//     courses: [
//       'B.Sc. (Hons.) Agriculture',
//       'B.Sc. Food Science & Technology',
//       'M.Sc. Agriculture (Agronomy)',
//       'M.Sc. Agriculture (Horticulture - Vegetable Science)',
//       'M.Sc. Agriculture (Plant Pathology)',
//       'MBA (Agri-Business Management)',
//     ],
//   },
//   {
//     id: 'journalism',
//     name: 'Journalism & Mass Communication',
//     degreeCountLabel: '2 Degrees',
//     courses: [
//       'Bachelor of Journalism and Mass Communication (BJMC)',
//       'B.A. Digital Journalism & Media Production',
//     ],
//   },
//   {
//     id: 'phd',
//     name: 'Doctoral Programs (Ph.D.)',
//     degreeCountLabel: '29 Disciplines',
//     courses: [
//       'Ph.D. (Computer Science & Applications)',
//       'Ph.D. (Bio-Medical Engineering)',
//       'Ph.D. (Civil Engineering)',
//       'Ph.D. (Electrical Engineering)',
//       'Ph.D. (Electronics and Communication Engineering)',
//       'Ph.D. (Information Technology)',
//       'Ph.D. (Mechanical Engineering)',
//       'Ph.D. (Management Studies)',
//       'Ph.D. (Commerce & Economics)',
//       'Ph.D. (Pharmaceutical Sciences)',
//       'Ph.D. (Physics)',
//       'Ph.D. (Chemistry)',
//       'Ph.D. (Mathematics)',
//       'Ph.D. (ART & Clinical Embryology)',
//       'Ph.D. (Cancer Biology)',
//       'Ph.D. (Stem Cell & Regenerative Medicine)',
//       'Ph.D. (Forensic Science)',
//       'Ph.D. (Political Science)',
//       'Ph.D. (Public Administration)',
//     ],
//   },
// ];

export default function Programs() {
  const [selectedDesktopCategoryId, setSelectedDesktopCategoryId] =
    useState<string>('engineering');
  const [openMobileCategoryId, setOpenMobileCategoryId] = useState<
    string | null
  >(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    if (!normalizedQuery) return PROGRAM_CATEGORIES;

    return PROGRAM_CATEGORIES.map((category) => {
      const categoryMatches = category.name
        .toLowerCase()
        .includes(normalizedQuery);
      const matchingCourses = category.courses.filter((course) =>
        course.toLowerCase().includes(normalizedQuery)
      );

      if (categoryMatches) {
        return category;
      }
      if (matchingCourses.length > 0) {
        return {
          ...category,
          courses: matchingCourses,
          degreeCountLabel: `${matchingCourses.length} ${
            matchingCourses.length === 1 ? 'Match' : 'Matches'
          }`,
        };
      }
      return null;
    }).filter((item): item is ProgramCategory => item !== null);
  }, [normalizedQuery]);

  const activeDesktopCategory =
    filteredCategories.find((cat) => cat.id === selectedDesktopCategoryId) ??
    filteredCategories[0] ??
    null;

  const handleMobileToggle = (categoryId: string) => {
    setOpenMobileCategoryId((prev) => (prev === categoryId ? null : categoryId));
  };

  return (
    <section
      id="courses"
      className="relative w-full bg-[#F8F6F5] pb-10 md:pb-16"
    >
      {/* Stylish Custom Scrollbar Styles */}
      <style>{`
        .programs-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 255, 255, 0.2) rgba(255, 255, 255, 0.04);
        }
        .programs-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .programs-scrollbar::-webkit-scrollbar-track {
          background: rgba(255, 255, 255, 0.04);
          border-radius: 9999px;
        }
        .programs-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 9999px;
          transition: background 0.2s ease;
        }
        .programs-scrollbar::-webkit-scrollbar-thumb:hover {
          background: #E31E24;
        }
      `}</style>

      {/* Top Crimson Red Header Band */}
      <div className="w-full bg-[#C8102E] pt-7 pb-16 md:pt-11 md:pb-36 text-center">
        <h2 className="font-display text-[22px] sm:text-3xl md:text-[34px] tracking-tight text-white uppercase">
          <span className="font-extrabold">COURSES</span>{' '}
          <span className="font-light">OFFERED</span>
        </h2>
      </div>

      {/* Main Overlapping Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 md:-mt-24">
        {/* ================= MOBILE FAQ VIEW (< 768px) ================= */}
        <div className="md:hidden rounded-3xl bg-[#0D131F] p-4 sm:p-5 shadow-2xl border border-white/10">
          {/* Search Input */}
          <div className="relative w-full">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setOpenMobileCategoryId(null);
              }}
              placeholder="Search degree or school (e.g., B.Tech, AI, Law)..."
              aria-label="Search degree or school"
              className="w-full rounded-xl bg-[#181F2C] border border-white/10 pl-10 pr-8 py-3 font-sans text-[12.5px] text-gray-200 placeholder:text-gray-400 focus:border-[#E31E24] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setOpenMobileCategoryId(null);
                }}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Section Label */}
          <div className="mt-4 mb-2.5 font-sans text-[11px] font-bold uppercase tracking-wider text-gray-300">
            ACADEMIC SCHOOL
          </div>

          {/* FAQ Accordion List (All closed by default) */}
          {filteredCategories.length === 0 ? (
            <div className="rounded-xl bg-[#151C28] border border-white/10 py-8 px-4 text-center">
              <p className="font-display text-sm font-semibold text-white">
                No programs matched &ldquo;{searchQuery}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="mt-3 rounded-lg bg-[#E31E24] px-4 py-2 font-display text-xs font-bold uppercase tracking-wide text-white"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="space-y-2.5">
              {filteredCategories.map((category) => {
                const isOpen = openMobileCategoryId === category.id;
                return (
                  <div key={category.id} className="space-y-2">
                    {/* Accordion Trigger */}
                    <button
                      type="button"
                      onClick={() => handleMobileToggle(category.id)}
                      aria-expanded={isOpen}
                      className="w-full flex items-center justify-between gap-3 rounded-xl bg-[#181F2C] border border-white/10 px-4 py-3.5 text-left font-display text-[13.5px] font-semibold text-white transition-colors hover:bg-[#1E2636] cursor-pointer"
                    >
                      <span>{category.name}</span>
                      <ChevronDown
                        className={`w-4 h-4 shrink-0 text-gray-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-white' : ''
                        }`}
                      />
                    </button>

                    {/* Accordion Body (Opens directly below clicked item) */}
                    {isOpen && (
                      <div className="rounded-2xl bg-[#151C28] border border-white/10 p-4 sm:p-5">
                        <div className="pb-3 border-b border-white/10 flex items-start justify-between gap-2">
                          <h3 className="font-display text-[16px] font-bold text-white leading-snug">
                            {category.name}
                          </h3>
                          <span className="shrink-0 rounded-md bg-[#222B3A] border border-white/10 px-2 py-0.5 font-sans text-[10px] font-semibold text-gray-300">
                            {category.degreeCountLabel}
                          </span>
                        </div>

                        <ul className="programs-scrollbar mt-3.5 space-y-2.5 max-h-[280px] overflow-y-auto pr-2">
                          {category.courses.map((course) => (
                            <li key={course}>
                              <button
                                type="button"
                                data-open-apply-modal
                                data-specialization={course}
                                className="group flex w-full items-start gap-2.5 text-left font-sans text-[12.5px] font-normal text-gray-200 hover:text-white transition-colors cursor-pointer"
                              >
                                <ChevronRight className="w-3.5 h-3.5 text-[#E31E24] shrink-0 mt-0.5" />
                                <span className="leading-snug">{course}</span>
                              </button>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Divider */}
          <hr className="my-5 border-white/10" />

          {/* Guidance Card + Full-Width Apply Button */}
          <div className="rounded-2xl bg-[#151C28] border border-white/10 p-4 sm:p-5">
            <h3 className="font-display text-[16px] font-bold text-white leading-snug">
              Need personalized guidance selecting your major?
            </h3>
            <p className="mt-1.5 font-sans text-[12.5px] font-normal text-gray-400 leading-relaxed">
              Our professional counselors are ready to evaluate your career
              goals.
            </p>
          </div>

          <button
            type="button"
            data-open-apply-modal
            className="mt-3.5 w-full rounded-xl bg-[#D31920] py-3.5 font-display text-[14px] font-bold tracking-wide text-white shadow-md hover:bg-[#b8141a] transition-colors cursor-pointer"
          >
            Apply Now
          </button>
        </div>

        {/* ================= TABLET & DESKTOP VIEW (>= 768px) ================= */}
        <div className="hidden md:block">
          {/* Dark Explorer Card */}
          <div className="rounded-2xl bg-[#171B24] p-6 lg:p-7 shadow-2xl border border-white/10">
            {/* Top Search Bar Row */}
            <div className="mb-5 flex justify-end">
              <div className="relative w-[58%] lg:w-[56%]">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search degree or school (e.g., B.Tech, AI, Pharmacy, Law)..."
                  aria-label="Search degree or school"
                  className="w-full rounded-lg bg-[#11141C] border border-white/10 pl-9 pr-8 py-2.5 font-sans text-[12px] text-gray-200 placeholder:text-gray-400 focus:border-[#E31E24] focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Clear search"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {filteredCategories.length === 0 ? (
              <div className="rounded-xl bg-[#11141C] border border-white/10 py-12 px-4 text-center">
                <p className="font-display text-sm font-semibold text-white">
                  No programs matched &ldquo;{searchQuery}&rdquo;
                </p>
                <p className="mt-1 font-sans text-xs text-gray-400">
                  Try searching with another keyword like B.Tech, MBA, Pharmacy,
                  or Diploma.
                </p>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-4 rounded-md bg-[#E31E24] px-4 py-2 font-display text-xs font-bold uppercase tracking-wide text-white hover:bg-[#c8191e] transition-colors cursor-pointer"
                >
                  Reset Search
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-12 gap-4 lg:gap-5 items-stretch">
                {/* LEFT COLUMN: Program Categories / Schools */}
                <div className="programs-scrollbar col-span-5 space-y-2.5 max-h-[410px] overflow-y-auto pr-2">
                  {filteredCategories.map((category) => {
                    const isActive = activeDesktopCategory?.id === category.id;
                    return (
                      <button
                        key={category.id}
                        type="button"
                        onClick={() => setSelectedDesktopCategoryId(category.id)}
                        className={`w-full flex items-center justify-between gap-3 rounded-lg px-4 py-3.5 text-left font-display text-[13px] lg:text-[13.5px] font-semibold leading-snug transition-colors cursor-pointer ${
                          isActive
                            ? 'bg-[#E31E24] text-white shadow-sm'
                            : 'bg-[#222733] text-gray-200 hover:bg-[#2B3140] hover:text-white'
                        }`}
                      >
                        <span>{category.name}</span>
                        <ChevronRight
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? 'text-white' : 'text-gray-400'
                          }`}
                        />
                      </button>
                    );
                  })}
                </div>

                {/* RIGHT COLUMN: Specializations List */}
                {activeDesktopCategory && (
                  <div className="col-span-7 rounded-xl bg-[#11141C] border border-white/5 p-5 sm:p-6 flex flex-col">
                    <div className="flex items-start justify-between gap-3 pb-3.5 border-b border-white/10">
                      <h3 className="font-display text-[15px] lg:text-[16px] font-bold text-white leading-snug">
                        {activeDesktopCategory.name}
                      </h3>
                      <span className="shrink-0 rounded-md bg-[#222733] border border-white/10 px-2.5 py-1 font-sans text-[10px] font-semibold text-gray-300">
                        {activeDesktopCategory.degreeCountLabel}
                      </span>
                    </div>

                    <ul className="programs-scrollbar mt-4 space-y-2.5 max-h-[330px] overflow-y-auto pr-2">
                      {activeDesktopCategory.courses.map((course) => (
                        <li key={course}>
                          <button
                            type="button"
                            data-open-apply-modal
                            data-specialization={course}
                            className="group flex w-full items-start gap-2.5 text-left font-sans text-[12.5px] font-normal text-gray-200 hover:text-white transition-colors cursor-pointer"
                          >
                            <ChevronRight className="w-3.5 h-3.5 text-[#E31E24] shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5" />
                            <span className="leading-snug">{course}</span>
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Bottom Dark Counselor CTA Strip */}
          <div className="mt-5 rounded-xl bg-[#11141C] px-8 py-5 shadow-lg flex items-center justify-between gap-4">
            <div className="flex-1 text-center">
              <h3 className="font-display text-[17px] font-bold text-white leading-snug">
                Need personalized guidance selecting your academic major?
              </h3>
              <p className="mt-0.5 font-sans text-[12px] font-normal text-gray-400">
                Our professional counselors are ready to evaluate your career
                goals.
              </p>
            </div>
            <button
              type="button"
              data-open-apply-modal
              className="shrink-0 rounded-md bg-[#E31E24] px-6 py-2.5 font-display text-[12px] font-bold tracking-wide text-white shadow-sm hover:bg-[#c8191e] transition-colors cursor-pointer"
            >
              Apply Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}