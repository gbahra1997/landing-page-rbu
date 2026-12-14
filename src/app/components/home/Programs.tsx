// 'use client';

// import { useState } from 'react';
// import { ChevronRight } from 'lucide-react';

// interface SchoolPrograms {
//   id: string;
//   shortCode: string;
//   name: string;
//   degreeCountLabel: string;
//   courses: string[];
// }

// type ProgramLevelKey = 'UG' | 'PG' | 'DIPLOMA' | 'PHD';

// const PROGRAM_DATA: Record<ProgramLevelKey, SchoolPrograms[]> = {
//   UG: [
//     {
//       id: 'uset',
//       shortCode: 'USET',
//       name: 'University School of Engineering & Technology (USET)',
//       degreeCountLabel: '9 Degrees',
//       courses: [
//         'B.Tech. Civil Engineering',
//         'B.Tech. Civil Engineering with AI & Geo-Informatics',
//         'B.Tech. Mechanical Engineering',
//         'B.Tech. Mechatronics Engineering',
//         'B.Tech. Electrical Engineering',
//         'B.Tech. Electronics & Communication Engineering',
//         'B.Tech. Internet of Things (IoT)',
//         'B.Tech. Automobile Engineering',
//         'B.Tech. Biomedical Engineering',
//       ],
//     },
//     {
//       id: 'usc',
//       shortCode: 'USC',
//       name: 'University School of Computing (USC)',
//       degreeCountLabel: '12 Degrees',
//       courses: [
//         'B.Tech. Computer Science & Engineering',
//         'B.Tech. CSE (Artificial Intelligence & Machine Learning)',
//         'B.Tech. CSE (Artificial Intelligence & Data Science)',
//         'B.Tech. CSE (Cyber Security & Forensics)',
//         'BCA (Bachelor of Computer Applications)',
//         'BCA (Hons. with Research)',
//         'BCA (Artificial Intelligence)',
//         'BCA (Cyber Security)',
//         'BCA (Data Science)',
//         'BCA (Full Stack Development)',
//         'B.Sc. Information Technology (IT)',
//         'BCA + MCA / BCA + MBA (Integrated)',
//       ],
//     },
//     {
//       id: 'usms',
//       shortCode: 'USMS',
//       name: 'University School of Management Studies (USMS)',
//       degreeCountLabel: '8 Degrees',
//       courses: [
//         'BBA (Bachelor of Business Administration)',
//         'BBA - International Business',
//         'BBA with Finance & FinTech',
//         'BBA with Business Analytics',
//         'BBA with Digital Marketing',
//         'BBA with Human Resource Management',
//         'B.Com (Bachelor of Commerce)',
//         'B.Com (Hons.) Accounting & Finance',
//       ],
//     },
//     {
//       id: 'usps',
//       shortCode: 'USPS',
//       name: 'University School of Pharmaceutical Sciences (USPS)',
//       degreeCountLabel: '4 Degrees',
//       courses: [
//         'B.Pharmacy (4-Year Degree)',
//         'B.Pharmacy (Lateral Entry)',
//         'B.Pharmacy (Practice - 2-Year Course)',
//         'Pharm.D (Doctor of Pharmacy)',
//       ],
//     },
//     {
//       id: 'usahs',
//       shortCode: 'USAHS',
//       name: 'University School of Allied Health Sciences (USAHS)',
//       degreeCountLabel: '7 Degrees',
//       courses: [
//         'Bachelor in Medical Laboratory Science (BMLS)',
//         'Bachelor in Optometry',
//         'B.Sc. in Forensic Science',
//         'Bachelor in Dialysis Therapy Technology',
//         'Bachelor in Operation Theatre Technology',
//         'Bachelor in Radiology & Imaging Technology',
//         'Bachelor of Physiotherapy (BPT)',
//       ],
//     },
//     {
//       id: 'uss',
//       shortCode: 'USS',
//       name: 'University School of Sciences (USS)',
//       degreeCountLabel: '6 Degrees',
//       courses: [
//         'B.Sc. (Hons.) Non-Medical',
//         'B.Sc. (Hons.) Physics',
//         'B.Sc. (Hons.) Chemistry',
//         'B.Sc. (Hons.) Mathematics',
//         'B.Sc. (Hons.) Data Science & Computing',
//         'B.Sc. (Hons.) Computer Science',
//       ],
//     },
//     {
//       id: 'usls',
//       shortCode: 'USLS',
//       name: 'University School of Law & Legal Studies',
//       degreeCountLabel: '4 Degrees',
//       courses: [
//         'B.A. LL.B. (5-Year Integrated)',
//         'B.Com. LL.B. (5-Year Integrated)',
//         'BBA LL.B. (5-Year Integrated)',
//         'LL.B. (3-Year Program)',
//       ],
//     },
//     {
//       id: 'ustahm',
//       shortCode: 'USTAHM',
//       name: 'University School of Tourism, Airlines & Hotel Management',
//       degreeCountLabel: '5 Degrees',
//       courses: [
//         'Bachelor in Hotel Management & Catering Technology (BHMCT)',
//         'BHMCT (Lateral Entry)',
//         'Bachelor in Hotel Management (BHM)',
//         'Bachelor in Tourism & Travel Management (BTTM)',
//         'B.Sc. (Airlines & Airport Management)',
//       ],
//     },
//     {
//       id: 'usss',
//       shortCode: 'USSS',
//       name: 'University School of Social Sciences (USSS)',
//       degreeCountLabel: '5 Degrees',
//       courses: [
//         'Bachelor of Arts (B.A.) with Specialisations',
//         'B.A. (Hons.) Psychology',
//         'B.A. (Hons.) Political Science',
//         'B.A. (Hons.) Sociology & Public Administration',
//         'B.A. (Digital Media & Liberal Arts)',
//       ],
//     },
//     {
//       id: 'use',
//       shortCode: 'USE',
//       name: 'University School of Education (USE)',
//       degreeCountLabel: '3 Degrees',
//       courses: [
//         'B.A. B.Ed. (Secondary Stage – 4-Year ITEP)',
//         'B.Sc. B.Ed. (Secondary Stage – 4-Year ITEP)',
//         'B.Ed. (Bachelor of Education)',
//       ],
//     },
//     {
//       id: 'usas',
//       shortCode: 'USAS',
//       name: 'University School of Agricultural Sciences (USAS)',
//       degreeCountLabel: '2 Degrees',
//       courses: [
//         'B.Sc. (Hons.) Agriculture',
//         'B.Sc. Food Science & Technology',
//       ],
//     },
//     {
//       id: 'usjmc',
//       shortCode: 'SJMC',
//       name: 'School of Journalism & Mass Communication',
//       degreeCountLabel: '2 Degrees',
//       courses: [
//         'Bachelor of Journalism and Mass Communication (BJMC)',
//         'B.A. Digital Journalism & Media Production',
//       ],
//     },
//   ],
//   PG: [
//     {
//       id: 'pg-uset',
//       shortCode: 'USET',
//       name: 'University School of Engineering & Technology (USET)',
//       degreeCountLabel: '4 Degrees',
//       courses: [
//         'M.Tech. Mechanical Engineering',
//         'M.Tech. Civil Engineering',
//         'M.Tech. Electrical Engineering',
//         'M.Tech. Electronics & Communication Engineering',
//       ],
//     },
//     {
//       id: 'pg-usc',
//       shortCode: 'USC',
//       name: 'University School of Computing (USC)',
//       degreeCountLabel: '4 Degrees',
//       courses: [
//         'M.Tech. Computer Science & Engineering',
//         'MCA (Master of Computer Applications)',
//         'MCA (Artificial Intelligence & Machine Learning)',
//         'M.Sc. Information Technology (M.Sc. IT)',
//       ],
//     },
//     {
//       id: 'pg-usms',
//       shortCode: 'USMS',
//       name: 'University School of Management Studies (USMS)',
//       degreeCountLabel: '7 Degrees',
//       courses: [
//         'MBA - International Business (Flagship)',
//         'MBA (Dual Specialization)',
//         'MBA Finance & Financial Analytics',
//         'MBA Marketing & Digital Marketing',
//         'MBA Human Resource Management',
//         'MBA Logistics & Supply Chain Management',
//         'M.Com (Master of Commerce)',
//       ],
//     },
//     {
//       id: 'pg-usps',
//       shortCode: 'USPS',
//       name: 'University School of Pharmaceutical Sciences (USPS)',
//       degreeCountLabel: '3 Degrees',
//       courses: [
//         'M.Pharmacy (Pharmaceutics)',
//         'M.Pharmacy (Pharmacology)',
//         'M.Pharmacy (Pharmaceutical Chemistry)',
//       ],
//     },
//     {
//       id: 'pg-usahs',
//       shortCode: 'USAHS',
//       name: 'University School of Allied Health Sciences (USAHS)',
//       degreeCountLabel: '4 Degrees',
//       courses: [
//         'Master of Medical Laboratory Science (Medical Microbiology)',
//         'M.Sc. Clinical Embryology',
//         'M.Sc. Forensic Science',
//         'Master of Physiotherapy (MPT)',
//       ],
//     },
//     {
//       id: 'pg-uss',
//       shortCode: 'USS',
//       name: 'University School of Sciences (USS)',
//       degreeCountLabel: '3 Degrees',
//       courses: [
//         'M.Sc. Physics',
//         'M.Sc. Chemistry',
//         'M.Sc. Mathematics',
//       ],
//     },
//     {
//       id: 'pg-ustahm',
//       shortCode: 'USTAHM',
//       name: 'University School of Tourism, Airlines & Hotel Management',
//       degreeCountLabel: '1 Degree',
//       courses: [
//         'MBA (Tourism and Hospitality Management)',
//       ],
//     },
//     {
//       id: 'pg-usas',
//       shortCode: 'USAS',
//       name: 'University School of Agricultural Sciences (USAS)',
//       degreeCountLabel: '4 Degrees',
//       courses: [
//         'M.Sc. Agriculture (Agronomy)',
//         'M.Sc. Agriculture (Horticulture - Vegetable Science)',
//         'M.Sc. Agriculture (Plant Pathology)',
//         'MBA (Agri-Business Management)',
//       ],
//     },
//     {
//       id: 'pg-usss',
//       shortCode: 'USSS',
//       name: 'University School of Social Sciences & Education',
//       degreeCountLabel: '4 Degrees',
//       courses: [
//         'M.A. Psychology',
//         'M.A. Political Science',
//         'M.A. Economics',
//         'M.Ed. (Master of Education)',
//       ],
//     },
//   ],
//   DIPLOMA: [
//     {
//       id: 'dip-usp',
//       shortCode: 'USP',
//       name: 'University School of Polytechnic (USP)',
//       degreeCountLabel: '5 Diplomas',
//       courses: [
//         'Diploma in Computer Science & Engineering',
//         'Diploma in Mechanical Engineering',
//         'Diploma in Civil Engineering',
//         'Diploma in Electrical Engineering',
//         'Diploma in Electronics & Communication Engineering',
//       ],
//     },
//     {
//       id: 'dip-ustahm',
//       shortCode: 'USTAHM',
//       name: 'University School of Tourism, Airlines & Hotel Management',
//       degreeCountLabel: '6 Diplomas',
//       courses: [
//         'Diploma (Culinary Arts)',
//         'Diploma (Airlines Cabin Crew & Hospitality)',
//         'Diploma in Food Production',
//         'Diploma in Bar Tending',
//         'PG Diploma (Travel and Tourism Management)',
//         'Certificate in French Language',
//       ],
//     },
//     {
//       id: 'dip-usahs',
//       shortCode: 'USAHS',
//       name: 'University School of Allied Health Sciences (USAHS)',
//       degreeCountLabel: '3 Diplomas',
//       courses: [
//         'Diploma in Medical Lab Technology (DMLT)',
//         'Diploma in Operation Theatre Technology',
//         'PG Diploma in Healthcare Hygiene & Housekeeping Aide',
//       ],
//     },
//     {
//       id: 'dip-usps',
//       shortCode: 'USPS',
//       name: 'University School of Pharmaceutical Sciences (USPS)',
//       degreeCountLabel: '1 Diploma',
//       courses: [
//         'D.Pharmacy (Diploma in Pharmacy)',
//       ],
//     },
//     {
//       id: 'dip-usc',
//       shortCode: 'USC',
//       name: 'University School of Computing (USC)',
//       degreeCountLabel: '1 Diploma',
//       courses: [
//         'Post Graduate Diploma in Computer Applications (PGDCA)',
//       ],
//     },
//   ],
//   PHD: [
//     {
//       id: 'phd-uset',
//       shortCode: 'USET',
//       name: 'School of Engineering & Technology',
//       degreeCountLabel: '6 Disciplines',
//       courses: [
//         'Ph.D. (Bio-Medical Engineering)',
//         'Ph.D. (Civil Engineering)',
//         'Ph.D. (Electrical Engineering)',
//         'Ph.D. (Electronics and Communication Engineering)',
//         'Ph.D. (Information Technology)',
//         'Ph.D. (Mechanical Engineering)',
//       ],
//     },
//     {
//       id: 'phd-usc',
//       shortCode: 'USC & USMS',
//       name: 'School of Computing & Management',
//       degreeCountLabel: '3 Disciplines',
//       courses: [
//         'Ph.D. (Computer Science & Applications)',
//         'Ph.D. (Management Studies)',
//         'Ph.D. (Commerce & Economics)',
//       ],
//     },
//     {
//       id: 'phd-uss',
//       shortCode: 'USS & USPS',
//       name: 'School of Sciences & Pharmaceutical Sciences',
//       degreeCountLabel: '4 Disciplines',
//       courses: [
//         'Ph.D. (Physics)',
//         'Ph.D. (Chemistry)',
//         'Ph.D. (Mathematics)',
//         'Ph.D. (Pharmaceutical Sciences)',
//       ],
//     },
//     {
//       id: 'phd-usahs',
//       shortCode: 'USAHS',
//       name: 'School of Allied & Health Sciences',
//       degreeCountLabel: '8 Disciplines',
//       courses: [
//         'Ph.D. (ART & Clinical Embryology)',
//         'Ph.D. (Clinical Embryology)',
//         'Ph.D. (Cancer Biology)',
//         'Ph.D. (Stem Cell & Regenerative Medicine)',
//         'Ph.D. (Forensic Science)',
//         'Ph.D. (Pathology)',
//         'Ph.D. (Anthropology)',
//         'Ph.D. (Nutrigenetics)',
//       ],
//     },
//     {
//       id: 'phd-usss',
//       shortCode: 'USSS & USE',
//       name: 'School of Social Sciences, Education & Arts',
//       degreeCountLabel: '8 Disciplines',
//       courses: [
//         'Ph.D. (Political Science)',
//         'Ph.D. (Public Administration)',
//         'Ph.D. (Library Science)',
//         'Ph.D. (Economics)',
//         'Ph.D. (Physical Education)',
//         'Ph.D. (Police Administration)',
//         'Ph.D. (Fine Arts)',
//         'Ph.D. (Music)',
//       ],
//     },
//   ],
// };

// const LEVELS: ProgramLevelKey[] = ['UG', 'PG', 'DIPLOMA', 'PHD'];

// export default function Programs() {
//   const [selectedLevel, setSelectedLevel] = useState<ProgramLevelKey>('UG');
//   const [selectedSchoolId, setSelectedSchoolId] = useState<string>('uset');

//   const schools = PROGRAM_DATA[selectedLevel];
//   const activeSchool =
//     schools.find((school) => school.id === selectedSchoolId) ?? schools[0];

//   const handleLevelChange = (level: ProgramLevelKey) => {
//     setSelectedLevel(level);
//     setSelectedSchoolId(PROGRAM_DATA[level][0].id);
//   };

//   return (
//     <section
//       id="courses"
//       className="relative w-full bg-[#0A0F1A] lg:bg-[#F8F6F5] pb-8 lg:pb-16"
//     >
//       {/* Top Crimson Red Header Band */}
//       <div className="w-full bg-[#C81E1E] lg:bg-[#C8102E] py-5 lg:pt-12 lg:pb-36 text-center">
//         <h2 className="font-display text-[22px] sm:text-3xl md:text-[34px] tracking-tight text-white uppercase">
//           <span className="font-extrabold lg:font-bold">COURSES</span>{' '}
//           <span className="font-extrabold lg:font-normal">OFFERED</span>
//         </h2>
//       </div>

//       {/* Main Container: Flush Dark Navy on Mobile / Overlapping Card on Desktop */}
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-5 lg:pt-0 lg:-mt-28">
//         {/* Explorer Wrapper */}
//         <div className="lg:rounded-2xl lg:bg-[#181B22] lg:p-7 lg:shadow-2xl lg:border lg:border-white/10">
//           <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
//             {/* COLUMN 1: Program Level Tabs (UG, PG, DIPLOMA, PHD) */}
//             <div className="lg:col-span-2 grid grid-cols-4 lg:grid-cols-1 gap-2">
//               {LEVELS.map((level) => {
//                 const isActive = selectedLevel === level;
//                 return (
//                   <button
//                     key={level}
//                     type="button"
//                     onClick={() => handleLevelChange(level)}
//                     className={`flex items-center justify-center lg:justify-between rounded-lg px-2 py-2.5 lg:px-3.5 lg:py-2.5 text-center lg:text-left font-display text-[11px] sm:text-[12px] font-bold uppercase tracking-wider transition-colors cursor-pointer ${
//                       isActive
//                         ? 'bg-[#C81E1E] lg:bg-[#E31E24] text-white shadow-sm'
//                         : 'bg-[#1A202C] lg:bg-[#1F232D] text-gray-300 hover:bg-[#272C38] hover:text-white'
//                     }`}
//                   >
//                     <span>{level}</span>
//                     <ChevronRight
//                       className={`hidden lg:block w-3.5 h-3.5 shrink-0 ${
//                         isActive ? 'text-white' : 'text-gray-500'
//                       }`}
//                     />
//                   </button>
//                 );
//               })}
//             </div>

//             {/* COLUMN 2: University Schools List */}
//             <div className="lg:col-span-5 space-y-2.5 max-h-[250px] lg:max-h-[380px] overflow-y-auto pr-0.5 lg:pr-1">
//               {schools.map((school) => {
//                 const isActive = activeSchool.id === school.id;
//                 return (
//                   <button
//                     key={school.id}
//                     type="button"
//                     onClick={() => setSelectedSchoolId(school.id)}
//                     className={`w-full flex items-center justify-between gap-3 rounded-xl lg:rounded-lg px-4 py-3.5 lg:py-3 text-left font-display text-[13px] lg:text-[12px] font-semibold leading-snug transition-colors cursor-pointer ${
//                       isActive
//                         ? 'bg-[#C81E1E] lg:bg-[#E31E24] text-white shadow-sm'
//                         : 'bg-[#1A202C] lg:bg-[#232732] text-gray-200 hover:bg-[#2B303D] hover:text-white'
//                     }`}
//                   >
//                     <span>{school.name}</span>
//                     <ChevronRight
//                       className={`w-4 h-4 shrink-0 ${
//                         isActive ? 'text-white' : 'text-gray-400 lg:text-gray-500'
//                       }`}
//                     />
//                   </button>
//                 );
//               })}
//             </div>

//             {/* COLUMN 3: Specializations Directory */}
//             <div className="lg:col-span-5 rounded-2xl lg:rounded-xl bg-[#1A202C] lg:bg-[#13161C] border border-white/10 lg:border-white/5 p-5 sm:p-6">
//               <div className="flex items-start justify-between gap-3 pb-3.5 lg:pb-4 border-b border-white/10">
//                 <div>
//                   <span className="hidden lg:block font-sans text-[10px] font-bold uppercase tracking-widest text-gray-400">
//                     SPECIALIZATIONS DIRECTORY
//                   </span>
//                   <h3 className="lg:mt-1 font-display text-[16px] lg:text-base font-bold text-white leading-snug">
//                     <span className="lg:hidden">
//                       {activeSchool.shortCode} Specializations
//                     </span>
//                     <span className="hidden lg:inline">{activeSchool.name}</span>
//                   </h3>
//                 </div>
//                 <span className="hidden lg:inline-block shrink-0 rounded-md bg-[#232732] border border-white/10 px-2.5 py-1 font-sans text-[10px] font-semibold text-gray-300">
//                   {activeSchool.degreeCountLabel}
//                 </span>
//               </div>

//               <ul className="mt-4 space-y-3 lg:space-y-2.5 max-h-[260px] lg:max-h-[290px] overflow-y-auto pr-1">
//                 {activeSchool.courses.map((course) => (
//                   <li key={course}>
//                     <button
//                       type="button"
//                       data-open-apply-modal
//                       data-specialization={course}
//                       className="group flex w-full items-center lg:items-start gap-2.5 text-left font-sans text-[12.5px] lg:text-[12px] font-normal text-gray-200 hover:text-white transition-colors cursor-pointer"
//                     >
//                       {/* Mobile Red Dot */}
//                       <span className="lg:hidden h-1.5 w-1.5 rounded-full bg-[#C81E1E] shrink-0" />
//                       {/* Desktop Chevron */}
//                       <ChevronRight className="hidden lg:block w-3.5 h-3.5 text-[#E31E24] shrink-0 mt-0.5 transition-transform group-hover:translate-x-0.5" />
//                       <span className="leading-snug">{course}</span>
//                     </button>
//                   </li>
//                 ))}
//               </ul>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Dark Counselor CTA Strip */}
//         <div className="mt-4 lg:mt-6 rounded-2xl lg:rounded-xl bg-[#1A202C] lg:bg-[#11141C] border border-white/10 lg:border-none px-4 py-4 sm:px-8 sm:py-5 shadow-lg flex items-center justify-between gap-3 sm:gap-4 text-left">
//           <div>
//             <h3 className="font-display text-[14px] sm:text-base font-bold text-white leading-snug">
//               <span className="lg:hidden">Need major guidance?</span>
//               <span className="hidden lg:inline">
//                 Need personalized guidance selecting your academic major?
//               </span>
//             </h3>
//             <p className="mt-0.5 font-sans text-[11.5px] sm:text-[12px] font-normal text-[#94A3B8] lg:text-gray-400">
//               <span className="lg:hidden">
//                 Speak with an academic counselor.
//               </span>
//               <span className="hidden lg:inline">
//                 Our professional counselors are ready to evaluate your career
//                 goals.
//               </span>
//             </p>
//           </div>
//           <button
//             type="button"
//             data-open-apply-modal
//             className="shrink-0 rounded-full lg:rounded-md bg-[#C81E1E] lg:bg-[#E31E24] px-5 py-2.5 lg:px-6 lg:py-2.5 font-display text-[11px] lg:text-[12px] font-bold uppercase tracking-wide text-white shadow-sm hover:bg-[#c8191e] transition-colors cursor-pointer"
//           >
//             <span className="lg:hidden">APPLY NOW</span>
//             <span className="hidden lg:inline">Apply Now</span>
//           </button>
//         </div>
//       </div>
//     </section>
//   );
// }





'use client';

import { useState, useMemo } from 'react';
import { ChevronRight, ChevronDown, Search, X } from 'lucide-react';

interface ProgramCategory {
  id: string;
  name: string;
  degreeCountLabel: string;
  courses: string[];
}

const PROGRAM_CATEGORIES: ProgramCategory[] = [
  {
    id: 'engineering',
    name: 'Engineering (B.Tech & M.Tech)',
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
      'B.Tech Data Science',
      'B.Tech Cyber Security & Ethical Hacking',
      'M.Tech Mechanical Engineering',
      'M.Tech Civil Engineering',
      'M.Tech Electronics & Communication Engineering',
    ],
  },
  {
    id: 'computing',
    name: 'Computing (BCA/MCA)',
    degreeCountLabel: '11 Degrees',
    courses: [
      'BCA (Bachelor of Computer Applications)',
      'BCA (Hons. with Research)',
      'BCA (Artificial Intelligence)',
      'BCA (Cyber Security)',
      'BCA (Data Science)',
      'BCA (Full Stack Development)',
      'B.Sc. Information Technology (IT)',
      'BCA + MCA / BCA + MBA (Integrated)',
      'MCA (Master of Computer Applications)',
      'MCA (Artificial Intelligence & Machine Learning)',
      'M.Sc. Information Technology (M.Sc. IT)',
    ],
  },
  {
    id: 'diploma',
    name: 'Diploma',
    degreeCountLabel: '16 Diplomas',
    courses: [
      'Diploma in Computer Science & Engineering',
      'Diploma in Mechanical Engineering',
      'Diploma in Civil Engineering',
      'Diploma in Electrical Engineering',
      'Diploma in Electronics & Communication Engineering',
      'D.Pharmacy (Diploma in Pharmacy)',
      'Diploma in Medical Lab Technology (DMLT)',
      'Diploma in Operation Theatre Technology',
      'Diploma (Culinary Arts)',
      'Diploma (Airlines Cabin Crew & Hospitality)',
      'Diploma in Food Production',
      'Diploma in Bar Tending',
      'PG Diploma (Travel and Tourism Management)',
      'PG Diploma in Healthcare Hygiene & Housekeeping Aide',
      'Post Graduate Diploma in Computer Applications (PGDCA)',
      'Certificate in French Language',
    ],
  },
  {
    id: 'pharma',
    name: 'Pharma Sciences',
    degreeCountLabel: '7 Degrees',
    courses: [
      'B.Pharmacy (4-Year Degree)',
      'B.Pharmacy (Lateral Entry)',
      'B.Pharmacy (Practice - 2-Year Course)',
      'Pharm.D (Doctor of Pharmacy)',
      'M.Pharmacy (Pharmaceutics)',
      'M.Pharmacy (Pharmacology)',
      'M.Pharmacy (Pharmaceutical Chemistry)',
    ],
  },
  {
    id: 'management',
    name: 'Management (BBA/MBA)',
    degreeCountLabel: '15 Degrees',
    courses: [
      'BBA (Bachelor of Business Administration)',
      'BBA - International Business',
      'BBA with Finance & FinTech',
      'BBA with Business Analytics',
      'BBA with Digital Marketing',
      'BBA with Human Resource Management',
      'B.Com (Bachelor of Commerce)',
      'B.Com (Hons.) Accounting & Finance',
      'MBA - International Business (Flagship)',
      'MBA (Dual Specialization)',
      'MBA Finance & Financial Analytics',
      'MBA Marketing & Digital Marketing',
      'MBA Human Resource Management',
      'MBA Logistics & Supply Chain Management',
      'M.Com (Master of Commerce)',
    ],
  },
  {
    id: 'airline-hospitality',
    name: 'Airline & Airport Management',
    degreeCountLabel: '6 Degrees',
    courses: [
      'B.Sc. (Airlines & Airport Management)',
      'Bachelor in Hotel Management & Catering Technology (BHMCT)',
      'BHMCT (Lateral Entry)',
      'Bachelor in Hotel Management (BHM)',
      'Bachelor in Tourism & Travel Management (BTTM)',
      'MBA (Tourism and Hospitality Management)',
    ],
  },
  {
    id: 'allied-health',
    name: 'Allied Health Sciences',
    degreeCountLabel: '11 Degrees',
    courses: [
      'Bachelor in Medical Laboratory Science (BMLS)',
      'Bachelor in Optometry',
      'B.Sc. in Forensic Science',
      'Bachelor in Dialysis Therapy Technology',
      'Bachelor in Operation Theatre Technology',
      'Bachelor in Radiology & Imaging Technology',
      'Bachelor of Physiotherapy (BPT)',
      'Master of Medical Laboratory Science (Medical Microbiology)',
      'M.Sc. Clinical Embryology',
      'M.Sc. Forensic Science',
      'Master of Physiotherapy (MPT)',
    ],
  },
  {
    id: 'sciences',
    name: 'Sciences (B.Sc & M.Sc)',
    degreeCountLabel: '9 Degrees',
    courses: [
      'B.Sc. (Hons.) Non-Medical',
      'B.Sc. (Hons.) Physics',
      'B.Sc. (Hons.) Chemistry',
      'B.Sc. (Hons.) Mathematics',
      'B.Sc. (Hons.) Data Science & Computing',
      'B.Sc. (Hons.) Computer Science',
      'M.Sc. Physics',
      'M.Sc. Chemistry',
      'M.Sc. Mathematics',
    ],
  },
  {
    id: 'law',
    name: 'Law & Legal Studies',
    degreeCountLabel: '4 Degrees',
    courses: [
      'B.A. LL.B. (5-Year Integrated)',
      'B.Com. LL.B. (5-Year Integrated)',
      'BBA LL.B. (5-Year Integrated)',
      'LL.B. (3-Year Program)',
    ],
  },
  {
    id: 'social-sciences',
    name: 'Social Sciences & Education',
    degreeCountLabel: '12 Degrees',
    courses: [
      'Bachelor of Arts (B.A.) with Specialisations',
      'B.A. (Hons.) Psychology',
      'B.A. (Hons.) Political Science',
      'B.A. (Hons.) Sociology & Public Administration',
      'B.A. (Digital Media & Liberal Arts)',
      'B.A. B.Ed. (Secondary Stage – 4-Year ITEP)',
      'B.Sc. B.Ed. (Secondary Stage – 4-Year ITEP)',
      'B.Ed. (Bachelor of Education)',
      'M.A. Psychology',
      'M.A. Political Science',
      'M.A. Economics',
      'M.Ed. (Master of Education)',
    ],
  },
  {
    id: 'agriculture',
    name: 'Agricultural Sciences',
    degreeCountLabel: '6 Degrees',
    courses: [
      'B.Sc. (Hons.) Agriculture',
      'B.Sc. Food Science & Technology',
      'M.Sc. Agriculture (Agronomy)',
      'M.Sc. Agriculture (Horticulture - Vegetable Science)',
      'M.Sc. Agriculture (Plant Pathology)',
      'MBA (Agri-Business Management)',
    ],
  },
  {
    id: 'journalism',
    name: 'Journalism & Mass Communication',
    degreeCountLabel: '2 Degrees',
    courses: [
      'Bachelor of Journalism and Mass Communication (BJMC)',
      'B.A. Digital Journalism & Media Production',
    ],
  },
  {
    id: 'phd',
    name: 'Doctoral Programs (Ph.D.)',
    degreeCountLabel: '29 Disciplines',
    courses: [
      'Ph.D. (Computer Science & Applications)',
      'Ph.D. (Bio-Medical Engineering)',
      'Ph.D. (Civil Engineering)',
      'Ph.D. (Electrical Engineering)',
      'Ph.D. (Electronics and Communication Engineering)',
      'Ph.D. (Information Technology)',
      'Ph.D. (Mechanical Engineering)',
      'Ph.D. (Management Studies)',
      'Ph.D. (Commerce & Economics)',
      'Ph.D. (Pharmaceutical Sciences)',
      'Ph.D. (Physics)',
      'Ph.D. (Chemistry)',
      'Ph.D. (Mathematics)',
      'Ph.D. (ART & Clinical Embryology)',
      'Ph.D. (Cancer Biology)',
      'Ph.D. (Stem Cell & Regenerative Medicine)',
      'Ph.D. (Forensic Science)',
      'Ph.D. (Political Science)',
      'Ph.D. (Public Administration)',
    ],
  },
];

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