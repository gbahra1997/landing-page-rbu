'use client';

import {
  INDIAN_STATES_AND_UTS,
  PROGRAM_OPTIONS,
  PROGRAM_SPECIALIZATIONS,
  DEFAULT_PROGRAM,
  DEFAULT_SPECIALIZATION,
} from '@/app/data/admissionFormData';
import { useState, useEffect, FormEvent } from 'react';
import {
  X,
  User,
  Mail,
  RotateCw,
  Send,
  ShieldCheck,
  ChevronDown,
} from 'lucide-react';

interface ApplyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ApplyFormState {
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

const CAPTCHA_POOL = ['R374X3', 'RBG202', 'UNI94K', 'EDU58M', 'RBP27G'];

export default function ApplyModal({ isOpen, onClose }: ApplyModalProps) {
  const [captchaCode, setCaptchaCode] = useState<string>('R374X3');
  const [captchaError, setCaptchaError] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);

  const [formData, setFormData] = useState<ApplyFormState>({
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

  // Lock background scroll & support Escape key
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
    >
      {/* Modal Container */}
      <div
        className="relative w-full max-w-[680px] overflow-hidden rounded-2xl bg-white shadow-[0_25px_60px_rgba(0,0,0,0.45)] my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Navy Header with Red Bottom Border */}
        <div className="relative bg-[#0E2442] px-6 py-5 sm:px-8 sm:py-6 border-b-[3px] border-[#DC2626]">
          {/* Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close application modal"
            className="absolute right-4 top-4 sm:right-5 sm:top-5 flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-gray-200 hover:bg-white/20 hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>

          {/* Red Pill Badge */}
          <div className="inline-block rounded bg-[#DC2626] px-3 py-1 font-display text-[10.5px] font-bold uppercase tracking-wider text-white">
            ADMISSIONS OPEN 2027-28
          </div>

          {/* Modal Heading */}
          <h2
            id="apply-modal-title"
            className="mt-2.5 font-display text-xl sm:text-[24px] font-black uppercase tracking-tight text-white leading-tight"
          >
            RBGSET APPLICATION FORM 2027
          </h2>

          {/* Subtitle */}
          <p className="mt-1 font-sans text-[12px] sm:text-[13px] font-normal text-gray-300">
            Apply for RBGSET Entrance Exam &amp; Scholarship Programs
          </p>
        </div>

        {/* Form Body */}
        <div className="px-6 py-5 sm:px-8 sm:py-6 max-h-[82vh] overflow-y-auto">
          {submitted ? (
            <div className="py-10 text-center space-y-3">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600 font-display text-xl font-bold">
                ✓
              </div>
              <h3 className="font-display text-lg font-bold text-[#0E2442]">
                Application Submitted Successfully!
              </h3>
              <p className="font-sans text-[13px] text-gray-600 max-w-md mx-auto">
                Thank you for applying for RBGSET 2027. Our admissions counselor
                will contact you shortly with exam &amp; scholarship details.
              </p>
              <div className="pt-2 flex items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    refreshCaptcha();
                  }}
                  className="font-display text-xs font-bold uppercase tracking-wider text-[#DC2626] underline cursor-pointer"
                >
                  Submit Another Response
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="rounded-lg bg-[#0E2442] px-4 py-2 font-display text-xs font-bold uppercase tracking-wider text-white hover:bg-[#16345e] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Student Full Name */}
              <div>
                <label className="block font-display text-[11px] font-bold uppercase tracking-wider text-[#0E2442] mb-1.5">
                  STUDENT FULL NAME <span className="text-[#DC2626]">*</span>
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    required
                    placeholder="Enter student's full name"
                    value={formData.fullName}
                    onChange={(e) =>
                      setFormData({ ...formData, fullName: e.target.value })
                    }
                    className="w-full rounded-lg bg-[#F8FAFC] border border-gray-200 pl-10 pr-3.5 py-2.5 font-sans text-[13px] text-gray-900 placeholder:text-gray-400 focus:border-[#0E2442] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Email Address */}
              <div>
                <label className="block font-display text-[11px] font-bold uppercase tracking-wider text-[#0E2442] mb-1.5">
                  EMAIL ADDRESS <span className="text-[#DC2626]">*</span>
                </label>
                <div className="relative">
                  <Mail className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="email"
                    required
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full rounded-lg bg-[#F8FAFC] border border-gray-200 pl-10 pr-3.5 py-2.5 font-sans text-[13px] text-gray-900 placeholder:text-gray-400 focus:border-[#0E2442] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Mobile Number */}
              <div>
                <label className="block font-display text-[11px] font-bold uppercase tracking-wider text-[#0E2442] mb-1.5">
                  MOBILE NUMBER <span className="text-[#DC2626]">*</span>
                </label>
                <div className="flex items-stretch rounded-lg border border-gray-200 bg-[#F8FAFC] overflow-hidden focus-within:border-[#0E2442] focus-within:bg-white transition-colors">
                  <span className="flex items-center px-3.5 bg-[#F1F5F9] border-r border-gray-200 font-sans text-[13px] font-semibold text-gray-700 select-none">
                    +91
                  </span>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    pattern="[0-9]{10}"
                    placeholder="10-digit mobile number"
                    value={formData.mobile}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        mobile: e.target.value.replace(/\D/g, ''),
                      })
                    }
                    className="w-full bg-transparent px-3.5 py-2.5 font-sans text-[13px] text-gray-900 placeholder:text-gray-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Select State & Select City */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-display text-[11px] font-bold uppercase tracking-wider text-[#0E2442] mb-1.5">
                    SELECT STATE <span className="text-[#DC2626]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={formData.state}
                      onChange={(e) =>
                        setFormData({ ...formData, state: e.target.value })
                      }
                      className="w-full appearance-none rounded-lg bg-[#F8FAFC] border border-gray-200 px-3.5 py-2.5 pr-9 font-sans text-[13px] text-gray-800 focus:border-[#0E2442] focus:bg-white focus:outline-none transition-colors"
                    >
                      <option value="">-- Choose State --</option>
                      {INDIAN_STATES_AND_UTS.map((stateName) => (
                        <option key={stateName} value={stateName}>
                          {stateName}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  </div>
                </div>

                <div>
                  <label className="block font-display text-[11px] font-bold uppercase tracking-wider text-[#0E2442] mb-1.5">
                    SELECT CITY <span className="text-[#DC2626]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your city"
                    value={formData.city}
                    onChange={(e) =>
                      setFormData({ ...formData, city: e.target.value })
                    }
                    className="w-full rounded-lg bg-[#F8FAFC] border border-gray-200 px-3.5 py-2.5 font-sans text-[13px] text-gray-900 placeholder:text-gray-400 focus:border-[#0E2442] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Select Program & Specialization */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block font-display text-[11px] font-bold uppercase tracking-wider text-[#0E2442] mb-1.5">
                    SELECT PROGRAM <span className="text-[#DC2626]">*</span>
                  </label>
                  <div className="relative">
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
                      className="w-full appearance-none rounded-lg bg-[#F8FAFC] border border-gray-200 px-3.5 py-2.5 pr-9 font-sans text-[13px] text-gray-800 focus:border-[#0E2442] focus:bg-white focus:outline-none transition-colors"
                    >
                      {PROGRAM_OPTIONS.map((prog) => (
                        <option key={prog} value={prog}>
                          {prog}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  </div>
                </div>

                <div>
                  <label className="block font-display text-[11px] font-bold uppercase tracking-wider text-[#0E2442] mb-1.5">
                    SPECIALIZATION <span className="text-[#DC2626]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      required
                      value={formData.specialization}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          specialization: e.target.value,
                        })
                      }
                      className="w-full appearance-none rounded-lg bg-[#F8FAFC] border border-gray-200 px-3.5 py-2.5 pr-9 font-sans text-[13px] text-gray-800 focus:border-[#0E2442] focus:bg-white focus:outline-none transition-colors"
                    >
                      {(
                        PROGRAM_SPECIALIZATIONS[formData.program] ?? []
                      ).map((spec) => (
                        <option key={spec} value={spec}>
                          {spec}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  </div>
                </div>
              </div>

              {/* Captcha Verification */}
              <div>
                <label className="block font-display text-[11px] font-bold uppercase tracking-wider text-[#0E2442] mb-1.5">
                  CAPTCHA VERIFICATION <span className="text-[#DC2626]">*</span>
                </label>
                <div className="flex items-center gap-2.5">
                  {/* Strikethrough Captcha Box */}
                  <div className="relative shrink-0 select-none rounded-lg bg-[#E2E8F0] border border-gray-300 px-4 py-2 font-mono text-[14px] font-extrabold tracking-[0.28em] text-[#0E2442]">
                    <span>{captchaCode}</span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-2.5 top-1/2 -translate-y-1/2 h-[1.5px] bg-[#0E2442]/70"
                    />
                  </div>

                  {/* Refresh Button */}
                  <button
                    type="button"
                    onClick={refreshCaptcha}
                    title="Refresh Captcha"
                    aria-label="Refresh Captcha"
                    className="shrink-0 flex h-[38px] w-[38px] items-center justify-center rounded-lg border border-gray-200 bg-[#F8FAFC] text-gray-600 hover:bg-gray-100 hover:text-[#0E2442] transition-colors cursor-pointer"
                  >
                    <RotateCw className="w-4 h-4" />
                  </button>

                  {/* Captcha Input */}
                  <input
                    type="text"
                    required
                    placeholder="Enter captcha"
                    value={formData.captchaInput}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        captchaInput: e.target.value,
                      })
                    }
                    className="w-full rounded-lg bg-[#F8FAFC] border border-gray-200 px-3.5 py-2 font-sans text-[13px] text-gray-900 placeholder:text-gray-400 focus:border-[#0E2442] focus:bg-white focus:outline-none transition-colors"
                  />
                </div>
                {captchaError && (
                  <p className="mt-1 font-sans text-[11px] font-medium text-[#DC2626]">
                    {captchaError}
                  </p>
                )}
              </div>

              {/* Authorization Checkbox */}
              <label className="flex items-start gap-2.5 pt-0.5 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={formData.consent}
                  onChange={(e) =>
                    setFormData({ ...formData, consent: e.target.checked })
                  }
                  className="mt-0.5 h-4 w-4 rounded border-gray-300 text-[#DC2626] focus:ring-[#DC2626]"
                />
                <span className="font-sans text-[11.5px] leading-snug text-gray-600">
                  I authorize Rayat Bahra University to contact me via SMS / Call
                  / WhatsApp regarding RBGSET, admissions &amp; scholarship.
                </span>
              </label>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full rounded-lg bg-[#DC2626] hover:bg-[#b91c1c] py-3 font-display text-[14px] font-bold uppercase tracking-wider text-white shadow-md flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <span>SUBMIT APPLICATION</span>
                <Send className="w-4 h-4" />
              </button>

              {/* Privacy Footer */}
              <div className="flex items-center justify-center gap-1.5 pt-0.5 font-sans text-[11px] text-gray-400">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                <span>100% Privacy Protected • Official RBU Admission Portal</span>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}