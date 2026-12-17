'use client';

import { useState, useEffect, type FormEvent } from 'react';
import Image from 'next/image';
import {
  RefreshCw,
  CheckCircle2,
  AlertCircle,
  ChevronDown,
} from 'lucide-react';
import {
  PROGRAM_OPTIONS,
  PROGRAM_SPECIALIZATIONS,
} from '../../data/admissionFormData';

const COUNTRY_CITIES: Record<string, string[]> = {
  Afghanistan: ['Kabul', 'Herat', 'Mazar-i-Sharif', 'Kandahar', 'Other'],
  Australia: ['Sydney', 'Melbourne', 'Brisbane', 'Perth', 'Other'],
  Bangladesh: ['Dhaka', 'Chittagong', 'Sylhet', 'Rajshahi', 'Khulna', 'Other'],
  Bhutan: ['Thimphu', 'Phuntsholing', 'Paro', 'Gelephu', 'Other'],
  Botswana: ['Gaborone', 'Francistown', 'Maun', 'Other'],
  Cameroon: ['Yaoundé', 'Douala', 'Bamenda', 'Other'],
  Canada: ['Toronto', 'Vancouver', 'Brampton', 'Surrey', 'Calgary', 'Other'],
  Egypt: ['Cairo', 'Alexandria', 'Giza', 'Other'],
  Ethiopia: ['Addis Ababa', 'Adama', 'Hawassa', 'Bahir Dar', 'Other'],
  Ghana: ['Accra', 'Kumasi', 'Tamale', 'Takoradi', 'Other'],
  'India (NRI / OCI)': [
    'Chandigarh',
    'Mohali',
    'New Delhi',
    'Mumbai',
    'Bengaluru',
    'Other',
  ],
  Indonesia: ['Jakarta', 'Surabaya', 'Bandung', 'Medan', 'Other'],
  Iran: ['Tehran', 'Mashhad', 'Isfahan', 'Shiraz', 'Other'],
  Iraq: ['Baghdad', 'Erbil', 'Basra', 'Sulaymaniyah', 'Other'],
  Kenya: ['Nairobi', 'Mombasa', 'Kisumu', 'Nakuru', 'Eldoret', 'Other'],
  Malawi: ['Lilongwe', 'Blantyre', 'Mzuzu', 'Other'],
  Malaysia: ['Kuala Lumpur', 'Johor Bahru', 'Penang', 'Other'],
  Maldives: ['Malé', 'Addu City', 'Fuvahmulah', 'Other'],
  Mauritius: ['Port Louis', 'Beau Bassin-Rose Hill', 'Curepipe', 'Other'],
  Mozambique: ['Maputo', 'Matola', 'Beira', 'Nampula', 'Other'],
  Myanmar: ['Yangon', 'Mandalay', 'Naypyidaw', 'Other'],
  Namibia: ['Windhoek', 'Walvis Bay', 'Swakopmund', 'Other'],
  Nepal: [
    'Kathmandu',
    'Pokhara',
    'Lalitpur',
    'Biratnagar',
    'Butwal',
    'Birgunj',
    'Other',
  ],
  Nigeria: [
    'Lagos',
    'Abuja',
    'Port Harcourt',
    'Kano',
    'Ibadan',
    'Kaduna',
    'Other',
  ],
  Oman: ['Muscat', 'Salalah', 'Sohar', 'Nizwa', 'Other'],
  Qatar: ['Doha', 'Al Rayyan', 'Al Wakrah', 'Other'],
  Rwanda: ['Kigali', 'Butare', 'Gisenyi', 'Other'],
  'Saudi Arabia': ['Riyadh', 'Jeddah', 'Dammam', 'Mecca', 'Other'],
  'South Africa': [
    'Johannesburg',
    'Cape Town',
    'Durban',
    'Pretoria',
    'Other',
  ],
  'South Sudan': ['Juba', 'Wau', 'Malakal', 'Other'],
  'Sri Lanka': ['Colombo', 'Kandy', 'Galle', 'Jaffna', 'Negombo', 'Other'],
  Sudan: ['Khartoum', 'Omdurman', 'Port Sudan', 'Other'],
  Tanzania: ['Dar es Salaam', 'Dodoma', 'Arusha', 'Mwanza', 'Other'],
  Thailand: ['Bangkok', 'Chiang Mai', 'Phuket', 'Other'],
  Uganda: ['Kampala', 'Entebbe', 'Gulu', 'Jinja', 'Mbarara', 'Other'],
  'United Arab Emirates': [
    'Dubai',
    'Abu Dhabi',
    'Sharjah',
    'Ajman',
    'Ras Al Khaimah',
    'Other',
  ],
  'United Kingdom': ['London', 'Birmingham', 'Manchester', 'Leeds', 'Other'],
  'United States': [
    'New York',
    'Houston',
    'Chicago',
    'San Jose',
    'Dallas',
    'Other',
  ],
  Vietnam: ['Ho Chi Minh City', 'Hanoi', 'Da Nang', 'Other'],
  Zambia: ['Lusaka', 'Kitwe', 'Ndola', 'Livingstone', 'Other'],
  Zimbabwe: ['Harare', 'Bulawayo', 'Mutare', 'Gweru', 'Other'],
  Other: ['Other'],
};

const INTERNATIONAL_COUNTRIES = Object.keys(COUNTRY_CITIES);

const COUNTRY_CODES = [
  { code: '+91', short: '+91', label: '+91 (IN)' },
  { code: '+977', short: '+977', label: '+977 (NP)' },
  { code: '+880', short: '+880', label: '+880 (BD)' },
  { code: '+975', short: '+975', label: '+975 (BT)' },
  { code: '+94', short: '+94', label: '+94 (LK)' },
  { code: '+234', short: '+234', label: '+234 (NG)' },
  { code: '+254', short: '+254', label: '+254 (KE)' },
  { code: '+256', short: '+256', label: '+256 (UG)' },
  { code: '+255', short: '+255', label: '+255 (TZ)' },
  { code: '+233', short: '+233', label: '+233 (GH)' },
  { code: '+251', short: '+251', label: '+251 (ET)' },
  { code: '+260', short: '+260', label: '+260 (ZM)' },
  { code: '+263', short: '+263', label: '+263 (ZW)' },
  { code: '+250', short: '+250', label: '+250 (RW)' },
  { code: '+265', short: '+265', label: '+265 (MW)' },
  { code: '+27', short: '+27', label: '+27 (ZA)' },
  { code: '+971', short: '+971', label: '+971 (AE)' },
  { code: '+968', short: '+968', label: '+968 (OM)' },
  { code: '+974', short: '+974', label: '+974 (QA)' },
  { code: '+966', short: '+966', label: '+966 (SA)' },
  { code: '+60', short: '+60', label: '+60 (MY)' },
  { code: '+62', short: '+62', label: '+62 (ID)' },
  { code: '+84', short: '+84', label: '+84 (VN)' },
  { code: '+44', short: '+44', label: '+44 (UK)' },
  { code: '+1', short: '+1', label: '+1 (US/CA)' },
];

function generateCaptcha(length = 6): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
}

export default function HeroSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [mobile, setMobile] = useState('');
  const [country, setCountry] = useState('');
  const [city, setCity] = useState('');
  const [program, setProgram] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [captchaCode, setCaptchaCode] = useState('RB343B');
  const [captchaInput, setCaptchaInput] = useState('');
  const [consent, setConsent] = useState(true);

  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setCaptchaCode(generateCaptcha());
  }, []);

  const availableCities = country ? COUNTRY_CITIES[country] ?? ['Other'] : [];
  const availableSpecializations = program
    ? PROGRAM_SPECIALIZATIONS[program] ?? []
    : [];

  const handleCountryChange = (selectedCountry: string) => {
    setCountry(selectedCountry);
    setCity('');
  };

  const handleProgramChange = (selectedProgram: string) => {
    setProgram(selectedProgram);
    setSpecialization('');
  };

  const handleRefreshCaptcha = () => {
    setCaptchaCode(generateCaptcha());
    setCaptchaInput('');
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!mobile.trim() || mobile.replace(/\D/g, '').length < 7) {
      setError('Please enter a valid mobile number.');
      return;
    }
    if (!country) {
      setError('Please choose your country.');
      return;
    }
    if (!city.trim()) {
      setError('Please select your city.');
      return;
    }
    if (!program) {
      setError('Please choose a program.');
      return;
    }
    if (!specialization) {
      setError('Please select a specialization.');
      return;
    }
    if (captchaInput.trim().toUpperCase() !== captchaCode) {
      setError('Invalid captcha code. Please try again.');
      handleRefreshCaptcha();
      return;
    }
    if (!consent) {
      setError('Please authorize Rayat Bahra University to contact you.');
      return;
    }

    // Replace with your API / CRM submission call
    setSubmitted(true);
  };

  const resetForm = () => {
    setSubmitted(false);
    setError(null);
    setFullName('');
    setEmail('');
    setMobile('');
    setCountry('');
    setCity('');
    setProgram('');
    setSpecialization('');
    setCaptchaInput('');
    setConsent(true);
    handleRefreshCaptcha();
  };

  return (
    <section className="relative w-full bg-[#32302E] md:bg-[#E9EDF2] md:min-h-[640px] lg:min-h-[680px] overflow-hidden md:flex md:items-center md:py-10 lg:py-12">
      {/* MOBILE TOP HERO IMAGE (< md) */}
      <div className="relative w-full h-[330px] sm:h-[400px] md:hidden overflow-hidden">
        <Image
          src="/international/hero/bg.webp"
          alt="International Students at Rayat Bahra University"
          fill
          priority
          sizes="100vw"
          className="object-cover object-[42%_18%] select-none pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#32302E] via-[#32302E]/75 to-transparent pointer-events-none"
        />
      </div>

      {/* TABLET & DESKTOP FULL-BLEED BACKGROUND IMAGE (md+) */}
      <Image
        src="/international/hero/bg.webp"
        alt="International Students at Rayat Bahra University"
        fill
        priority
        sizes="100vw"
        className="hidden md:block object-cover object-[28%_center] lg:object-center select-none pointer-events-none"
      />

      {/* CONTENT CONTAINER */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-14 sm:-mt-16 md:mt-0 pb-10 sm:pb-12 md:pb-0 flex justify-center md:justify-end">
        {/* APPLICATION FORM CARD */}
        <div
          id="apply-form"
          className="w-full max-w-[440px] md:max-w-[430px] lg:max-w-[460px] rounded-[28px] md:rounded-2xl bg-white px-5 py-6 sm:p-7 shadow-[0_20px_50px_rgba(15,23,42,0.22)] border border-gray-100 scroll-mt-24"
        >
          {/* Card Header */}
          <div className="text-center pb-4 md:pb-0 mb-4 md:mb-5 border-b border-[#ECE8DF] md:border-none">
            <h1 className="font-display text-[17px] sm:text-[18.5px] lg:text-[19px] font-extrabold tracking-tight text-[#111827] uppercase leading-snug">
              RBUSET APPLICATION FORM{' '}
              <span className="text-[#C81E24] md:text-[#E31E24]">2027</span>
            </h1>
            <p className="mt-1 font-sans text-[11.5px] sm:text-[12px] font-medium text-gray-500 md:text-gray-600">
              Apply for RBUSET Entrance &amp; Global Scholarships
            </p>
          </div>

          {submitted ? (
            <div className="py-10 px-4 text-center space-y-3">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
                <CheckCircle2 className="h-7 w-7" />
              </div>
              <h2 className="font-display text-lg font-bold text-gray-900">
                Application Submitted!
              </h2>
              <p className="font-sans text-xs sm:text-sm text-gray-600 leading-relaxed">
                Thank you,{' '}
                <span className="font-semibold text-gray-900">{fullName}</span>.
                Our International Admissions Office will contact you shortly on{' '}
                <span className="font-semibold text-gray-900">
                  {countryCode} {mobile}
                </span>{' '}
                and <span className="font-semibold text-gray-900">{email}</span>.
              </p>
              <button
                type="button"
                onClick={resetForm}
                className="mt-2 inline-flex items-center justify-center rounded-full md:rounded-lg border border-gray-200 bg-gray-50 px-5 py-2 font-display text-xs font-bold uppercase tracking-wide text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-3">
              {error && (
                <div className="flex items-start gap-2 rounded-xl md:rounded-lg border border-red-200 bg-red-50 px-3.5 py-2 text-[11.5px] text-red-700">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-[#C81E24]" />
                  <span>{error}</span>
                </div>
              )}

              {/* Full Name */}
              <div>
                <label
                  htmlFor="intl-full-name"
                  className="hidden md:block font-display text-[10px] font-bold uppercase tracking-wider text-gray-700 mb-1"
                >
                  FULL NAME <span className="text-[#E31E24]">*</span>
                </label>
                <input
                  id="intl-full-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Full Name *"
                  aria-label="Full Name"
                  className="w-full h-11 md:h-9.5 rounded-full md:rounded-lg bg-[#FAF8F4] md:bg-[#F3F4F6] border border-[#E6E1D6] md:border-transparent px-4 md:px-3 font-sans text-[12.5px] text-gray-900 placeholder:text-[#6B665E] md:placeholder:text-gray-400 focus:bg-white focus:border-[#C81E24] focus:outline-none transition-colors"
                />
              </div>

              {/* Email Address */}
              <div>
                <label
                  htmlFor="intl-email"
                  className="hidden md:block font-display text-[10px] font-bold uppercase tracking-wider text-gray-700 mb-1"
                >
                  EMAIL ADDRESS <span className="text-[#E31E24]">*</span>
                </label>
                <input
                  id="intl-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email Address *"
                  aria-label="Email Address"
                  className="w-full h-11 md:h-9.5 rounded-full md:rounded-lg bg-[#FAF8F4] md:bg-[#F3F4F6] border border-[#E6E1D6] md:border-transparent px-4 md:px-3 font-sans text-[12.5px] text-gray-900 placeholder:text-[#6B665E] md:placeholder:text-gray-400 focus:bg-white focus:border-[#C81E24] focus:outline-none transition-colors"
                />
              </div>

              {/* Mobile Number with Country Dial Code */}
              <div>
                <label
                  htmlFor="intl-mobile"
                  className="hidden md:block font-display text-[10px] font-bold uppercase tracking-wider text-gray-700 mb-1"
                >
                  MOBILE NUMBER ({countryCode}){' '}
                  <span className="text-[#E31E24]">*</span>
                </label>
                <div className="flex items-center gap-2">
                  <div className="relative shrink-0">
                    <select
                      aria-label="Country dial code"
                      value={countryCode}
                      onChange={(e) => setCountryCode(e.target.value)}
                      className="h-11 md:h-9.5 w-[78px] md:w-[92px] appearance-none rounded-full md:rounded-lg bg-[#FAF8F4] md:bg-[#F3F4F6] border border-[#E6E1D6] md:border-transparent px-3 md:px-2.5 text-center md:text-left font-sans text-[12.5px] md:text-[12px] font-semibold text-gray-800 focus:bg-white focus:border-[#C81E24] focus:outline-none transition-colors cursor-pointer"
                    >
                      {COUNTRY_CODES.map((item) => (
                        <option key={item.code} value={item.code}>
                          {item.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <input
                    id="intl-mobile"
                    type="tel"
                    inputMode="numeric"
                    value={mobile}
                    onChange={(e) =>
                      setMobile(e.target.value.replace(/[^\d\s-]/g, ''))
                    }
                    placeholder="Mobile Number *"
                    aria-label="Mobile Number"
                    className="w-full h-11 md:h-9.5 rounded-full md:rounded-lg bg-[#FAF8F4] md:bg-[#F3F4F6] border border-[#E6E1D6] md:border-transparent px-4 md:px-3 font-sans text-[12.5px] text-gray-900 placeholder:text-[#6B665E] md:placeholder:text-gray-400 focus:bg-white focus:border-[#C81E24] focus:outline-none transition-colors"
                  />
                </div>
              </div>

              {/* Country & City (2 Columns on BOTH Mobile & Desktop) */}
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label
                    htmlFor="intl-country"
                    className="hidden md:block font-display text-[10px] font-bold uppercase tracking-wider text-gray-700 mb-1"
                  >
                    SELECT COUNTRY <span className="text-[#E31E24]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="intl-country"
                      value={country}
                      onChange={(e) => handleCountryChange(e.target.value)}
                      aria-label="Choose Country"
                      className={`w-full h-11 md:h-9.5 appearance-none rounded-full md:rounded-lg bg-[#FAF8F4] md:bg-[#F3F4F6] border border-[#E6E1D6] md:border-transparent pl-3.5 md:pl-2.5 pr-8 font-sans text-[12px] focus:bg-white focus:border-[#C81E24] focus:outline-none transition-colors cursor-pointer ${
                        country
                          ? 'text-gray-900 font-medium'
                          : 'text-[#6B665E] md:text-gray-500'
                      }`}
                    >
                      <option value="">Choose Country</option>
                      {INTERNATIONAL_COUNTRIES.map((c) => (
                        <option key={c} value={c} className="text-gray-900">
                          {c}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="intl-city"
                    className="hidden md:block font-display text-[10px] font-bold uppercase tracking-wider text-gray-700 mb-1"
                  >
                    SELECT CITY <span className="text-[#E31E24]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="intl-city"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      disabled={!country}
                      aria-label="Select City"
                      className={`w-full h-11 md:h-9.5 appearance-none rounded-full md:rounded-lg bg-[#FAF8F4] md:bg-[#F3F4F6] border border-[#E6E1D6] md:border-transparent pl-3.5 md:pl-2.5 pr-8 font-sans text-[12px] focus:bg-white focus:border-[#C81E24] focus:outline-none transition-colors disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer ${
                        city
                          ? 'text-gray-900 font-medium'
                          : 'text-[#6B665E] md:text-gray-500'
                      }`}
                    >
                      <option value="">Select City</option>
                      {availableCities.map((cityItem) => (
                        <option
                          key={cityItem}
                          value={cityItem}
                          className="text-gray-900"
                        >
                          {cityItem}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Program & Specialization (2 Columns on BOTH Mobile & Desktop) */}
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label
                    htmlFor="intl-program"
                    className="hidden md:block font-display text-[10px] font-bold uppercase tracking-wider text-gray-700 mb-1"
                  >
                    SELECT PROGRAM <span className="text-[#E31E24]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="intl-program"
                      value={program}
                      onChange={(e) => handleProgramChange(e.target.value)}
                      aria-label="Choose Program"
                      className={`w-full h-11 md:h-9.5 appearance-none rounded-full md:rounded-lg bg-[#FAF8F4] md:bg-[#F3F4F6] border border-[#E6E1D6] md:border-transparent pl-3.5 md:pl-2.5 pr-8 font-sans text-[12px] focus:bg-white focus:border-[#C81E24] focus:outline-none transition-colors cursor-pointer ${
                        program
                          ? 'text-gray-900 font-medium'
                          : 'text-[#6B665E] md:text-gray-500'
                      }`}
                    >
                      <option value="">Choose Program</option>
                      {PROGRAM_OPTIONS.map((prog) => (
                        <option
                          key={prog}
                          value={prog}
                          className="text-gray-900"
                        >
                          {prog}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="intl-specialization"
                    className="hidden md:block font-display text-[10px] font-bold uppercase tracking-wider text-gray-700 mb-1"
                  >
                    SPECIALIZATION <span className="text-[#E31E24]">*</span>
                  </label>
                  <div className="relative">
                    <select
                      id="intl-specialization"
                      value={specialization}
                      onChange={(e) => setSpecialization(e.target.value)}
                      disabled={!program}
                      aria-label="Specialization"
                      className={`w-full h-11 md:h-9.5 appearance-none rounded-full md:rounded-lg bg-[#FAF8F4] md:bg-[#F3F4F6] border border-[#E6E1D6] md:border-transparent pl-3.5 md:pl-2.5 pr-8 font-sans text-[12px] focus:bg-white focus:border-[#C81E24] focus:outline-none transition-colors disabled:opacity-65 disabled:cursor-not-allowed cursor-pointer ${
                        specialization
                          ? 'text-gray-900 font-medium'
                          : 'text-[#6B665E] md:text-gray-500'
                      }`}
                    >
                      <option value="">Specialization</option>
                      {availableSpecializations.map((spec) => (
                        <option
                          key={spec}
                          value={spec}
                          className="text-gray-900"
                        >
                          {spec}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="w-3.5 h-3.5 text-gray-500 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Security Captcha */}
              <div>
                <label
                  htmlFor="intl-captcha"
                  className="hidden md:block font-display text-[10px] font-bold uppercase tracking-wider text-gray-700 mb-1"
                >
                  SECURITY CAPTCHA
                </label>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleRefreshCaptcha}
                    title="Click to refresh captcha"
                    aria-label={`Security captcha ${captchaCode}. Click to refresh`}
                    className="h-11 md:h-9.5 px-4 md:px-3.5 rounded-full md:rounded-lg bg-[#161514] md:bg-[#1E222B] text-white font-mono text-[13px] font-bold tracking-[0.18em] flex items-center justify-center select-none shrink-0 cursor-pointer hover:opacity-95 transition-opacity"
                  >
                    {captchaCode}
                  </button>

                  <input
                    id="intl-captcha"
                    type="text"
                    value={captchaInput}
                    onChange={(e) => setCaptchaInput(e.target.value)}
                    placeholder="Enter Captcha"
                    aria-label="Enter Captcha"
                    maxLength={6}
                    className="w-full h-11 md:h-9.5 rounded-full md:rounded-lg bg-[#FAF8F4] md:bg-[#F3F4F6] border border-[#E6E1D6] md:border-transparent px-4 md:px-3 font-sans text-[12px] text-gray-900 placeholder:text-[#6B665E] md:placeholder:text-gray-400 uppercase focus:bg-white focus:border-[#C81E24] focus:outline-none transition-colors"
                  />

                  <button
                    type="button"
                    onClick={handleRefreshCaptcha}
                    aria-label="Refresh captcha"
                    className="hidden md:flex h-9.5 w-9.5 shrink-0 rounded-lg bg-[#F3F4F6] hover:bg-gray-200 text-gray-600 items-center justify-center transition-colors cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Authorization Checkbox */}
              <label className="flex items-start gap-2.5 pt-0.5 cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={consent}
                  onChange={(e) => setConsent(e.target.checked)}
                  className="mt-0.5 h-4 w-4 md:h-3.5 md:w-3.5 rounded accent-[#A8141A] md:accent-[#E31E24] border-gray-300 shrink-0 cursor-pointer"
                />
                <span className="font-sans text-[11px] md:text-[10px] leading-[1.4] md:leading-[1.35] text-gray-600 md:text-gray-500">
                  <span className="md:hidden">
                    I authorize Rayat Bahra University to contact me via email,
                    SMS, or WhatsApp.
                  </span>
                  <span className="hidden md:inline">
                    I authorize Rayat Bahra University &amp; its representatives
                    to contact me with updates and notifications via
                    Email/SMS/WhatsApp/Call. This will override DND/NDNC.
                  </span>
                </span>
              </label>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full h-11.5 md:h-10.5 rounded-xl md:rounded-lg bg-[#C81E24] md:bg-[#E31E24] hover:bg-[#a8171c] active:scale-[0.99] font-display text-[13px] md:text-[12.5px] font-extrabold uppercase tracking-[0.08em] md:tracking-[0.1em] text-white shadow-sm transition-all cursor-pointer"
              >
                SUBMIT APPLICATION
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}