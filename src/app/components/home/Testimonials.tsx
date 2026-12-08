// 'use client';

// import { useState } from 'react';
// import { ArrowLeft, ArrowRight } from 'lucide-react';
// import { Swiper, SwiperSlide } from 'swiper/react';
// import { Autoplay } from 'swiper/modules';
// import type { Swiper as SwiperType } from 'swiper';

// import 'swiper/css';

// interface TestimonialItem {
//   initials: string;
//   quote: string;
//   name: string;
//   role?: string;
// }

// const TESTIMONIALS: TestimonialItem[] = [
//   {
//     initials: 'KK',
//     quote:
//       '“I learned a lot in this university. There are so many activities that you could participate in to groom yourself. The staff is supportive. The campus life is also good. I’ve had an amazing time while studying in the university.”',
//     name: 'Kamal Kishore',
//     role: 'Software Engineer, Grazitti Interactive',
//   },
//   {
//     initials: 'MA',
//     quote:
//       '“Launching my career with an esteem firm like Rayat Bahra University wasn’t short of a dream come true and I would really like to dedicate a great part of my success to university. Rayat Bahra being a prestigious university not only provides you some of the finest education across the globe but also foster you to evolve as a true professional. It fills my heart with joy unspeakable to be associated with a university of such stature.”',
//     name: 'Mohmad Ashraf Mir',
//   },
//   {
//     initials: 'AS',
//     quote:
//       '“Rayat Bahra University has been instrumental in shaping my career in the field of business administration. The BBA program offered a perfect mix of theoretical knowledge and practical exposure. The faculty’s industry experience and the guest lectures by professionals provided us with insights into the real business world. The university’s focus on entrepreneurship and innovation encouraged me to think creatively and pursue my passion.”',
//     name: 'Abhishek Sharma',
//   },
//   {
//     initials: 'RK',
//     quote:
//       '“Choosing Rayat Bahra University for my degree in Computer Science Engineering was one of the best decisions of my life. The comprehensive curriculum, hands-on lab sessions, and strong industry mentorship gave me the confidence and skills to excel in my career.”',
//     name: 'Raman Kumar',
//   },
// ];

// // Duplicate array so Swiper's infinite loop works reliably with 3.18 visible slides
// const SLIDES = [...TESTIMONIALS, ...TESTIMONIALS];

// export default function Testimonials() {
//   const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

//   return (
//     <section className="w-full bg-[#FAF7F2] py-16 sm:py-20">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header Row with Title & Working Arrow Controls */}
//         <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-10 sm:mb-12">
//           <div className="max-w-xl">
//             <h2 className="font-display text-2xl sm:text-3xl md:text-[34px] text-[#0F172A] tracking-tight leading-snug">
//               <span className="font-bold">What Our</span>{' '}
//               <span className="font-normal">Students &amp; Alumni Say</span>
//             </h2>
//             <p className="mt-2.5 font-sans text-[14px] font-normal text-[#6B5B53] leading-relaxed">
//               Hear firsthand from our graduates and students about their academic journey,
//               mentorship, industry exposure, and campus life at Rayat Bahra University.
//             </p>
//           </div>

//           {/* Prev / Next Buttons */}
//           <div className="flex items-center gap-2.5 shrink-0 self-start sm:self-auto">
//             <button
//               type="button"
//               onClick={() => swiperInstance?.slidePrev()}
//               aria-label="Previous testimonial"
//               className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-2xs hover:border-[#D31126] hover:text-[#D31126] active:scale-95 transition-all cursor-pointer"
//             >
//               <ArrowLeft className="w-4 h-4" />
//             </button>
//             <button
//               type="button"
//               onClick={() => swiperInstance?.slideNext()}
//               aria-label="Next testimonial"
//               className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-2xs hover:border-[#D31126] hover:text-[#D31126] active:scale-95 transition-all cursor-pointer"
//             >
//               <ArrowRight className="w-4 h-4" />
//             </button>
//           </div>
//         </div>

//         {/* Stepped One-by-One Slider (3 full cards + 4th peeking, parallel to bottom strip) */}
//         <div className="overflow-hidden">
//           <Swiper
//             modules={[Autoplay]}
//             onSwiper={setSwiperInstance}
//             loop={true}
//             speed={600}
//             slidesPerGroup={1}
//             grabCursor={true}
//             autoplay={{
//               delay: 3000,
//               disableOnInteraction: false,
//               pauseOnMouseEnter: true,
//             }}
//             spaceBetween={20}
//             slidesPerView={1.15}
//             breakpoints={{
//               640: {
//                 slidesPerView: 2.15,
//                 spaceBetween: 20,
//               },
//               1024: {
//                 slidesPerView: 3.18,
//                 spaceBetween: 20,
//               },
//             }}
//           >
//             {SLIDES.map((item, idx) => (
//               <SwiperSlide key={`${item.name}-${idx}`} className="!h-auto">
//                 <article className="h-full rounded-2xl bg-white border border-gray-200/70 p-6 sm:p-7 shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between">
//                   <div>
//                     {/* Red Initials Badge */}
//                     <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E31E24] font-display text-[12px] font-bold uppercase tracking-wider text-white shadow-xs">
//                       {item.initials}
//                     </div>

//                     {/* Quote */}
//                     <p className="mt-5 font-sans text-[12px] font-normal text-[#4B5563] leading-relaxed">
//                       {item.quote}
//                     </p>
//                   </div>

//                   {/* Author Footer */}
//                   <div className="mt-8 pt-4 border-t border-gray-100">
//                     <h3 className="font-display text-sm font-bold text-[#111827]">{item.name}</h3>
//                     {item.role && (
//                       <p className="mt-0.5 font-sans text-[11px] font-normal text-gray-500">
//                         {item.role}
//                       </p>
//                     )}
//                   </div>
//                 </article>
//               </SwiperSlide>
//             ))}
//           </Swiper>
//         </div>

//         {/* Bottom Dark Navy Advantage CTA Banner */}
//         <div className="mt-10 sm:mt-12 rounded-2xl bg-[#0A0E17] px-6 py-8 sm:px-10 sm:py-10 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
//           <div className="max-w-xl">
//             <h3 className="font-display text-xl sm:text-2xl md:text-[26px] text-white leading-snug tracking-tight">
//               <span className="font-bold">Experience the</span>{' '}
//               <span className="font-normal">Rayat Bahra Advantage Today</span>
//             </h3>
//             <p className="mt-2 font-sans text-[12px] font-normal text-gray-400 leading-relaxed">
//               Join thousands of visionary leaders, engineers, entrepreneurs, and global
//               thinkers shaping the next frontier.
//             </p>
//           </div>

//           <div className="flex flex-wrap items-center gap-3 shrink-0">
//             <a
//               href="#apply-form"
//               className="rounded-lg bg-[#C8102E] px-5 py-3 font-display text-[12px] font-bold text-white shadow-sm hover:bg-[#a90d26] transition-colors"
//             >
//               Schedule a Campus Tour
//             </a>
//             <a
//               href="#courses"
//               className="rounded-lg bg-[#1F2430] border border-white/10 px-5 py-3 font-display text-[12px] font-bold text-white hover:bg-[#2A303E] transition-colors"
//             >
//               Explore Programs
//             </a>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }



'use client';

import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import type { Swiper as SwiperType } from 'swiper';

import 'swiper/css';

interface TestimonialItem {
  initials: string;
  quote: string;
  name: string;
  role?: string;
}

const TESTIMONIALS: TestimonialItem[] = [
  {
    initials: 'KK',
    quote:
      '“I learned a lot in this university. There are so many activities that you could participate in to groom yourself. The staff is supportive. The campus life is also good. I’ve had an amazing time while studying in the university.”',
    name: 'Kamal Kishore',
    role: 'Software Engineer, Grazitti Interactive',
  },
  {
    initials: 'MA',
    quote:
      '“Launching my career with an esteem firm like Rayat Bahra University wasn’t short of a dream come true and I would really like to dedicate a great part of my success to university. Rayat Bahra being a prestigious university not only provides you some of the finest education across the globe but also foster you to evolve as a true professional. It fills my heart with joy unspeakable to be associated with a university of such stature.”',
    name: 'Mohmad Ashraf Mir',
  },
  {
    initials: 'AS',
    quote:
      '“Rayat Bahra University has been instrumental in shaping my career in the field of business administration. The BBA program offered a perfect mix of theoretical knowledge and practical exposure. The faculty’s industry experience and the guest lectures by professionals provided us with insights into the real business world. The university’s focus on entrepreneurship and innovation encouraged me to think creatively and pursue my passion.”',
    name: 'Abhishek Sharma',
  },
  {
    initials: 'RK',
    quote:
      '“Choosing Rayat Bahra University for my degree in Computer Science Engineering was one of the best decisions of my life. The comprehensive curriculum, hands-on lab sessions, and strong industry mentorship gave me the confidence and skills to excel in my career.”',
    name: 'Raman Kumar',
  },
];

// Duplicate array so Swiper's infinite loop works reliably with 3.18 visible slides
const SLIDES = [...TESTIMONIALS, ...TESTIMONIALS];

export default function Testimonials() {
  const [swiperInstance, setSwiperInstance] = useState<SwiperType | null>(null);

  return (
    <section className="w-full bg-white lg:bg-[#FAF7F2] py-11 sm:py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header Row with Title & Working Arrow Controls */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-7 sm:mb-10 lg:mb-12">
          <div className="max-w-xl">
            <h2 className="font-display text-[22px] sm:text-3xl md:text-[34px] text-[#0F172A] tracking-tight leading-snug">
              <span className="font-bold">What Our</span>{' '}
              <span className="font-bold lg:font-normal">
                Students &amp; Alumni Say
              </span>
            </h2>
            <p className="mt-2 sm:mt-2.5 font-sans text-[12.5px] sm:text-[14px] font-normal text-[#475569] lg:text-[#6B5B53] leading-relaxed">
              <span className="lg:hidden">
                Hear firsthand from graduates about mentorship and campus life.
              </span>
              <span className="hidden lg:inline">
                Hear firsthand from our graduates and students about their
                academic journey, mentorship, industry exposure, and campus life
                at Rayat Bahra University.
              </span>
            </p>
          </div>

          {/* Prev / Next Buttons (Desktop Only) */}
          <div className="hidden lg:flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => swiperInstance?.slidePrev()}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-2xs hover:border-[#D31126] hover:text-[#D31126] active:scale-95 transition-all cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => swiperInstance?.slideNext()}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-2xs hover:border-[#D31126] hover:text-[#D31126] active:scale-95 transition-all cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Stepped One-by-One Slider */}
        <div className="overflow-hidden -mr-4 sm:mr-0">
          <Swiper
            modules={[Autoplay]}
            onSwiper={setSwiperInstance}
            loop={true}
            speed={600}
            slidesPerGroup={1}
            grabCursor={true}
            autoplay={{
              delay: 3000,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            spaceBetween={14}
            slidesPerView={1.18}
            breakpoints={{
              640: {
                slidesPerView: 2.15,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3.18,
                spaceBetween: 20,
              },
            }}
          >
            {SLIDES.map((item, idx) => (
              <SwiperSlide key={`${item.name}-${idx}`} className="!h-auto">
                <article className="h-full rounded-2xl bg-[#F8FAFC] lg:bg-white border border-slate-200/80 lg:border-gray-200/70 p-5 sm:p-6 lg:p-7 shadow-2xs lg:shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col justify-between">
                  <div>
                    {/* Desktop Red Initials Badge */}
                    <div className="hidden lg:inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E31E24] font-display text-[12px] font-bold uppercase tracking-wider text-white shadow-xs">
                      {item.initials}
                    </div>

                    {/* Quote */}
                    <p className="lg:mt-5 font-sans text-[12.5px] lg:text-[12px] font-normal text-[#475569] lg:text-[#4B5563] leading-relaxed">
                      {item.quote}
                    </p>
                  </div>

                  {/* Author Footer */}
                  <div className="mt-6 lg:mt-8 pt-4 border-t border-slate-200/80 lg:border-gray-100 flex items-center gap-3 lg:block">
                    {/* Mobile Red Initials Badge */}
                    <div className="lg:hidden shrink-0 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#C81E1E] font-display text-[11px] font-bold uppercase tracking-wider text-white">
                      {item.initials}
                    </div>

                    <div>
                      <h3 className="font-display text-[14px] lg:text-sm font-bold text-[#0F172A] lg:text-[#111827] leading-snug">
                        {item.name}
                      </h3>
                      {item.role && (
                        <p className="mt-0.5 font-sans text-[11px] font-normal text-[#475569] lg:text-gray-500">
                          {item.role}
                        </p>
                      )}
                    </div>
                  </div>
                </article>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Bottom Dark Navy Advantage CTA Banner (Desktop Only) */}
        <div className="hidden lg:flex mt-12 rounded-2xl bg-[#0A0E17] px-10 py-10 shadow-xl flex-row items-center justify-between gap-6">
          <div className="max-w-xl">
            <h3 className="font-display text-[26px] text-white leading-snug tracking-tight">
              <span className="font-bold">Experience the</span>{' '}
              <span className="font-normal">Rayat Bahra Advantage Today</span>
            </h3>
            <p className="mt-2 font-sans text-[12px] font-normal text-gray-400 leading-relaxed">
              Join thousands of visionary leaders, engineers, entrepreneurs, and
              global thinkers shaping the next frontier.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="#apply-form"
              className="rounded-lg bg-[#C8102E] px-5 py-3 font-display text-[12px] font-bold text-white shadow-sm hover:bg-[#a90d26] transition-colors"
            >
              Schedule a Campus Tour
            </a>
            <a
              href="#courses"
              className="rounded-lg bg-[#1F2430] border border-white/10 px-5 py-3 font-display text-[12px] font-bold text-white hover:bg-[#2A303E] transition-colors"
            >
              Explore Programs
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}