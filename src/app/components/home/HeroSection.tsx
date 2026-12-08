// 'use client';

// import { useState, FormEvent } from 'react';
// import Image from 'next/image';
// import { RotateCw } from 'lucide-react';
// import {
//   INDIAN_STATES_AND_UTS,
//   PROGRAM_OPTIONS,
//   PROGRAM_SPECIALIZATIONS,
//   DEFAULT_PROGRAM,
//   DEFAULT_SPECIALIZATION,
// } from '@/app/data/admissionFormData';

// interface HeroFormState {
//   fullName: string;
//   email: string;
//   mobile: string;
//   state: string;
//   city: string;
//   program: string;
//   specialization: string;
//   captchaInput: string;
//   consent: boolean;
// }

// const CAPTCHA_POOL = ['RB74X9', 'RBG202', 'UNI94K', 'EDU58M', 'RBU27G'];

// export default function HeroSection() {
//   const [captchaCode, setCaptchaCode] = useState<string>('RB74X9');
//   const [captchaError, setCaptchaError] = useState<string>('');
//   const [submitted, setSubmitted] = useState<boolean>(false);

//   const [formData, setFormData] = useState<HeroFormState>({
//     fullName: '',
//     email: '',
//     mobile: '',
//     state: '',
//     city: '',
//     program: DEFAULT_PROGRAM,
//     specialization: DEFAULT_SPECIALIZATION,
//     captchaInput: '',
//     consent: false,
//   });

//   const refreshCaptcha = () => {
//     const next = CAPTCHA_POOL.filter((c) => c !== captchaCode);
//     const randomCode = next[Math.floor(Math.random() * next.length)];
//     setCaptchaCode(randomCode);
//     setCaptchaError('');
//   };

//   const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
//     e.preventDefault();
//     if (formData.captchaInput.trim().toUpperCase() !== captchaCode) {
//       setCaptchaError('Invalid captcha code. Please try again.');
//       return;
//     }
//     setCaptchaError('');
//     setSubmitted(true);
//   };

//   return (
//     <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#F9F9FB] via-white to-[#F7F8FA] pt-5 pb-8 lg:pt-6 lg:pb-0 border-b border-gray-100">
//       {/* Light Red Watermark Text */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none select-none absolute inset-x-0 bottom-10 sm:bottom-12 lg:bottom-14 z-20 flex flex-col gap-3 sm:gap-4 lg:gap-5 items-start justify-end overflow-hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
//       >
//         <span className="whitespace-nowrap font-[family-name:var(--font-playfair)] italic font-semibold text-4xl sm:text-5xl lg:text-[80px] leading-[0.95] text-[#D31126]/[0.17]">
//           India&apos;s Premier
//         </span>
//         <span className="whitespace-nowrap font-[family-name:var(--font-playfair)] italic font-semibold text-4xl sm:text-5xl lg:text-[80px] leading-[0.95] text-[#D31126]/[0.10]">
//           Scholarship
//         </span>
//       </div>

//       <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-start">
//           {/* LEFT COLUMN: Headline, Copy, 50+ Crores & 100% Scholarship Card (z-30) */}
//           <div className="lg:col-span-4 space-y-3 lg:pt-2 lg:pb-24 relative z-30">
//             <div>
//               <h1 className="font-sans text-3xl sm:text-[38px] xl:text-[42px] font-black uppercase leading-[1.04] tracking-tight text-[#111827]">
//                 INDIA&apos;S <br />
//                 LEADING <br />
//                 <span className="text-[#D31126]">SCHOLARSHIP</span>
//               </h1>
//               <p className="mt-1 font-playfair italic font-medium text-base sm:text-[18px] text-gray-800 leading-snug">
//                 Where Excellence Meets Opportunity
//               </p>
//             </div>

//             <p className="font-sans text-[11px] sm:text-[11.5px] font-normal text-gray-600 leading-relaxed max-w-xs">
//               Rayat Bahra University opens the door to world-class
//               education, rewarding academic merit with scholarships of up to 100% and
//               empowering students to build successful careers.
//             </p>

//             {/* Scholarships Worth ₹50+ CRORES */}
//             <div className="pt-0.5">
//               <p className="font-playfair italic font-medium text-base sm:text-[18px] text-gray-800 leading-snug">
//                 Scholarships Worth
//               </p>
//               <div className="inline-flex flex-col items-end">
//                 <div className="flex items-baseline leading-none">
//                   <span className="font-sans text-lg sm:text-xl font-extrabold text-[#D31126] mr-0.5">
//                     ₹
//                   </span>
//                   <span className="font-sans text-4xl sm:text-[60px] font-black tracking-tight text-[#D31126]">
//                     50+
//                   </span>
//                 </div>
//                 <span className="font-sans text-[13px] font-extrabold uppercase tracking-[0.14em] text-gray-800 mt-0.5">
//                   CRORES
//                 </span>
//               </div>
//             </div>

//             {/* Bottom Callout Card: EARN UP TO 100% Scholarship */}
//             <div className="mt-6 sm:mt-7 rounded-xl bg-white/95 backdrop-blur-xs p-3 sm:p-3.5 shadow-md border border-gray-100 flex items-center gap-3 max-w-sm">
//               <div className="shrink-0 pr-3 border-r border-gray-200 text-center">
//                 <span className="block font-sans text-[9px] font-extrabold uppercase tracking-wider text-gray-600">
//                   EARN UP TO
//                 </span>
//                 <span className="block font-sans text-2xl sm:text-[26px] font-black text-[#D31126] leading-tight">
//                   100%
//                 </span>
//                 <span className="block font-playfair italic font-medium text-[14px] text-gray-800 leading-tight">
//                   Scholarship
//                 </span>
//               </div>
//               <p className="font-sans text-[11px] font-normal text-gray-600 leading-snug">
//                 To{' '}
//                 <span className="font-semibold text-gray-800">
//                   unlock your scholarly potential
//                 </span>{' '}
//                 and pave the way for your bright future at Rayat Bahra
//                 University.
//               </p>
//             </div>
//           </div>

//           {/* CENTER COLUMN: Student Hero Image (z-10) */}
// <div className="lg:col-span-4 flex justify-center items-end self-end order-last lg:order-none relative z-10 mt-6 lg:mt-0">
//             <div className="relative w-72 h-[380px] sm:w-80 sm:h-[440px] lg:w-[126%] lg:-mx-[13%] lg:h-[600px]">
//               <Image
//                 src="/hero/hero-bg.webp"
//                 alt="Rayat Bahra University Student"
//                 fill
//                 priority
//                 sizes="(max-width: 1024px) 320px, 480px"
//                 className="object-cover object-bottom"
//               />
//             </div>
//           </div>

//           {/* RIGHT COLUMN: RBGSET Application Form 2027 (z-30) */}
//           <div id="apply-form" className="lg:col-span-4 lg:pt-1 lg:pb-6 relative z-30">
//             <div className="rounded-2xl bg-white p-4 sm:p-5 shadow-[0_10px_35px_rgba(0,0,0,0.08)] border border-gray-100">
//               {/* Form Header */}
//               <div className="text-center mb-3.5">
//                 <h2 className="font-sans text-base sm:text-[18px] font-bold uppercase tracking-tight text-gray-900 leading-snug">
//                   RBGSET APPLICATION FORM{' '}
//                   <span className="font-black text-[#D31126]">2027</span>
//                 </h2>
//                 <p className="font-sans text-[12px] font-semibold text-gray-500 mt-0.5">
//                   Apply for RBGSET Entrance Exam
//                 </p>
//               </div>

//               {submitted ? (
//                 <div className="py-10 text-center space-y-2.5">
//                   <div className="mx-auto w-11 h-11 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold text-lg">
//                     ✓
//                   </div>
//                   <h3 className="font-display text-sm font-bold text-gray-900">
//                     Application Received!
//                   </h3>
//                   <p className="font-sans text-xs text-gray-600 max-w-xs mx-auto">
//                     Thank you for applying for RBGSET 2027. Our admissions team will
//                     contact you shortly.
//                   </p>
//                   <button
//                     type="button"
//                     onClick={() => {
//                       setSubmitted(false);
//                       refreshCaptcha();
//                     }}
//                     className="mt-2 inline-block font-sans text-xs font-bold text-[#D31126] underline cursor-pointer"
//                   >
//                     Submit Another Application
//                   </button>
//                 </div>
//               ) : (
//                 <form onSubmit={handleSubmit} className="space-y-2.5">
//                   {/* Full Name */}
//                   <div>
//                     <label className="block font-display text-[10.5px] font-semibold uppercase tracking-wider text-gray-700 mb-0.5">
//                       FULL NAME <span className="text-[#D31126]">*</span>
//                     </label>
//                     <input
//                       type="text"
//                       required
//                       placeholder="Enter Student Full Name"
//                       value={formData.fullName}
//                       onChange={(e) =>
//                         setFormData({ ...formData, fullName: e.target.value })
//                       }
//                       className="w-full rounded-md bg-[#F3F4F6] border border-transparent px-3 py-1.5 font-sans text-[12px] font-normal text-gray-900 placeholder:text-gray-400 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
//                     />
//                   </div>

//                   {/* Email Address */}
//                   <div>
//                     <label className="block font-display text-[10.5px] font-semibold uppercase tracking-wider text-gray-700 mb-0.5">
//                       EMAIL ADDRESS <span className="text-[#D31126]">*</span>
//                     </label>
//                     <input
//                       type="email"
//                       required
//                       placeholder="student@email.com"
//                       value={formData.email}
//                       onChange={(e) =>
//                         setFormData({ ...formData, email: e.target.value })
//                       }
//                       className="w-full rounded-md bg-[#F3F4F6] border border-transparent px-3 py-1.5 font-sans text-[12px] font-normal text-gray-900 placeholder:text-gray-400 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
//                     />
//                   </div>

//                   {/* Mobile Number (+91) */}
//                   <div>
//                     <label className="block font-display text-[10.5px] font-semibold uppercase tracking-wider text-gray-700 mb-0.5">
//                       MOBILE NUMBER (+91) <span className="text-[#D31126]">*</span>
//                     </label>
//                     <div className="flex items-center gap-2">
//                       <span className="shrink-0 rounded-md bg-[#F3F4F6] px-2.5 py-1.5 font-sans text-[12px] font-semibold text-gray-700">
//                         +91
//                       </span>
//                       <input
//                         type="tel"
//                         required
//                         maxLength={10}
//                         pattern="[0-9]{10}"
//                         placeholder="10-digit mobile number"
//                         value={formData.mobile}
//                         onChange={(e) =>
//                           setFormData({
//                             ...formData,
//                             mobile: e.target.value.replace(/\D/g, ''),
//                           })
//                         }
//                         className="w-full rounded-md bg-[#F3F4F6] border border-transparent px-3 py-1.5 font-sans text-[12px] font-normal text-gray-900 placeholder:text-gray-400 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
//                       />
//                     </div>
//                   </div>

//                   {/* Select State & Select City */}
//                   <div className="grid grid-cols-2 gap-2">
//                     <div>
//                       <label className="block font-display text-[10.5px] font-semibold uppercase tracking-wider text-gray-700 mb-0.5">
//                         SELECT STATE <span className="text-[#D31126]">*</span>
//                       </label>
//                       <select
//                         required
//                         value={formData.state}
//                         onChange={(e) =>
//                           setFormData({ ...formData, state: e.target.value })
//                         }
//                         className="w-full rounded-md bg-[#F3F4F6] border border-transparent px-2.5 py-1.5 font-sans text-[12px] font-normal text-gray-700 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
//                       >
//                         <option value="">Choose State</option>
//                         {INDIAN_STATES_AND_UTS.map((stateName) => (
//                           <option key={stateName} value={stateName}>
//                             {stateName}
//                           </option>
//                         ))}
//                       </select>
//                     </div>

//                     <div>
//                       <label className="block font-display text-[10.5px] font-semibold uppercase tracking-wider text-gray-700 mb-0.5">
//                         SELECT CITY <span className="text-[#D31126]">*</span>
//                       </label>
//                       <input
//                         type="text"
//                         required
//                         placeholder="Enter City"
//                         value={formData.city}
//                         onChange={(e) =>
//                           setFormData({ ...formData, city: e.target.value })
//                         }
//                         className="w-full rounded-md bg-[#F3F4F6] border border-transparent px-3 py-1.5 font-sans text-[12px] font-normal text-gray-900 placeholder:text-gray-400 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
//                       />
//                     </div>
//                   </div>

//                   {/* Select Program & Specialization */}
//                   <div className="grid grid-cols-2 gap-2">
//                     <div>
//                       <label className="block font-display text-[10.5px] font-semibold uppercase tracking-wider text-gray-700 mb-0.5">
//                         SELECT PROGRAM <span className="text-[#D31126]">*</span>
//                       </label>
//                       <select
//                         required
//                         value={formData.program}
//                         onChange={(e) => {
//                           const nextProgram = e.target.value;
//                           const nextSpecs =
//                             PROGRAM_SPECIALIZATIONS[nextProgram] ?? [];
//                           setFormData({
//                             ...formData,
//                             program: nextProgram,
//                             specialization: nextSpecs[0] ?? '',
//                           });
//                         }}
//                         className="w-full rounded-md bg-[#F3F4F6] border border-transparent px-2.5 py-1.5 font-sans text-[12px] font-normal text-gray-700 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
//                       >
//                         {PROGRAM_OPTIONS.map((prog) => (
//                           <option key={prog} value={prog}>
//                             {prog}
//                           </option>
//                         ))}
//                       </select>
//                     </div>

//                     <div>
//                       <label className="block font-display text-[10.5px] font-semibold uppercase tracking-wider text-gray-700 mb-0.5">
//                         SPECIALIZATION <span className="text-[#D31126]">*</span>
//                       </label>
//                       <select
//                         required
//                         value={formData.specialization}
//                         onChange={(e) =>
//                           setFormData({
//                             ...formData,
//                             specialization: e.target.value,
//                           })
//                         }
//                         className="w-full rounded-md bg-[#F3F4F6] border border-transparent px-2.5 py-1.5 font-sans text-[12px] font-normal text-gray-700 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
//                       >
//                         {(
//                           PROGRAM_SPECIALIZATIONS[formData.program] ?? []
//                         ).map((spec) => (
//                           <option key={spec} value={spec}>
//                             {spec}
//                           </option>
//                         ))}
//                       </select>
//                     </div>
//                   </div>

//                   {/* Security Captcha */}
//                   <div>
//                     <label className="block font-display text-[10.5px] font-semibold uppercase tracking-wider text-gray-700 mb-0.5">
//                       SECURITY CAPTCHA
//                     </label>
//                     <div className="flex items-center gap-2">
//                       <div className="shrink-0 select-none rounded-md bg-[#111827] px-3 py-1.5 text-[11px] font-mono font-bold tracking-widest text-white">
//                         {captchaCode}
//                       </div>
//                       <input
//                         type="text"
//                         required
//                         placeholder="Enter Captcha"
//                         value={formData.captchaInput}
//                         onChange={(e) =>
//                           setFormData({
//                             ...formData,
//                             captchaInput: e.target.value,
//                           })
//                         }
//                         className="w-full rounded-md bg-[#F3F4F6] border border-transparent px-3 py-1.5 font-sans text-[12px] font-normal text-gray-900 placeholder:text-gray-400 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
//                       />
//                       <button
//                         type="button"
//                         onClick={refreshCaptcha}
//                         title="Refresh Captcha"
//                         className="shrink-0 rounded-md bg-[#F3F4F6] p-2 text-gray-600 hover:bg-gray-200 hover:text-gray-900 transition-colors cursor-pointer"
//                       >
//                         <RotateCw className="w-3.5 h-3.5" />
//                       </button>
//                     </div>
//                     {captchaError && (
//                       <p className="mt-1 font-sans text-[10px] font-medium text-[#D31126]">
//                         {captchaError}
//                       </p>
//                     )}
//                   </div>

//                   {/* Authorization Checkbox */}
//                   <label className="flex items-start gap-2 pt-0.5 cursor-pointer">
//                     <input
//                       type="checkbox"
//                       required
//                       checked={formData.consent}
//                       onChange={(e) =>
//                         setFormData({ ...formData, consent: e.target.checked })
//                       }
//                       className="mt-0.5 rounded border-gray-300 text-[#D31126] focus:ring-[#D31126]"
//                     />
//                     <span className="font-sans text-[9.5px] leading-tight text-gray-500">
//                       I authorize Rayat Bahra University &amp; its
//                       representatives to contact me with updates and notifications via
//                       Email/SMS/WhatsApp/Call. This will override DND/NDNC.
//                     </span>
//                   </label>

//                   {/* Submit Button */}
//                   <button
//                     type="submit"
//                     className="w-full rounded-md bg-[#D31126] py-2.5 font-display text-[15px] font-bold uppercase tracking-wider text-white shadow-sm hover:bg-[#b50e20] transition-colors cursor-pointer"
//                   >
//                     SUBMIT APPLICATION
//                   </button>
//                 </form>
//               )}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }


















'use client';

import { useState, FormEvent } from 'react';
import Image from 'next/image';
import { RotateCw } from 'lucide-react';
import {
  INDIAN_STATES_AND_UTS,
  PROGRAM_OPTIONS,
  PROGRAM_SPECIALIZATIONS,
  DEFAULT_PROGRAM,
  DEFAULT_SPECIALIZATION,
} from '@/app/data/admissionFormData';

interface HeroFormState {
  fullName: string;
  email: string;
  mobile: string;
  state: string;
  city: string;
  program: string;
  specialization: string;
  captchaInput: string;
  consent: boolean;
}

const CAPTCHA_POOL = ['RB74X9', 'RBG202', 'UNI94K', 'EDU58M', 'RBU27G'];

export default function HeroSection() {
  const [captchaCode, setCaptchaCode] = useState<string>('RB74X9');
  const [captchaError, setCaptchaError] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const [formData, setFormData] = useState<HeroFormState>({
    fullName: '',
    email: '',
    mobile: '',
    state: '',
    city: '',
    program: DEFAULT_PROGRAM,
    specialization: DEFAULT_SPECIALIZATION,
    captchaInput: '',
    consent: false,
  });

  const refreshCaptcha = () => {
    const next = CAPTCHA_POOL.filter((c) => c !== captchaCode);
    const randomCode = next[Math.floor(Math.random() * next.length)];
    setCaptchaCode(randomCode);
    setCaptchaError('');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formData.captchaInput.trim().toUpperCase() !== captchaCode) {
      setCaptchaError('Invalid captcha code. Please try again.');
      return;
    }
    setCaptchaError('');
    setSubmitted(true);
  };

  return (
    <section className="relative w-full overflow-hidden bg-white lg:bg-gradient-to-r lg:from-[#F9F9FB] lg:via-white lg:to-[#F7F8FA] pt-0 pb-7 lg:pt-6 lg:pb-0 border-b border-gray-100">
      {/* Light Red Watermark Text (Desktop Only) */}
      <div
        aria-hidden="true"
        className="hidden lg:flex pointer-events-none select-none absolute inset-x-0 bottom-14 z-20 flex-col gap-5 items-start justify-end overflow-hidden max-w-7xl mx-auto px-8"
      >
        <span className="whitespace-nowrap font-[family-name:var(--font-playfair)] italic font-semibold text-[80px] leading-[0.95] text-[#D31126]/[0.17]">
          India&apos;s Premier
        </span>
        <span className="whitespace-nowrap font-[family-name:var(--font-playfair)] italic font-semibold text-[80px] leading-[0.95] text-[#D31126]/[0.10]">
          Scholarship
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-0 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 lg:gap-4 items-start">
          {/* LEFT COLUMN: Upper Dark Navy Banner on Mobile / Light Desktop Hero Copy */}
          <div className="lg:col-span-4 space-y-3 bg-[#0A0F1A] lg:bg-transparent px-4 sm:px-6 lg:px-0 pt-5 pb-16 lg:pt-2 lg:pb-24 relative z-10">
            {/* Mobile-only Dark Pill Badge */}
            <div className="inline-flex lg:hidden items-center rounded-full bg-[#1C2230] border border-white/15 px-3.5 py-1.5">
              <span className="font-sans text-[10px] font-bold uppercase tracking-[0.08em] text-[#FCA5A5]">
                RBGSET 2027 &nbsp;ADMISSIONS OPEN
              </span>
            </div>

            <div>
              {/* Mobile Headline */}
              <h1 className="lg:hidden font-sans text-[32px] sm:text-[38px] font-extrabold uppercase leading-[1.08] tracking-tight text-white">
                INDIA&apos;S LEADING <br />
                <span className="text-[#FCA5A5]">SCHOLARSHIP</span>
              </h1>

              {/* Desktop Headline (Unchanged) */}
              <h1 className="hidden lg:block font-sans text-[38px] xl:text-[42px] font-black uppercase leading-[1.04] tracking-tight text-[#111827]">
                INDIA&apos;S <br />
                LEADING <br />
                <span className="text-[#D31126]">SCHOLARSHIP</span>
              </h1>

              <p className="mt-2.5 lg:mt-1 font-sans lg:font-playfair italic font-semibold lg:font-medium text-[15px] sm:text-[18px] text-[#94A3B8] lg:text-gray-800 leading-snug">
                Where Excellence Meets Opportunity
              </p>
            </div>

            <p className="font-sans text-[13px] lg:text-[11.5px] font-normal text-[#CBD5E1] lg:text-gray-600 leading-relaxed lg:max-w-xs">
              Rayat Bahra University opens the door to world-class education,
              rewarding academic merit with scholarships of up to 100% and
              empowering students to build successful careers.
            </p>

            {/* MOBILE-ONLY: Side-by-Side Dark & Red Stat Cards */}
            <div className="grid grid-cols-2 gap-3 pt-2 lg:hidden">
              {/* Left Dark Card */}
              <div className="rounded-2xl bg-[#1A202C] border border-white/10 px-4 py-4 flex flex-col justify-center">
                <span className="font-sans text-[9.5px] font-bold uppercase tracking-[0.08em] text-[#94A3B8]">
                  SCHOLARSHIPS WORTH
                </span>
                <span className="mt-1.5 font-sans text-[28px] font-extrabold tracking-tight text-white leading-none">
                  ₹50+ Cr
                </span>
              </div>

              {/* Right Crimson Card */}
              <div className="rounded-2xl bg-[#C81E1E] px-4 py-4 flex flex-col justify-center">
                <span className="font-sans text-[11px] font-semibold text-white/95 leading-tight">
                  Merit Scholarship Waiver
                </span>
                <span className="mt-1.5 font-sans text-[28px] font-extrabold tracking-tight text-white leading-none">
                  100%
                </span>
              </div>
            </div>

            {/* DESKTOP-ONLY: Scholarships Worth ₹50+ CRORES (Unchanged) */}
            <div className="hidden lg:block pt-0.5">
              <p className="font-playfair italic font-medium text-[18px] text-gray-800 leading-snug">
                Scholarships Worth
              </p>
              <div className="inline-flex flex-col items-end">
                <div className="flex items-baseline leading-none">
                  <span className="font-sans text-xl font-extrabold text-[#D31126] mr-0.5">
                    ₹
                  </span>
                  <span className="font-sans text-[60px] font-black tracking-tight text-[#D31126]">
                    50+
                  </span>
                </div>
                <span className="font-sans text-[13px] font-extrabold uppercase tracking-[0.14em] text-gray-800 mt-0.5">
                  CRORES
                </span>
              </div>
            </div>

            {/* DESKTOP-ONLY: Bottom Callout Card (Unchanged) */}
            <div className="hidden lg:flex mt-7 rounded-xl bg-white/95 backdrop-blur-xs p-3.5 shadow-md border border-gray-100 items-center gap-3 max-w-sm">
              <div className="shrink-0 pr-3 border-r border-gray-200 text-center">
                <span className="block font-sans text-[9px] font-extrabold uppercase tracking-wider text-gray-600">
                  EARN UP TO
                </span>
                <span className="block font-sans text-[26px] font-black text-[#D31126] leading-tight">
                  100%
                </span>
                <span className="block font-playfair italic font-medium text-[14px] text-gray-800 leading-tight">
                  Scholarship
                </span>
              </div>
              <p className="font-sans text-[11px] font-normal text-gray-600 leading-snug">
                To{' '}
                <span className="font-semibold text-gray-800">
                  unlock your scholarly potential
                </span>{' '}
                and pave the way for your bright future at Rayat Bahra
                University.
              </p>
            </div>
          </div>

          {/* DESKTOP-ONLY CENTER COLUMN: Student Hero Image (Unchanged) */}
          <div className="hidden lg:flex lg:col-span-4 justify-center items-end self-end relative z-10 mt-0">
            <div className="relative w-[126%] -mx-[13%] h-[600px]">
              <Image
                src="/hero/hero-bg.webp"
                alt="Rayat Bahra University Student"
                fill
                priority
                sizes="480px"
                className="object-cover object-bottom"
              />
            </div>
          </div>

          {/* RIGHT COLUMN: Overlapping Mobile Form Card / Desktop Form Card */}
          <div
            id="apply-form"
            className="-mt-10 lg:mt-0 px-4 sm:px-6 lg:px-0 lg:col-span-4 lg:pt-1 lg:pb-6 relative z-30"
          >
            <div className="rounded-3xl lg:rounded-2xl bg-white p-5 sm:p-6 lg:p-5 shadow-[0_12px_32px_rgba(15,23,42,0.10)] lg:shadow-[0_10px_35px_rgba(0,0,0,0.08)] border border-gray-200/90 lg:border-gray-100">
              {/* Form Header */}
              <div className="text-left lg:text-center mb-4 lg:mb-3.5 pb-3.5 lg:pb-0 border-b border-gray-100 lg:border-none">
                <h2 className="font-sans text-[18px] lg:text-[18px] font-extrabold lg:font-bold uppercase tracking-tight text-[#0F172A] lg:text-gray-900 leading-snug">
                  <span className="lg:hidden">RBGSET APPLICATION </span>
                  <span className="hidden lg:inline">
                    RBGSET APPLICATION FORM{' '}
                  </span>
                  <span className="font-black text-[#C81E1E] lg:text-[#D31126]">
                    2027
                  </span>
                </h2>
                <p className="font-sans text-[12px] font-medium lg:font-semibold text-[#64748B] lg:text-gray-500 mt-0.5">
                  <span className="lg:hidden">
                    Apply for RBGSET Entrance Exam &amp; Fee Concession
                  </span>
                  <span className="hidden lg:inline">
                    Apply for RBGSET Entrance Exam
                  </span>
                </p>
              </div>

              {submitted ? (
                <div className="py-10 text-center space-y-2.5">
                  <div className="mx-auto w-11 h-11 rounded-full bg-green-100 text-green-600 flex items-center justify-center font-bold text-lg">
                    ✓
                  </div>
                  <h3 className="font-display text-sm font-bold text-gray-900">
                    Application Received!
                  </h3>
                  <p className="font-sans text-xs text-gray-600 max-w-xs mx-auto">
                    Thank you for applying for RBGSET 2027. Our admissions team
                    will contact you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      refreshCaptcha();
                    }}
                    className="mt-2 inline-block font-sans text-xs font-bold text-[#D31126] underline cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-3 lg:space-y-2.5">
                  {/* Full Name */}
                  <div>
                    <label className="block font-display text-[10.5px] font-bold lg:font-semibold uppercase tracking-wider text-[#334155] lg:text-gray-700 mb-1 lg:mb-0.5">
                      FULL NAME <span className="text-[#D31126]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter candidate's full name"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full rounded-lg lg:rounded-md bg-[#F8FAFC] lg:bg-[#F3F4F6] border border-gray-200/80 lg:border-transparent px-3.5 py-2.5 lg:px-3 lg:py-1.5 font-sans text-[13px] lg:text-[12px] font-normal text-gray-900 placeholder:text-gray-400 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="block font-display text-[10.5px] font-bold lg:font-semibold uppercase tracking-wider text-[#334155] lg:text-gray-700 mb-1 lg:mb-0.5">
                      EMAIL ADDRESS <span className="text-[#D31126]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="candidate@email.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full rounded-lg lg:rounded-md bg-[#F8FAFC] lg:bg-[#F3F4F6] border border-gray-200/80 lg:border-transparent px-3.5 py-2.5 lg:px-3 lg:py-1.5 font-sans text-[13px] lg:text-[12px] font-normal text-gray-900 placeholder:text-gray-400 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Mobile Number (+91) */}
                  <div>
                    <label className="block font-display text-[10.5px] font-bold lg:font-semibold uppercase tracking-wider text-[#334155] lg:text-gray-700 mb-1 lg:mb-0.5">
                      MOBILE NUMBER (+91){' '}
                      <span className="text-[#D31126]">*</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="hidden lg:inline-block shrink-0 rounded-md bg-[#F3F4F6] px-2.5 py-1.5 font-sans text-[12px] font-semibold text-gray-700">
                        +91
                      </span>
                      <input
                        type="tel"
                        required
                        maxLength={10}
                        pattern="[0-9]{10}"
                        placeholder="+91 98765 43210"
                        value={formData.mobile}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            mobile: e.target.value.replace(/\D/g, ''),
                          })
                        }
                        className="w-full rounded-lg lg:rounded-md bg-[#F8FAFC] lg:bg-[#F3F4F6] border border-gray-200/80 lg:border-transparent px-3.5 py-2.5 lg:px-3 lg:py-1.5 font-sans text-[13px] lg:text-[12px] font-normal text-gray-900 placeholder:text-gray-400 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Select State & Select City */}
                  <div className="grid grid-cols-2 gap-2.5 lg:gap-2">
                    <div>
                      <label className="block font-display text-[10.5px] font-bold lg:font-semibold uppercase tracking-wider text-[#334155] lg:text-gray-700 mb-1 lg:mb-0.5">
                        SELECT STATE <span className="text-[#D31126]">*</span>
                      </label>
                      <select
                        required
                        value={formData.state}
                        onChange={(e) =>
                          setFormData({ ...formData, state: e.target.value })
                        }
                        className="w-full rounded-lg lg:rounded-md bg-[#F8FAFC] lg:bg-[#F3F4F6] border border-gray-200/80 lg:border-transparent px-3 py-2.5 lg:px-2.5 lg:py-1.5 font-sans text-[13px] lg:text-[12px] font-normal text-gray-700 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
                      >
                        <option value="">Choose State</option>
                        {INDIAN_STATES_AND_UTS.map((stateName) => (
                          <option key={stateName} value={stateName}>
                            {stateName}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-display text-[10.5px] font-bold lg:font-semibold uppercase tracking-wider text-[#334155] lg:text-gray-700 mb-1 lg:mb-0.5">
                        SELECT CITY <span className="text-[#D31126]">*</span>
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Enter City"
                        value={formData.city}
                        onChange={(e) =>
                          setFormData({ ...formData, city: e.target.value })
                        }
                        className="w-full rounded-lg lg:rounded-md bg-[#F8FAFC] lg:bg-[#F3F4F6] border border-gray-200/80 lg:border-transparent px-3 py-2.5 lg:px-3 lg:py-1.5 font-sans text-[13px] lg:text-[12px] font-normal text-gray-900 placeholder:text-gray-400 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Select Program & Specialization */}
                  <div className="grid grid-cols-2 gap-2.5 lg:gap-2">
                    <div>
                      <label className="block font-display text-[10.5px] font-bold lg:font-semibold uppercase tracking-wider text-[#334155] lg:text-gray-700 mb-1 lg:mb-0.5">
                        <span className="lg:hidden">PROGRAM </span>
                        <span className="hidden lg:inline">
                          SELECT PROGRAM{' '}
                        </span>
                        <span className="text-[#D31126]">*</span>
                      </label>
                      <select
                        required
                        value={formData.program}
                        onChange={(e) => {
                          const nextProgram = e.target.value;
                          const nextSpecs =
                            PROGRAM_SPECIALIZATIONS[nextProgram] ?? [];
                          setFormData({
                            ...formData,
                            program: nextProgram,
                            specialization: nextSpecs[0] ?? '',
                          });
                        }}
                        className="w-full rounded-lg lg:rounded-md bg-[#F8FAFC] lg:bg-[#F3F4F6] border border-gray-200/80 lg:border-transparent px-3 py-2.5 lg:px-2.5 lg:py-1.5 font-sans text-[13px] lg:text-[12px] font-normal text-gray-700 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
                      >
                        {PROGRAM_OPTIONS.map((prog) => (
                          <option key={prog} value={prog}>
                            {prog}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block font-display text-[10.5px] font-bold lg:font-semibold uppercase tracking-wider text-[#334155] lg:text-gray-700 mb-1 lg:mb-0.5">
                        SPECIALIZATION <span className="text-[#D31126]">*</span>
                      </label>
                      <select
                        required
                        value={formData.specialization}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            specialization: e.target.value,
                          })
                        }
                        className="w-full rounded-lg lg:rounded-md bg-[#F8FAFC] lg:bg-[#F3F4F6] border border-gray-200/80 lg:border-transparent px-3 py-2.5 lg:px-2.5 lg:py-1.5 font-sans text-[13px] lg:text-[12px] font-normal text-gray-700 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
                      >
                        {(
                          PROGRAM_SPECIALIZATIONS[formData.program] ?? []
                        ).map((spec) => (
                          <option key={spec} value={spec}>
                            {spec}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Security Captcha */}
                  <div className="pt-0.5">
                    <label className="hidden lg:block font-display text-[10.5px] font-semibold uppercase tracking-wider text-gray-700 mb-0.5">
                      SECURITY CAPTCHA
                    </label>
                    <div className="flex items-center gap-2">
                      <div className="shrink-0 select-none rounded-lg lg:rounded-md bg-[#0A0F1A] lg:bg-[#111827] px-4 py-2.5 lg:px-3 lg:py-1.5 text-[12px] lg:text-[11px] font-mono font-bold tracking-[0.2em] lg:tracking-widest text-white">
                        {captchaCode}
                      </div>
                      <input
                        type="text"
                        required
                        placeholder="Enter Captcha"
                        value={formData.captchaInput}
                        onChange={(e) =>
                          setFormData({
                            ...formData,
                            captchaInput: e.target.value,
                          })
                        }
                        className="w-full rounded-lg lg:rounded-md bg-[#F8FAFC] lg:bg-[#F3F4F6] border border-gray-200/80 lg:border-transparent px-3.5 py-2.5 lg:px-3 lg:py-1.5 font-sans text-[13px] lg:text-[12px] font-normal text-gray-900 placeholder:text-gray-400 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
                      />
                      <button
                        type="button"
                        onClick={refreshCaptcha}
                        title="Refresh Captcha"
                        className="shrink-0 rounded-lg lg:rounded-md bg-[#F8FAFC] lg:bg-[#F3F4F6] border border-gray-200/80 lg:border-transparent p-2.5 lg:p-2 text-gray-600 hover:bg-gray-200 hover:text-gray-900 transition-colors cursor-pointer"
                      >
                        <RotateCw className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    {captchaError && (
                      <p className="mt-1 font-sans text-[10px] font-medium text-[#D31126]">
                        {captchaError}
                      </p>
                    )}
                  </div>

                  {/* Authorization Checkbox */}
                  <label className="flex items-start gap-2.5 lg:gap-2 pt-1 lg:pt-0.5 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={formData.consent}
                      onChange={(e) =>
                        setFormData({ ...formData, consent: e.target.checked })
                      }
                      className="mt-0.5 h-4 w-4 lg:h-3.5 lg:w-3.5 rounded border-gray-300 accent-[#C81E1E] text-[#D31126] focus:ring-[#D31126]"
                    />
                    <span className="font-sans text-[11px] lg:text-[9.5px] leading-snug lg:leading-tight text-[#475569] lg:text-gray-500">
                      I authorize Rayat Bahra University &amp; its
                      representatives to contact me via call, SMS, or email
                      regarding admissions.
                    </span>
                  </label>

                  {/* Submit Button */}
                  <div className="pt-1 lg:pt-0">
                    <button
                      type="submit"
                      className="w-full rounded-full lg:rounded-md bg-[#C81E1E] lg:bg-[#D31126] py-3.5 lg:py-2.5 font-display text-[13px] lg:text-[15px] font-bold uppercase tracking-wider text-white shadow-sm hover:bg-[#b50e20] transition-colors cursor-pointer"
                    >
                      SUBMIT APPLICATION
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}