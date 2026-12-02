'use client';

import { useState } from 'react';
import { ChevronRight } from 'lucide-react';

interface SchoolPrograms {
  id: string;
  name: string;
  degreeCountLabel: string;
  courses: string[];
}

type ProgramLevelKey = 'UG' | 'PG' | 'DIPLOMA' | 'PHD';

const PROGRAM_DATA: Record<ProgramLevelKey, SchoolPrograms[]> = {
  UG: [
    {
      id: 'uset',
      name: 'University School of Engineering & Technology (USET)',
      degreeCountLabel: '14 Degrees',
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
      ],
    },
    {
      id: 'usc',
      name: 'University School of Computing (USC)',
      degreeCountLabel: '8 Degrees',
      courses: [
        'B.Tech Computer Science & Engineering',
        'B.Tech CSE (Artificial Intelligence & Data Science)',
        'B.Tech CSE (Cyber Security & Forensics)',
        'BCA (Bachelor of Computer Applications)',
        'BCA (Hons.) Data Science & AI',
        'B.Sc. Information Technology',
      ],
    },
    {
      id: 'usp',
      name: 'University School of Polytechnic (USP)',
      degreeCountLabel: '6 Degrees',
      courses: [
        'B.Voc. Automobile Services',
        'B.Voc. Construction & Building Technology',
        'B.Voc. Renewable Energy Technology',
        'B.Voc. Software Development',
      ],
    },
    {
      id: 'pharmacy',
      name: 'School of Pharmaceutical Sciences',
      degreeCountLabel: '4 Degrees',
      courses: [
        'B.Pharmacy (Bachelor of Pharmacy)',
        'B.Pharmacy (Lateral Entry)',
        'Pharm.D (Doctor of Pharmacy)',
      ],
    },
    {
      id: 'usms',
      name: 'University School of Management Studies (USMS)',
      degreeCountLabel: '12 Degrees',
      courses: [
        'BBA (Bachelor of Business Administration)',
        'BBA with Finance & FinTech',
        'BBA with Digital Marketing',
        'BBA with Business Analytics',
        'BBA with Human Resource Management',
        'B.Com (Hons.) Accounting & Finance',
      ],
    },
    {
      id: 'usathm',
      name: 'University School of Airlines Tourism & Hotel Management (USATHM)',
      degreeCountLabel: '5 Degrees',
      courses: [
        'BHMCT (Bachelor of Hotel Management & Catering Technology)',
        'B.Sc. Airlines, Tourism & Hospitality Management',
        'BBA Tourism & Event Management',
        'B.Sc. Culinary Arts',
      ],
    },
  ],
  PG: [
    {
      id: 'pg-uset',
      name: 'University School of Engineering & Technology (USET)',
      degreeCountLabel: '6 Degrees',
      courses: [
        'M.Tech Computer Science & Engineering',
        'M.Tech Mechanical Engineering',
        'M.Tech Civil Engineering',
        'M.Tech Electronics & Communication Engineering',
      ],
    },
    {
      id: 'pg-usc',
      name: 'University School of Computing (USC)',
      degreeCountLabel: '4 Degrees',
      courses: [
        'MCA (Master of Computer Applications)',
        'MCA (Artificial Intelligence & Machine Learning)',
        'M.Sc. Information Technology',
      ],
    },
    {
      id: 'pg-usms',
      name: 'University School of Management Studies (USMS)',
      degreeCountLabel: '10 Degrees',
      courses: [
        'MBA (Dual Specialization)',
        'MBA Finance & Financial Analytics',
        'MBA Marketing & Digital Marketing',
        'MBA Human Resource Management',
        'MBA Logistics & Supply Chain Management',
        'M.Com (Master of Commerce)',
      ],
    },
    {
      id: 'pg-pharmacy',
      name: 'School of Pharmaceutical Sciences',
      degreeCountLabel: '3 Degrees',
      courses: [
        'M.Pharmacy (Pharmaceutics)',
        'M.Pharmacy (Pharmacology)',
        'M.Pharmacy (Pharmaceutical Chemistry)',
      ],
    },
  ],
  DIPLOMA: [
    {
      id: 'dip-usp',
      name: 'University School of Polytechnic (USP)',
      degreeCountLabel: '6 Diplomas',
      courses: [
        'Diploma in Computer Science & Engineering',
        'Diploma in Mechanical Engineering',
        'Diploma in Civil Engineering',
        'Diploma in Electrical Engineering',
        'Diploma in Electronics & Communication Engineering',
      ],
    },
    {
      id: 'dip-pharmacy',
      name: 'School of Pharmaceutical Sciences',
      degreeCountLabel: '2 Diplomas',
      courses: [
        'D.Pharmacy (Diploma in Pharmacy)',
        'Diploma in Medical Lab Technology (DMLT)',
      ],
    },
  ],
  PHD: [
    {
      id: 'phd-all',
      name: 'Doctoral & Research Programs',
      degreeCountLabel: '10 Disciplines',
      courses: [
        'Ph.D. in Engineering & Technology',
        'Ph.D. in Computer Science & Applications',
        'Ph.D. in Management & Commerce',
        'Ph.D. in Pharmaceutical Sciences',
        'Ph.D. in Applied Sciences',
        'Ph.D. in Law & Legal Studies',
      ],
    },
  ],
};

const LEVELS: ProgramLevelKey[] = ['UG', 'PG', 'DIPLOMA', 'PHD'];

export default function Programs() {
  const [selectedLevel, setSelectedLevel] = useState<ProgramLevelKey>('UG');
  const [selectedSchoolId, setSelectedSchoolId] = useState<string>('uset');

  const schools = PROGRAM_DATA[selectedLevel];
  const activeSchool =
    schools.find((school) => school.id === selectedSchoolId) ?? schools[0];

  const handleLevelChange = (level: ProgramLevelKey) => {
    setSelectedLevel(level);
    setSelectedSchoolId(PROGRAM_DATA[level][0].id);
  };

  return (
    <section id="courses" className="relative w-full bg-[#F8F6F5] pb-14 sm:pb-16">
      {/* Top Crimson Red Header Band */}
      <div className="w-full bg-[#C8102E] pt-10 pb-28 sm:pt-12 sm:pb-36 text-center">
        <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] tracking-tight text-white uppercase">
          <span className="font-bold">COURSES</span>{' '}
          <span className="font-normal">OFFERED</span>
        </h2>
      </div>

      {/* Main Container Overlapping the Red Band */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 sm:-mt-28">
        {/* Dark Explorer Card */}
        <div className="rounded-2xl bg-[#181B22] p-4 sm:p-6 lg:p-7 shadow-2xl border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-start">
            {/* COLUMN 1: Program Level Tabs (UG, PG, DIPLOMA, PHD) */}
            <div className="lg:col-span-2 grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-2">
              {LEVELS.map((level) => {
                const isActive = selectedLevel === level;
                return (
                  <button
                    key={level}
                    type="button"
                    onClick={() => handleLevelChange(level)}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-2.5 text-left font-display text-[12px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#E31E24] text-white shadow-sm'
                        : 'bg-[#1F232D] text-gray-300 hover:bg-[#272C38] hover:text-white'
                    }`}
                  >
                    <span>{level}</span>
                    <ChevronRight
                      className={`w-3.5 h-3.5 shrink-0 ${
                        isActive ? 'text-white' : 'text-gray-500'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* COLUMN 2: University Schools List */}
            <div className="lg:col-span-5 space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {schools.map((school) => {
                const isActive = activeSchool.id === school.id;
                return (
                  <button
                    key={school.id}
                    type="button"
                    onClick={() => setSelectedSchoolId(school.id)}
                    className={`w-full flex items-center justify-between gap-3 rounded-lg px-4 py-3 text-left font-display text-[12px] font-semibold leading-snug transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#E31E24] text-white shadow-sm'
                        : 'bg-[#232732] text-gray-200 hover:bg-[#2B303D] hover:text-white'
                    }`}
                  >
                    <span>{school.name}</span>
                    <ChevronRight
                      className={`w-4 h-4 shrink-0 ${
                        isActive ? 'text-white' : 'text-gray-500'
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* COLUMN 3: Specializations Directory */}
            <div className="lg:col-span-5 rounded-xl bg-[#13161C] border border-white/5 p-5 sm:p-6">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-white/10">
                <div>
                  <span className="block font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    SPECIALIZATIONS DIRECTORY
                  </span>
                  <h3 className="mt-1 font-display text-sm sm:text-base font-bold text-white leading-snug">
                    {activeSchool.name}
                  </h3>
                </div>
                <span className="shrink-0 rounded-md bg-[#232732] border border-white/10 px-2.5 py-1 font-sans text-[10px] font-semibold text-gray-300">
                  {activeSchool.degreeCountLabel}
                </span>
              </div>

              <ul className="mt-4 space-y-2.5 max-h-[290px] overflow-y-auto pr-1">
                {activeSchool.courses.map((course) => (
                  <li key={course}>
                    <a
                      href="#apply-form"
                      className="group flex items-start gap-2.5 font-sans text-[12px] font-normal text-gray-200 hover:text-white transition-colors"
                    >
                      <ChevronRight className="w-3.5 h-3.5 text-[#E31E24] shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5" />
                      <span className="leading-snug">{course}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Dark Counselor CTA Strip */}
        <div className="mt-6 rounded-xl bg-[#11141C] px-5 py-4 sm:px-8 sm:py-5 shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <h3 className="font-display text-sm sm:text-base font-bold text-white">
              Need personalized guidance selecting your academic major?
            </h3>
            <p className="mt-0.5 font-sans text-[12px] font-normal text-gray-400">
              Our professional counselors are ready to evaluate your career goals.
            </p>
          </div>
          <a
            href="#apply-form"
            className="shrink-0 rounded-md bg-[#E31E24] px-6 py-2.5 font-display text-[12px] font-bold uppercase tracking-wide text-white shadow-sm hover:bg-[#c8191e] transition-colors"
          >
            Apply Now
          </a>
        </div>
      </div>
    </section>
  );
}