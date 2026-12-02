'use client';

import { useState, FormEvent } from 'react';
import Image from 'next/image';
import { RotateCw } from 'lucide-react';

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

const CAPTCHA_POOL = ['RB74X9', 'RBG202', 'UNI94K', 'EDU58M', 'RBPU27'];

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
    program: '',
    specialization: '',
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
    <section className="relative w-full overflow-hidden bg-gradient-to-r from-[#F9F9FB] via-white to-[#F7F8FA] pt-5 pb-8 lg:pt-6 lg:pb-0 border-b border-gray-100">
      {/* Light Red Watermark Text: Moved Upward Right Below the 100% Box */}
      
        <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-x-0 bottom-10 sm:bottom-12 lg:bottom-14 z-20 flex flex-col gap-3 sm:gap-4 lg:gap-5 items-start justify-end overflow-hidden max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <span className="whitespace-nowrap font-[family-name:var(--font-playfair)] italic font-semibold text-4xl sm:text-5xl lg:text-[80px] leading-[0.95] text-[#D31126]/[0.17]">
          India&apos;s Premier
        </span>
        <span className="whitespace-nowrap font-[family-name:var(--font-playfair)] italic font-semibold text-4xl sm:text-5xl lg:text-[80px] leading-[0.95] text-[#D31126]/[0.10]">
          Scholarship
        </span>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-4 items-start">
          {/* LEFT COLUMN: Headline, Copy, 50+ Crores & 100% Scholarship Card (z-30) */}
          <div className="lg:col-span-4 space-y-3 lg:pt-2 lg:pb-24 relative z-30">
            <div>
              <h1 className="font-sans text-3xl sm:text-[38px] xl:text-[42px] font-black uppercase leading-[1.04] tracking-tight text-[#111827]">
                INDIA&apos;S <br />
                LEADING <br />
                <span className="text-[#D31126]">SCHOLARSHIP</span>
              </h1>
              <p className="mt-1 font-playfair italic font-medium text-base sm:text-[18px] text-gray-800 leading-snug">
                Where Excellence Meets Opportunity
              </p>
            </div>

            <p className="font-sans text-[11px] sm:text-[11.5px] font-normal text-gray-600 leading-relaxed max-w-xs">
              Rayat Bahra University opens the door to world-class
              education, rewarding academic merit with scholarships of up to 100% and
              empowering students to build successful careers.
            </p>

            {/* Scholarships Worth ₹50+ CRORES */}
            <div className="pt-0.5">
              <p className="font-playfair italic font-medium text-base sm:text-[18px] text-gray-800 leading-snug">
                Scholarships Worth
              </p>
              <div className="inline-flex flex-col items-end">
                <div className="flex items-baseline leading-none">
                  <span className="font-sans text-lg sm:text-xl font-extrabold text-[#D31126] mr-0.5">
                    ₹
                  </span>
                  <span className="font-sans text-4xl sm:text-[60px] font-black tracking-tight text-[#D31126]">
                    50+
                  </span>
                </div>
                <span className="font-sans text-[13px] font-extrabold uppercase tracking-[0.14em] text-gray-800 mt-0.5">
                  CRORES
                </span>
              </div>
            </div>

            {/* Bottom Callout Card: EARN UP TO 100% Scholarship */}
            <div className="mt-6 sm:mt-7 rounded-xl bg-white/95 backdrop-blur-xs p-3 sm:p-3.5 shadow-md border border-gray-100 flex items-center gap-3 max-w-sm">
              <div className="shrink-0 pr-3 border-r border-gray-200 text-center">
                <span className="block font-sans text-[9px] font-extrabold uppercase tracking-wider text-gray-600">
                  EARN UP TO
                </span>
                <span className="block font-sans text-2xl sm:text-[26px] font-black text-[#D31126] leading-tight">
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

          {/* CENTER COLUMN: Student Hero Image (z-10) */}
          <div className="lg:col-span-4 flex justify-center self-start order-last lg:order-none relative z-10 lg:-mt-3">
            <div className="relative w-72 h-[380px] sm:w-80 sm:h-[440px] lg:w-[126%] lg:-mx-[13%] lg:h-[600px]">
              <Image
                src="/hero/hero-girl.webp"
                alt="Rayat Bahra University Student"
                fill
                priority
                sizes="(max-width: 1024px) 320px, 480px"
                className="object-cover object-top"
              />
            </div>
          </div>

          {/* RIGHT COLUMN: RBGSET Application Form 2027 (z-30) */}
          <div id="apply-form" className="lg:col-span-4 lg:pt-1 lg:pb-6 relative z-30">
            <div className="rounded-2xl bg-white p-4 sm:p-5 shadow-[0_10px_35px_rgba(0,0,0,0.08)] border border-gray-100">
              {/* Form Header */}
              <div className="text-center mb-3.5">
                <h2 className="font-sans text-base sm:text-[18px] font-bold uppercase tracking-tight text-gray-900 leading-snug">
                  RBGSET APPLICATION FORM{' '}
                  <span className="font-black text-[#D31126]">2027</span>
                </h2>
                <p className="font-sans text-[12px] font-semibold text-gray-500 mt-0.5">
                  Apply for RBGSET Entrance Exam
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
                    Thank you for applying for RBGSET 2027. Our admissions team will
                    contact you shortly.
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
                <form onSubmit={handleSubmit} className="space-y-2.5">
                  {/* Full Name */}
                  <div>
                    <label className="block font-display text-[10.5px] font-semibold uppercase tracking-wider text-gray-700 mb-0.5">
                      FULL NAME <span className="text-[#D31126]">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Enter Student Full Name"
                      value={formData.fullName}
                      onChange={(e) =>
                        setFormData({ ...formData, fullName: e.target.value })
                      }
                      className="w-full rounded-md bg-[#F3F4F6] border border-transparent px-3 py-1.5 font-sans text-[12px] font-normal text-gray-900 placeholder:text-gray-400 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Email Address */}
                  <div>
                    <label className="block font-display text-[10.5px] font-semibold uppercase tracking-wider text-gray-700 mb-0.5">
                      EMAIL ADDRESS <span className="text-[#D31126]">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="student@email.com"
                      value={formData.email}
                      onChange={(e) =>
                        setFormData({ ...formData, email: e.target.value })
                      }
                      className="w-full rounded-md bg-[#F3F4F6] border border-transparent px-3 py-1.5 font-sans text-[12px] font-normal text-gray-900 placeholder:text-gray-400 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
                    />
                  </div>

                  {/* Mobile Number (+91) */}
                  <div>
                    <label className="block font-display text-[10.5px] font-semibold uppercase tracking-wider text-gray-700 mb-0.5">
                      MOBILE NUMBER (+91) <span className="text-[#D31126]">*</span>
                    </label>
                    <div className="flex items-center gap-2">
                      <span className="shrink-0 rounded-md bg-[#F3F4F6] px-2.5 py-1.5 font-sans text-[12px] font-semibold text-gray-700">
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
                        className="w-full rounded-md bg-[#F3F4F6] border border-transparent px-3 py-1.5 font-sans text-[12px] font-normal text-gray-900 placeholder:text-gray-400 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Select State & Select City */}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-display text-[10.5px] font-semibold uppercase tracking-wider text-gray-700 mb-0.5">
                        SELECT STATE <span className="text-[#D31126]">*</span>
                      </label>
                      <select
                        required
                        value={formData.state}
                        onChange={(e) =>
                          setFormData({ ...formData, state: e.target.value })
                        }
                        className="w-full rounded-md bg-[#F3F4F6] border border-transparent px-2.5 py-1.5 font-sans text-[12px] font-normal text-gray-700 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
                      >
                        <option value="">Choose State</option>
                        <option value="Punjab">Punjab</option>
                        <option value="Chandigarh">Chandigarh</option>
                        <option value="Haryana">Haryana</option>
                        <option value="Himachal Pradesh">Himachal Pradesh</option>
                        <option value="Jammu & Kashmir">Jammu &amp; Kashmir</option>
                        <option value="Uttarakhand">Uttarakhand</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-display text-[10.5px] font-semibold uppercase tracking-wider text-gray-700 mb-0.5">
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
                        className="w-full rounded-md bg-[#F3F4F6] border border-transparent px-3 py-1.5 font-sans text-[12px] font-normal text-gray-900 placeholder:text-gray-400 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {/* Select Program & Specialization */}
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block font-display text-[10.5px] font-semibold uppercase tracking-wider text-gray-700 mb-0.5">
                        SELECT PROGRAM <span className="text-[#D31126]">*</span>
                      </label>
                      <select
                        required
                        value={formData.program}
                        onChange={(e) =>
                          setFormData({ ...formData, program: e.target.value })
                        }
                        className="w-full rounded-md bg-[#F3F4F6] border border-transparent px-2.5 py-1.5 font-sans text-[12px] font-normal text-gray-700 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
                      >
                        <option value="">Choose Program</option>
                        <option value="B.Tech">B.Tech</option>
                        <option value="MBA">MBA</option>
                        <option value="BBA">BBA</option>
                        <option value="BCA">BCA</option>
                        <option value="B.Pharmacy">B.Pharmacy</option>
                        <option value="B.Sc Nursing">B.Sc Nursing</option>
                        <option value="LLB">BA LLB / LLB</option>
                      </select>
                    </div>

                    <div>
                      <label className="block font-display text-[10.5px] font-semibold uppercase tracking-wider text-gray-700 mb-0.5">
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
                        className="w-full rounded-md bg-[#F3F4F6] border border-transparent px-2.5 py-1.5 font-sans text-[12px] font-normal text-gray-700 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
                      >
                        <option value="">Select Specialization</option>
                        <option value="Computer Science & Engineering">
                          Computer Science &amp; Engg.
                        </option>
                        <option value="Artificial Intelligence & ML">
                          AI &amp; Machine Learning
                        </option>
                        <option value="Finance & Marketing">
                          Finance &amp; Marketing
                        </option>
                        <option value="General">General</option>
                      </select>
                    </div>
                  </div>

                  {/* Security Captcha */}
                  <div>
                    <label className="block font-display text-[10.5px] font-semibold uppercase tracking-wider text-gray-700 mb-0.5">
                      SECURITY CAPTCHA
                    </label>
                    <div className="flex items-center gap-2">
                      <div className="shrink-0 select-none rounded-md bg-[#111827] px-3 py-1.5 text-[11px] font-mono font-bold tracking-widest text-white">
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
                        className="w-full rounded-md bg-[#F3F4F6] border border-transparent px-3 py-1.5 font-sans text-[12px] font-normal text-gray-900 placeholder:text-gray-400 focus:border-[#D31126] focus:bg-white focus:outline-none transition-colors"
                      />
                      <button
                        type="button"
                        onClick={refreshCaptcha}
                        title="Refresh Captcha"
                        className="shrink-0 rounded-md bg-[#F3F4F6] p-2 text-gray-600 hover:bg-gray-200 hover:text-gray-900 transition-colors cursor-pointer"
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
                  <label className="flex items-start gap-2 pt-0.5 cursor-pointer">
                    <input
                      type="checkbox"
                      required
                      checked={formData.consent}
                      onChange={(e) =>
                        setFormData({ ...formData, consent: e.target.checked })
                      }
                      className="mt-0.5 rounded border-gray-300 text-[#D31126] focus:ring-[#D31126]"
                    />
                    <span className="font-sans text-[9.5px] leading-tight text-gray-500">
                      I authorize Rayat Bahra University &amp; its
                      representatives to contact me with updates and notifications via
                      Email/SMS/WhatsApp/Call. This will override DND/NDNC.
                    </span>
                  </label>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full rounded-md bg-[#D31126] py-2.5 font-display text-[15px] font-bold uppercase tracking-wider text-white shadow-sm hover:bg-[#b50e20] transition-colors cursor-pointer"
                  >
                    SUBMIT APPLICATION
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