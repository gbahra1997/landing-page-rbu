// import Image from 'next/image';

// export default function Footer() {
//   return (
//        <footer className="w-full bg-[#111111] text-white pt-16 pb-20 sm:pt-20 sm:pb-20">
//       <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Top Row: Left Logo + Right Institutional Description & Address */}
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
//           {/* Left Logo */}
//           <div className="lg:col-span-4">
//             <div className="relative h-24 w-48 sm:h-28 sm:w-52">
//               <Image
//                 src="/footer/logo-white.webp"
//                 alt="Rayat Bahra University"
//                 fill
//                 sizes="208px"
//                 className="object-contain object-left"
//               />
//             </div>
//           </div>

//           {/* Right Content */}
//           <div className="lg:col-span-8 max-w-2xl space-y-6">
//             <p className="font-sans text-[14px] font-normal text-gray-200 leading-relaxed">
//               Rayat Bahra Group Of Universities And Institutions Has Emerged As A
//               Premier Destination Of Professional Education In North India. The Group Is
//               Proud Of Its Experienced Faculty, Energetic Students, High Achieving
//               Academic Environment.
//             </p>

//             <div className="space-y-2 pt-1">
//               <h3 className="font-display text-sm sm:text-base font-bold text-white">
//                 Rayat Bahra University RBU - Chandigarh
//               </h3>

//               <div className="flex items-start gap-2 font-sans text-[12px] text-gray-300 leading-relaxed">
//                 {/* Red Map Pin Icon */}
//                 <svg
//                   className="w-4 h-4 text-[#E31E24] shrink-0 mt-0.5"
//                   viewBox="0 0 24 24"
//                   fill="currentColor"
//                 >
//                   <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
//                 </svg>

//                 <p>
//                   <span className="font-semibold text-white">
//                     Ropar NH 205, Greater Mohali,
//                   </span>
//                   <span className="font-normal text-gray-300">
//                     {' '}Punjab, <br />
//                     INDIA - 140103
//                   </span>
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Copyright Row */}
//         <div className="mt-16 sm:mt-20">
//           <p className="font-sans text-[12px] font-normal text-gray-400">
//             Copyright © 2027 All Rights Reserved by Rayat Bahra University
//           </p>
//         </div>
//       </div>
//     </footer>
//   );
// }




import Image from 'next/image';

export default function Footer() {
  return (
    <footer className="w-full bg-[#111111] text-white pt-10 pb-24 lg:pt-20 lg:pb-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Left Logo + Right Institutional Description & Address */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-start">
          {/* Left Logo */}
          <div className="lg:col-span-4">
            <div className="relative h-11 w-32 sm:h-14 sm:w-40 lg:h-28 lg:w-52">
              <Image
                src="/footer/logo-white.webp"
                alt="Rayat Bahra University"
                fill
                sizes="(max-width: 1024px) 160px, 208px"
                className="object-contain object-left"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="lg:col-span-8 max-w-2xl space-y-5 lg:space-y-6">
            <p className="font-sans text-[12.5px] lg:text-[14px] font-normal text-gray-300 lg:text-gray-200 leading-relaxed">
              <span className="lg:hidden">
                Rayat Bahra Group of Universities &amp; Institutions has emerged as
                a premier destination of professional education in North India.
              </span>
              <span className="hidden lg:inline">
                Rayat Bahra Group Of Universities And Institutions Has Emerged As A
                Premier Destination Of Professional Education In North India. The Group Is
                Proud Of Its Experienced Faculty, Energetic Students, High Achieving
                Academic Environment.
              </span>
            </p>

            {/* Mobile Address Block */}
            <div className="lg:hidden space-y-1 pt-0.5">
              <h3 className="font-display text-[13px] font-semibold text-white">
                Rayat Bahra University RBU — Chandigarh
              </h3>
              <p className="font-sans text-[12px] font-normal text-gray-400 leading-relaxed">
                V.P.O Sahauran, Kharar-Morinda <br />
                Highway, Punjab, India — 140104
              </p>
            </div>

            {/* Desktop Address Block (Unchanged) */}
            <div className="hidden lg:block space-y-2 pt-1">
              <h3 className="font-display text-base font-bold text-white">
                Rayat Bahra University RBU - Chandigarh
              </h3>

              <div className="flex items-start gap-2 font-sans text-[12px] text-gray-300 leading-relaxed">
                {/* Red Map Pin Icon */}
                <svg
                  className="w-4 h-4 text-[#E31E24] shrink-0 mt-0.5"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                </svg>

                <p>
                  <span className="font-semibold text-white">
                    Ropar NH 205, Greater Mohali,
                  </span>
                  <span className="font-normal text-gray-300">
                    {' '}Punjab, <br />
                    INDIA - 140103
                  </span>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-7 pt-6 border-t border-white/15 lg:mt-20 lg:pt-0 lg:border-none">
          <p className="font-sans text-[11.5px] lg:text-[12px] font-normal text-gray-400">
            <span className="lg:hidden">
              Copyright © 2026 All Rights Reserved by Rayat Bahra University
            </span>
            <span className="hidden lg:inline">
              Copyright © 2027 All Rights Reserved by Rayat Bahra University
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}