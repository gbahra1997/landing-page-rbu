// src/app/components/btech-mtech-admissions/HeroSection.tsx
'use client';

import { useState, type FormEvent } from 'react';
import Image from 'next/image';
import { CheckCircle2, AlertCircle } from 'lucide-react';
import {
  INDIAN_STATES_AND_UTS,
  PROGRAM_OPTIONS,
  PROGRAM_SPECIALIZATIONS,
} from '@/app/data/admissionFormData';

interface HeroFormState {
  fullName: string;
  email: string;
  mobile: string;
  state: string;
  city: string;
  program: string;
  specialization: string;
  course: string;
  captchaInput: string;
  consent: boolean;
}

const CAPTCHA_POOL = ['bb728f', 'rbg202', 'uni94k', 'edu58m', 'rbu27g'];

const COURSES_BY_SPECIALIZATION: Record<string, string[]> = {
  'Computer Science & Engineering (Core)': [
    'B.Tech. Computer Science & Engineering (CSE)',
  ],
  'Artificial Intelligence & Machine Learning': [
    'B.Tech. CSE (Artificial Intelligence & Machine Learning)',
  ],
  'Artificial Intelligence & Data Science': [
    'B.Tech. CSE (Artificial Intelligence & Data Science)',
  ],
  'Cyber Security & Forensics': [
    'B.Tech. CSE (Cyber Security & Forensics)',
  ],
};

export default function HeroSection() {
  const [captchaCode, setCaptchaCode] = useState<string>('bb728f');
  const [captchaError, setCaptchaError] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const [formData, setFormData] = useState<HeroFormState>({
    fullName: '',
    email: '',
    mobile: '',
    state: '',
    city: '',
    program: '',
    specialization: '',
    course: '',
    captchaInput: '',
    consent: true,
  });

  const refreshCaptcha = () => {
    const next = CAPTCHA_POOL.filter((c) => c !== captchaCode);
    const randomCode = next[Math.floor(Math.random() * next.length)];
    setCaptchaCode(randomCode);
    setCaptchaError('');
  };

  const handleProgramChange = (program: string) => {
    setFormData((prev) => ({
      ...prev,
      program,
      specialization: '',
      course: '',
    }));
  };

  const handleSpecializationChange = (spec: string) => {
    const availableCourses = COURSES_BY_SPECIALIZATION[spec] || [];
    setFormData((prev) => ({
      ...prev,
      specialization: spec,
      course: availableCourses[0] || '',
    }));
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (formData.captchaInput.trim().toLowerCase() !== captchaCode.toLowerCase()) {
      setCaptchaError('Invalid captcha code. Please try again.');
      return;
    }
    setCaptchaError('');
    setSubmitted(true);
  };

  const scrollToForm = () => {
    const formEl = document.getElementById('apply-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const availableSpecializations = formData.program
    ? PROGRAM_SPECIALIZATIONS[formData.program] || []
    : [];

  const availableCourses = formData.specialization
    ? COURSES_BY_SPECIALIZATION[formData.specialization] || []
    : [];

  const fieldClass =
    'w-full h-10 sm:h-9.5 rounded-lg bg-[#F8F7F2] border border-[#E5E3DA] px-3 text-[12px] text-gray-800 placeholder:text-gray-500 focus:border-[#D11D24] focus:bg-white focus:outline-none transition-colors';

  const selectClass =
    'w-full h-10 sm:h-9.5 rounded-lg bg-[#F8F7F2] border border-[#E5E3DA] px-2.5 text-[12px] text-gray-700 focus:border-[#D11D24] focus:bg-white focus:outline-none transition-colors';

  return (
    <section
      className="relative w-full min-h-[560px] lg:min-h-[610px] overflow-hidden flex flex-col justify-center"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      {/* Single Combined Background Image (No overlay div) */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/btech-mtech/hero/full-bg.webp"
          alt="B.Tech Computer Science Hero Background"
          fill
          priority
          sizes="100vw"
          className="object-cover object-left-bottom lg:object-center pointer-events-none select-none"
        />
      </div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-6 lg:pl-[17%] xl:pl-[16.8%] lg:pr-[6%] xl:pr-[8%] pt-9 pb-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-4 items-center">
          {/* Left / Center Text Content */}
          <div className="lg:col-span-7 text-left space-y-5 lg:space-y-6 lg:pt-8">
            <h1 className="text-[27px] sm:text-[34px] lg:text-[34px] xl:text-[40px] font-light leading-[1.22] lg:leading-[1.15] tracking-tight text-white">
              Become a Part of <br className="hidden sm:block" />
              Future of Technology <br className="hidden sm:block" />
              with{' '}
              <span className="font-extrabold text-[#E11D24]">
                TOP ENGINEERING
              </span>
              <br className="hidden lg:block" />
              <span className="lg:whitespace-nowrap">
                <span className="font-extrabold text-[#E11D24]">UNIVERSITY</span>{' '}
                of Chandigarh
              </span>
            </h1>

            {/* CTAs — positioned above/over arm on desktop */}
            <div className="flex flex-wrap items-center justify-start gap-3 pt-1 lg:pt-2">
              <button
                type="button"
                onClick={scrollToForm}
                className="rounded-lg bg-[#D11D24] hover:bg-[#b5161c] active:scale-[0.98] transition-all px-5 sm:px-6 py-2.5 text-[12.5px] sm:text-[13px] font-semibold text-white shadow-lg cursor-pointer"
              >
                Explore Programs
              </button>
              <button
                type="button"
                onClick={scrollToForm}
                className="rounded-lg bg-[#161E2B]/80 border border-[#334155]/70 hover:bg-[#1E293B] transition-all px-5 sm:px-6 py-2.5 text-[12.5px] sm:text-[13px] font-medium text-white cursor-pointer"
              >
                Scholarship Upto 100%
              </button>
            </div>
          </div>

          {/* Right: Registration Form Card */}
          <div
            id="apply-form"
            className="lg:col-span-5 w-full max-w-[420px] mx-auto lg:ml-auto lg:mr-0 scroll-mt-16"
          >
            <div className="w-full rounded-[22px] bg-white p-4 sm:p-5 shadow-[0_20px_50px_rgba(0,0,0,0.45)]">
              {/* Card Header */}
              <div className="rounded-xl bg-[#C81E24] text-center py-3 px-4 mb-3.5 text-white">
                <h2 className="text-[15px] sm:text-[16px] font-extrabold tracking-wide uppercase">
                  REGISTER YOUR INTEREST
                </h2>
                <p className="text-[10.5px] font-normal text-white/95 mt-0.5">
                  Admissions open
                </p>
              </div>

              {submitted ? (
                <div className="py-10 text-center space-y-3.5">
                  <div className="mx-auto w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-base font-bold text-gray-900">
                    Registration Received!
                  </h3>
                  <p className="text-xs text-gray-600 max-w-xs mx-auto leading-relaxed">
                    Thank you,{' '}
                    <span className="font-semibold text-gray-900">
                      {formData.fullName}
                    </span>
                    . Our admissions team for B.Tech CSE will contact you shortly
                    on {formData.mobile}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      refreshCaptcha();
                    }}
                    className="mt-2 inline-block text-xs font-bold text-[#C81E24] underline cursor-pointer hover:text-[#a8161b]"
                  >
                    Submit Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-2.5">
                  {captchaError && (
                    <div className="flex items-start gap-2 rounded-lg border border-red-100 bg-red-50 p-2 text-[11px] text-red-700">
                      <AlertCircle className="w-3.5 h-3.5 mt-0.5 shrink-0 text-[#C81E24]" />
                      <span>{captchaError}</span>
                    </div>
                  )}

                  {/* Name */}
                  <div>
                    <input
                      type="text"
                      required
                      placeholder="Enter Name *"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className={fieldClass}
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <input
                      type="email"
                      required
                      placeholder="Enter Email Address *"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className={fieldClass}
                    />
                  </div>

                  {/* Phone: Inline on mobile, separate +91 box on desktop */}
                  <div className="flex items-center sm:gap-2 rounded-lg sm:rounded-none bg-[#F8F7F2] sm:bg-transparent border border-[#E5E3DA] sm:border-0 focus-within:border-[#D11D24] sm:focus-within:border-0">
                    <span className="flex items-center justify-center h-10 sm:h-9.5 px-3 sm:px-3.5 sm:rounded-lg sm:border sm:border-[#E5E3DA] sm:bg-[#F8F7F2] text-[12px] font-medium text-gray-800 select-none shrink-0">
                      +91
                    </span>
                    <input
                      type="tel"
                      required
                      maxLength={10}
                      pattern="[0-9]{10}"
                      placeholder="Enter Mobile Number *"
                      value={formData.mobile}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          mobile: e.target.value.replace(/\D/g, ''),
                        })
                      }
                      className="w-full h-10 sm:h-9.5 rounded-lg bg-transparent sm:bg-[#F8F7F2] border-0 sm:border sm:border-[#E5E3DA] pl-0 pr-3 sm:px-3 text-[12px] text-gray-800 placeholder:text-gray-500 focus:outline-none sm:focus:border-[#D11D24] sm:focus:bg-white transition-colors"
                    />
                  </div>

                  {/* State & City: stacked on mobile, 2-col on desktop */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-2">
                    <select
                      required
                      value={formData.state}
                      onChange={(e) =>
                        setFormData({ ...formData, state: e.target.value })
                      }
                      className={selectClass}
                    >
                      <option value="">Select State *</option>
                      {INDIAN_STATES_AND_UTS.map((stateName) => (
                        <option key={stateName} value={stateName}>
                          {stateName}
                        </option>
                      ))}
                    </select>

                    <input
                      type="text"
                      required
                      placeholder="Enter City *"
                      value={formData.city}
                      onChange={(e) =>
                        setFormData({ ...formData, city: e.target.value })
                      }
                      className={fieldClass}
                    />
                  </div>

                  {/* Program & Stream: stacked on mobile, 2-col on desktop */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-2">
                    <select
                      required
                      value={formData.program}
                      onChange={(e) => handleProgramChange(e.target.value)}
                      className={selectClass}
                    >
                      <option value="">Select Program *</option>
                      {PROGRAM_OPTIONS.filter((p) =>
                        p.includes('Computer Science')
                      ).map((prog) => (
                        <option key={prog} value={prog}>
                          {prog}
                        </option>
                      ))}
                    </select>

                    <select
                      required
                      value={formData.specialization}
                      onChange={(e) =>
                        handleSpecializationChange(e.target.value)
                      }
                      className={selectClass}
                    >
                      <option value="">Select Stream *</option>
                      {availableSpecializations.map((spec) => (
                        <option key={spec} value={spec}>
                          {spec}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Course */}
                  <div>
                    <select
                      required
                      value={formData.course}
                      onChange={(e) =>
                        setFormData({ ...formData, course: e.target.value })
                      }
                      className={selectClass}
                    >
                      <option value="">Select Course *</option>
                      {availableCourses.map((c) => (
                        <option key={c} value={c}>
                          {c}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Captcha: stacked on mobile, side-by-side on desktop */}
                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 sm:gap-2 items-center">
                    <button
                      type="button"
                      onClick={refreshCaptcha}
                      title="Click to refresh captcha"
                      className="sm:col-span-5 select-none rounded-lg bg-[#F1F0EC] hover:bg-[#E7E5DE] border border-[#E5E3DA] h-10 sm:h-9.5 flex items-center justify-center font-mono text-[13px] font-extrabold tracking-[0.14em] text-[#111827] transition-colors cursor-pointer"
                    >
                      {captchaCode}
                    </button>
                    <div className="sm:col-span-7">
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
                        className={fieldClass}
                      />
                    </div>
                  </div>

                  {/* Consent */}
                  <label className="flex items-start gap-2 pt-1 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={formData.consent}
                      onChange={(e) =>
                        setFormData({ ...formData, consent: e.target.checked })
                      }
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 rounded-full border-gray-300 accent-[#C81E24] cursor-pointer"
                    />
                    <span className="text-[10px] leading-[1.35] text-[#475569]">
                      I authorize Rayat Bahra University &amp; its
                      representatives to contact me with updates and
                      notifications via Email/SMS/WhatsApp/Call. This will
                      override DND/NDNC.
                    </span>
                  </label>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="w-full h-10.5 rounded-lg bg-[#0B1220] hover:bg-[#172136] active:scale-[0.99] text-[12px] font-bold uppercase tracking-wider text-white shadow-md transition-all cursor-pointer mt-1"
                  >
                    SUBMIT
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}