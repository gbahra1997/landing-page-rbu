// src/app/components/thankyou/HeroSection.tsx
'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  Phone,
  Headphones,
  ArrowLeft,
  GraduationCap,
  PlaneLanding,
} from 'lucide-react';

const NEXT_STEPS = [
  {
    icon: Phone,
    title: 'Personal Counselor Callback',
    description:
      'An advisor connects with you to review your preferred degree and eligibility.',
  },
  {
    icon: GraduationCap,
    title: 'Scholarship & Offer Letter',
    description:
      'Receive merit scholarship details and your provisional admission offer letter upon document review.',
  },
  {
    icon: PlaneLanding,
    title: 'Hostel & Arrival Support',
    description:
      'Our team assists students with on-campus accommodation.',
  },
];

export default function HeroSection() {
  const router = useRouter();

  return (
    <section
      className="w-full bg-[#FAF6EE] text-[#1A1A1A] py-10 sm:py-14 lg:py-16"
      style={{ fontFamily: "'Montserrat', sans-serif" }}
    >
      <div className="w-full max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7 flex flex-col">
            <h1 className="text-[36px] sm:text-[44px] lg:text-[50px] leading-[1.12] tracking-tight text-[#1E1E1E]">
              <span className="font-extrabold">
                Thank You for Submitting Your Interest
              </span>{' '}
              <span className="font-light">
                in Rayat Bahra University, Chandigarh
              </span>
            </h1>

            <p className="mt-4 text-[16px] sm:text-[17px] font-bold text-[#B91C1C]">
              Your Global Academic Journey Begins Here
            </p>

            <p className="mt-4 text-[14.5px] sm:text-[15.5px] leading-relaxed text-[#6B6258] max-w-[540px]">
              We have received your admissions inquiry. Our dedicated Cell
              counselor will reach out within 24 hours to assist you with
              program eligibility, scholarship opportunities, and documentation.
            </p>

            {/* Campus Image (Mobile order: directly under description) */}
            <div className="mt-7 lg:hidden relative w-full aspect-[16/10] rounded-[20px] overflow-hidden shadow-sm border border-[#EAE3D5]">
              <Image
                src= '/thankyou/bg.webp'
                alt="Rayat Bahra University Campus"
                fill
                priority
                className="object-cover"
              />
            </div>

            {/* Need Immediate Assistance Card */}
            <div className="mt-7 lg:mt-9 w-full bg-white rounded-[20px] border border-[#EAE3D5] p-5 sm:p-6 shadow-[0_6px_24px_rgba(0,0,0,0.04)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-[#D91F26] text-white flex items-center justify-center shrink-0">
                  <Headphones className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#7A7267]">
                    Need Immediate Assistance?
                  </p>
                  <p className="text-[15.5px] sm:text-[16px] font-bold text-[#1A1A1A] leading-snug mt-0.5">
                    Call our Admission Query Desk directly
                  </p>
                </div>
              </div>

              <a
                href="tel:09115551418"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#F8F5EE] hover:bg-[#EFEAE0] border border-[#EAE3D5] text-[#991B1B] font-bold text-[14.5px] px-5 py-3 rounded-xl transition-colors shrink-0"
              >
                <Phone className="w-4 h-4" />
                <span>09115551418</span>
              </a>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 flex flex-row items-center gap-3 sm:gap-4">
              <button
                type="button"
                onClick={() => router.back()}
                className="flex-1 sm:flex-none inline-flex items-center justify-center gap-2 bg-[#CC1F26] hover:bg-[#B0191F] text-white font-semibold text-[14px] px-6 py-3.5 rounded-xl transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Page</span>
              </button>

              <Link
                href="/#courses"
                className="flex-1 sm:flex-none inline-flex items-center justify-center bg-[#0B1120] hover:bg-[#1E293B] text-white font-semibold text-[14px] px-6 py-3.5 rounded-xl transition-colors"
              >
                Explore Programs
              </Link>
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="lg:col-span-5 flex flex-col gap-5">
            {/* Campus Image (Desktop) */}
            <div className="hidden lg:block relative w-full aspect-[16/10] rounded-[22px] overflow-hidden shadow-md border border-[#EAE3D5]">
              <Image
                src="/thankyou/bg.webp"
                alt="Rayat Bahra University Campus"
                fill
                priority
                className="object-cover"
              />
            </div>

            {/* What Happens Next Card */}
            <div className="w-full bg-white rounded-[22px] border border-[#EAE3D5] p-6 sm:p-7 shadow-[0_6px_24px_rgba(0,0,0,0.04)]">
              <h2 className="text-[19px] sm:text-[20px] font-bold text-[#1A1A1A] mb-5">
                What Happens Next
              </h2>

              <div className="flex flex-col divide-y divide-[#F0EBE1]">
                {NEXT_STEPS.map((step, idx) => {
                  const Icon = step.icon;
                  return (
                    <div
                      key={step.title}
                      className={`flex items-start gap-4 ${
                        idx === 0
                          ? 'pb-5'
                          : idx === NEXT_STEPS.length - 1
                          ? 'pt-5'
                          : 'py-5'
                      }`}
                    >
                      <div className="w-10 h-10 rounded-full bg-[#FDECEC] text-[#B91C1C] flex items-center justify-center shrink-0 mt-0.5">
                        <Icon className="w-4.5 h-4.5" />
                      </div>
                      <div>
                        <h3 className="text-[15px] font-bold text-[#1A1A1A] leading-snug">
                          {step.title}
                        </h3>
                        <p className="mt-1 text-[13px] leading-relaxed text-[#6B6258]">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}