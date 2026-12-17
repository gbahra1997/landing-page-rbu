'use client';

import { useState } from 'react';
import Image from 'next/image';
import { Pause, Play } from 'lucide-react';
import { useApplyModal } from '../modals/ApplyModalProvider';

interface TestimonialItem {
  initials: string;
  quote: string;
  name: string;
  programAndCountry: string;
}

const COLUMN_ONE_TESTIMONIALS: TestimonialItem[] = [
  {
    initials: 'AA',
    quote:
      '“Rayat Bahra University opened new doors for me to explore my dreams and aspirations. The academic environment and support from the faculty members made my journey smooth and well planned in an entire new country. I am grateful for all the opportunities I got here and hope to make the best out of my life while graduating from this university.”',
    name: 'Amougou Akoa',
    programAndCountry: 'MCA, Cameroon',
  },
  {
    initials: 'AK',
    quote:
      '“I feel very fortunate that I chose Rayat Bahra University for my higher studies. The campus environment is vibrant and really cool. Students and teachers are very friendly and make the international students very comfortable inside the campus. The facilities inside the campus are really helpful for everyday needs of students staying away from home.”',
    name: 'Adefisan Kehinde',
    programAndCountry: 'M Pharmacy, Nigeria',
  },
  {
    initials: 'EB',
    quote:
      '“Being an international student here comes with lots of memorable experiences. The university conducts fests and events throughout the year that gives a platform to every student who wants to showcase their skills, talents and cultural identity. To be a part of such celebrations in a totally different country and feel welcomed is something I will forever be grateful for. Equal opportunity is given to every student to participate and be a part of organizing these events here. I myself have been a part of many events here and will carry wonderful memories and experiences with me for the rest of my life.”',
    name: 'Esoh Bezengi',
    programAndCountry: 'M.Tech CSE, Cameroon',
  },
  {
    initials: 'KC',
    quote:
      '“The infrastructural facilities in this university are exactly what I always wanted for my higher education. The labs and classrooms here are modern and well equipped. Equipment used in science laboratories are maintained well and are replaced immediately upon any damage or wear out. I like to spend most of my time in the library here which is resourceful with 1000+ books, journals, academic writings and e books. The ambience is really great with good seating facilities. The best part of the library is that it\'s open all day and all night for all seven days in a week which makes it convenient for a lot of students here.”',
    name: 'Karen Chris Mathew',
    programAndCountry: 'MBA, Tanzania',
  },
  {
    initials: 'EJ',
    quote:
      '“Rayat Bahra University is really welcoming towards international students and provides a nurturing atmosphere for diverse students to gather, learn and enjoy together. Students interact and learn so many things from each other in this place. There are plenty of opportunities to participate in celebrations, university events, sports and inter college competitions. The student community and staff inside the campus have made me feel included here. I have also made good bonds and friendships here that will be cherished for a lifetime.”',
    name: 'Elad Jack',
    programAndCountry: 'MBA, Cameroon',
  },
];

const COLUMN_TWO_TESTIMONIALS: TestimonialItem[] = [
  {
    initials: 'AO',
    quote:
      '“When I came to this University and explored its facilities, I found the hostel facility really student friendly. I felt included and knew that the coming years would be the best for me. The university kept my comfort level as a priority and I was accommodated with fellow students from my own country. Apart from that regular cleanliness in the rooms, common areas and washrooms are satisfactory. The meals provided in the hostel mess are delicious and hygienic as well. Every person in the campus is supportive and tries their best to assist the students. I have made friends with so many people in the hostel and can happily admit that I am enjoying every bit of my hostel life in this University.”',
    name: 'Aremu Odunayo Felicia',
    programAndCountry: 'M Pharmacy, Nigeria',
  },
  {
    initials: 'LK',
    quote:
      '“The Research and Innovation support provided in this university is excellent especially for students coming from different countries. The scope for research is wide and the guides are really dedicated to guide and support their scholars. I have found the environment encouraging, with good opportunities to develop research skills and work towards my academic interests. Really grateful to be a part of this institution that recognises the importance of research work.”',
    name: 'Leela Khatri',
    programAndCountry: 'BCA, Nepal',
  },
  {
    initials: 'SA',
    quote:
      '“The administrative staff, security personnels and domestic students have always been approachable and supportive whenever an international student needs assistance. Here you get to interact with lots of students coming from different backgrounds which helped me make new friendships and learn a lot about different cultures.”',
    name: 'Sheena Akonda',
    programAndCountry: 'LLM, Malawi',
  },
  {
    initials: 'CC',
    quote:
      '“The university is situated in a good location on a National Highway which makes it easier to commute from far away places as well. Almost all the public transport facilities are easily accessible from this location, so visiting nearby marketplace or cities is very much convenient.”',
    name: 'Conley Connex',
    programAndCountry: 'MCA, Malawi',
  },
  {
    initials: 'JK',
    quote:
      '“This place offers excellent campus and residential facilities for the students which is of a great help for students coming from different home countries. Student amenities like modern classrooms, library, hostels, gym facilities etc help in both academic and personal growth. The availability of everyday essentials inside the campus itself makes college life much easier, especially for students staying away from their home countries. This university has contributed significantly in making my university life and experience amazing.”',
    name: 'Jack',
    programAndCountry: 'MBA, Africa',
  },
];

const ALL_MOBILE_TESTIMONIALS: TestimonialItem[] = [
  COLUMN_ONE_TESTIMONIALS[0],
  COLUMN_TWO_TESTIMONIALS[0],
  COLUMN_ONE_TESTIMONIALS[1],
  COLUMN_TWO_TESTIMONIALS[1],
  COLUMN_ONE_TESTIMONIALS[2],
  COLUMN_TWO_TESTIMONIALS[2],
  COLUMN_ONE_TESTIMONIALS[3],
  COLUMN_TWO_TESTIMONIALS[3],
  COLUMN_ONE_TESTIMONIALS[4],
  COLUMN_TWO_TESTIMONIALS[4],
];

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="rounded-2xl bg-white border border-[#ECE8DF] p-5 sm:p-6 shadow-[0_6px_24px_rgba(15,23,42,0.03)]">
      {/* Red Monogram Avatar */}
      <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-[#D61F26] to-[#A8141A] text-white font-display text-[13px] font-bold flex items-center justify-center shadow-xs">
        {item.initials}
      </div>

      {/* Quote */}
      <p className="mt-4 font-sans text-[12.5px] sm:text-[13px] leading-[1.68] text-[#4B463F]">
        {item.quote}
      </p>

      {/* Divider + Author Footer */}
      <div className="mt-5 pt-3.5 border-t border-[#ECE8DF]">
        <div className="font-display text-[14px] font-bold text-[#111827]">
          {item.name}
        </div>
        <div className="mt-0.5 font-sans text-[11.5px] font-medium text-[#6B665E]">
          {item.programAndCountry}
        </div>
      </div>
    </article>
  );
}

export default function TestimonialsSection() {
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const { openModal } = useApplyModal();

  const shouldPause = isPaused || isHovered;

  const handleExplorePrograms = () => {
    const coursesEl = document.getElementById('courses');
    if (coursesEl) {
      coursesEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="testimonials"
      className="w-full bg-[#FAF7F2] py-12 sm:py-16 lg:py-20 overflow-hidden scroll-mt-20"
    >
      {/* Keyframes for smooth vertical up-to-down & down-to-up marquee streams */}
      <style jsx>{`
        @keyframes marqueeUp {
          0% {
            transform: translate3d(0, 0%, 0);
          }
          100% {
            transform: translate3d(0, -50%, 0);
          }
        }
        @keyframes marqueeDown {
          0% {
            transform: translate3d(0, -50%, 0);
          }
          100% {
            transform: translate3d(0, 0%, 0);
          }
        }
        .animate-marquee-up {
          animation: marqueeUp 52s linear infinite;
        }
        .animate-marquee-down {
          animation: marqueeDown 56s linear infinite;
        }
        .animate-marquee-mobile {
          animation: marqueeUp 75s linear infinite;
        }
      `}</style>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* TOP SPLIT GRID */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* LEFT COLUMN: Heading, Photo & Pause Controls */}
          <div className="lg:col-span-4 flex flex-col">
            <h2 className="font-display text-[30px] sm:text-[34px] lg:text-[36px] leading-[1.12] tracking-tight text-[#111827]">
              <span className="font-extrabold">What Our</span>{' '}
              <span className="font-light text-[#1F2937]">
                Students &amp; Alumni Say
              </span>
            </h2>

            <p className="mt-3.5 font-sans text-[12.5px] sm:text-[13px] leading-relaxed text-[#5C574F]">
              Hear firsthand from our graduates and students about their
              academic journey, mentorship, industry exposure, and campus life
              at Rayat Bahra University.
            </p>

            {/* Campus Photo */}
            <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3] rounded-2xl overflow-hidden mt-6 border border-[#E6E1D6] bg-gray-100 shadow-xs">
              <Image
                src="/international/testimonials/bg.webp"
                alt="International students at Rayat Bahra University"
                fill
                sizes="(max-width: 1024px) 100vw, 360px"
                className="object-cover object-center"
              />
            </div>

            {/* Stream Control Row */}
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2.5">
              <span className="font-sans text-[11px] text-[#7A746B]">
                Hover any card or pause to read at your own pace
              </span>

              <button
                type="button"
                onClick={() => setIsPaused((prev) => !prev)}
                aria-pressed={isPaused}
                className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-[#F5F1E8] border border-[#E2DCD0] px-3.5 py-1.5 font-sans text-[11px] font-semibold text-[#111827] shadow-2xs transition-colors cursor-pointer"
              >
                {isPaused ? (
                  <>
                    <Play className="w-3 h-3 fill-current" />
                    <span>Resume stream</span>
                  </>
                ) : (
                  <>
                    <Pause className="w-3 h-3" />
                    <span>Pause stream</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Vertical Counter-Scrolling Testimonials */}
          <div
            className="lg:col-span-8"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* MOBILE SINGLE-COLUMN VERTICAL STREAM (< md) */}
            <div className="md:hidden relative h-[480px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_6%,black_94%,transparent)]">
              <div
                style={{
                  animationPlayState: shouldPause ? 'paused' : 'running',
                }}
                className="animate-marquee-mobile flex flex-col gap-4 will-change-transform"
              >
                {[...ALL_MOBILE_TESTIMONIALS, ...ALL_MOBILE_TESTIMONIALS].map(
                  (item, idx) => (
                    <TestimonialCard key={`mobile-${item.name}-${idx}`} item={item} />
                  )
                )}
              </div>
            </div>

            {/* TABLET & DESKTOP 2-COLUMN OPPOSITE VERTICAL STREAMS (md+) */}
            <div className="hidden md:grid md:grid-cols-2 gap-5 h-[560px] lg:h-[600px] overflow-hidden [mask-image:linear-gradient(to_bottom,transparent,black_6%,black_94%,transparent)]">
              {/* Column 1: Moves Bottom -> Top (Upward) */}
              <div className="overflow-hidden">
                <div
                  style={{
                    animationPlayState: shouldPause ? 'paused' : 'running',
                  }}
                  className="animate-marquee-up flex flex-col gap-5 will-change-transform"
                >
                  {[...COLUMN_ONE_TESTIMONIALS, ...COLUMN_ONE_TESTIMONIALS].map(
                    (item, idx) => (
                      <TestimonialCard
                        key={`col1-${item.name}-${idx}`}
                        item={item}
                      />
                    )
                  )}
                </div>
              </div>

              {/* Column 2: Moves Top -> Bottom (Downward) */}
              <div className="overflow-hidden">
                <div
                  style={{
                    animationPlayState: shouldPause ? 'paused' : 'running',
                  }}
                  className="animate-marquee-down flex flex-col gap-5 will-change-transform"
                >
                  {[...COLUMN_TWO_TESTIMONIALS, ...COLUMN_TWO_TESTIMONIALS].map(
                    (item, idx) => (
                      <TestimonialCard
                        key={`col2-${item.name}-${idx}`}
                        item={item}
                      />
                    )
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* BOTTOM DARK CTA BANNER */}
        <div className="mt-10 sm:mt-12 rounded-3xl bg-[#0D121D] px-6 py-7 sm:px-9 sm:py-8 lg:px-11 lg:py-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-lg">
          <div className="max-w-xl">
            <h3 className="font-display text-[21px] sm:text-[25px] lg:text-[27px] leading-snug text-white">
              <span className="font-extrabold">Experience the</span>{' '}
              <span className="font-light text-white/95">
                Rayat Bahra Advantage Today
              </span>
            </h3>
            <p className="mt-2 font-sans text-[12px] sm:text-[13px] leading-relaxed text-[#9CA3AF]">
              Join thousands of visionary leaders, engineers, entrepreneurs, and
              global thinkers shaping the next frontier.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => openModal()}
              className="rounded-xl bg-[#D61F26] hover:bg-[#b8191f] active:scale-[0.99] px-6 py-3 font-display text-[12px] sm:text-[12.5px] font-bold text-white shadow-sm transition-all cursor-pointer text-center"
            >
              Schedule a Campus Tour
            </button>

            <button
              type="button"
              onClick={handleExplorePrograms}
              className="rounded-xl bg-[#192030] hover:bg-[#222B40] border border-white/15 px-6 py-3 font-display text-[12px] sm:text-[12.5px] font-semibold text-white transition-colors cursor-pointer text-center"
            >
              Explore Programs
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}