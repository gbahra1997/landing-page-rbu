'use client';

import { useState } from 'react';
import { ChevronUp, ChevronDown } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    question: 'What is the eligibility requirement for RBGSET 2027?',
    answer:
      'Candidates appearing in or having passed 10+2 examinations with a minimum of 45-50% aggregate marks (depending on chosen discipline) from any recognized educational board are eligible to sit for RBGSET 2027 for scholarship tiers up to 100%.',
  },
  {
    question: 'Are Rayat Bahra University degrees recognized nationally and abroad?',
    answer:
      'Yes. Rayat Bahra University is recognized by the University Grants Commission (UGC) and approved by premier statutory councils including BCI, PCI, INC, NCTE, DCI, and AIU, making its degrees valid for higher education and employment across India and internationally.',
  },
  {
    question: 'How can I apply for merit-based fee concessions?',
    answer:
      'You can apply directly through the online RBGSET 2027 application form on this page. Merit concessions are automatically evaluated based on your RBGSET entrance score or qualifying 10+2 / graduation aggregate marks during provisional seat allotment.',
  },
  {
    question: 'What residential facilities are provided on the campus?',
    answer:
      'The university offers separate, secure on-campus residential hostels for boys and girls with 3,000+ capacity, featuring AC and non-AC rooms, hygienic multi-cuisine dining, high-speed Wi-Fi, 24/7 security, and an on-campus medical care center.',
  },
  {
    question: 'Does the university assist with education loans?',
    answer:
      'Yes. Our dedicated Admissions & Financial Aid cell provides complete documentation support and facilitates fast-track education loans through leading nationalized and private sector banks, alongside Bihar & West Bengal Student Credit Card schemes.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleItem = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="w-full bg-white py-16 sm:py-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading & Subtitle */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] text-[#0F172A] tracking-tight leading-snug">
            <span className="font-bold">Frequently Asked</span>{' '}
            <span className="font-normal">Questions</span>
          </h2>
          <p className="mt-2.5 font-sans text-[14px] font-normal text-[#475569] leading-relaxed">
            Everything you need to know about Rayat Bahra University admissions, fees,
            hostel, and scholarships.
          </p>
        </div>

        {/* Accordion List */}
        <div className="space-y-3.5">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="rounded-xl bg-[#F5F2F0] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => toggleItem(idx)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-6 py-4 sm:px-7 sm:py-4.5 text-left cursor-pointer"
                >
                  <span className="font-display text-sm sm:text-base font-bold text-[#111827] leading-snug">
                    {item.question}
                  </span>

                  <span className="shrink-0 text-[#D31126]">
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5" />
                    ) : (
                      <ChevronDown className="w-5 h-5" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 sm:px-7 sm:pb-5 pt-0">
                    <p className="font-sans text-[12px] font-normal text-[#5C4E47] leading-relaxed">
                      {item.answer}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}