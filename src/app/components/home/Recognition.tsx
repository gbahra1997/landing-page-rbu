// 'use client';

// import Image from 'next/image';

// interface RecognitionItem {
//   name: string;
//   fullName: string;
//   logo: string;
// }

// const RECOGNITIONS: RecognitionItem[] = [
//   { name: 'BCI', fullName: 'Bar Council of India', logo: '/recognition/BCI.webp' },
//   { name: 'INC', fullName: 'Indian Nursing Council', logo: '/recognition/INC.webp' },
//   { name: 'NCTE', fullName: 'National Council for Teacher Education', logo: '/recognition/NCTE.webp' },
//   { name: 'PCI', fullName: 'Pharmacy Council of India', logo: '/recognition/PCI.webp' },
//   { name: 'UGC', fullName: 'University Grants Commission', logo: '/recognition/UGC.webp' },
//   { name: 'DCI', fullName: 'Dental Council of India', logo: '/recognition/DCI.webp' },
//   { name: 'AIU-1', fullName: 'Association of Indian Universities', logo: '/recognition/AIU.webp' },
// ];

// export default function Recognition() {
//   // Duplicated list for seamless continuous infinite scroll
//   const marqueeItems = [...RECOGNITIONS, ...RECOGNITIONS];

//   return (
//     <section className="w-full bg-white py-14 sm:py-16 overflow-hidden">
//       {/* Heading & Subtitle */}
//       <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center mb-10 sm:mb-12">
//         <h2 className="font-display text-3xl sm:text-4xl md:text-[34px] text-[#0F172A] tracking-tight leading-snug">
//           <span className="font-bold">Recognition</span>{' '}
//           <span className="font-normal">&amp; Regulatory Approvals</span>
//         </h2>
//         <p className="mt-3 font-sans text-[14px] font-normal text-[#475569] leading-relaxed max-w-2xl mx-auto">
//           RBU degrees carry premier statutory accreditations recognizing national bodies and
//           international equivalence organisations.
//         </p>
//       </div>

//       {/* Continuous Horizontal Marquee */}
//       <div className="relative w-full overflow-hidden">
//         <div className="animate-marquee flex items-center gap-4 sm:gap-5 px-2">
//           {marqueeItems.map((item, idx) => (
//             <div
//               key={`${item.name}-${idx}`}
//               title={item.fullName}
//               className="flex items-center justify-center w-44 h-28 sm:w-42 sm:h-25 shrink-0 rounded-2xl bg-[#F6F3F2] border border-[#EDE8E6] p-4 transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-sm"
//             >
//               <div className="relative w-32 h-20 sm:w-36 sm:h-24">
//                 <Image
//                   src={item.logo}
//                   alt={item.fullName}
//                   fill
//                   sizes="(max-width: 640px) 128px, 144px"
//                   className="object-contain"
//                 />
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }


'use client';

import Image from 'next/image';

interface RecognitionItem {
  name: string;
  fullName: string;
  logo: string;
}

const RECOGNITIONS: RecognitionItem[] = [
  { name: 'BCI', fullName: 'Bar Council of India', logo: '/recognition/BCI.webp' },
  { name: 'INC', fullName: 'Indian Nursing Council', logo: '/recognition/INC.webp' },
  { name: 'NCTE', fullName: 'National Council for Teacher Education', logo: '/recognition/NCTE.webp' },
  { name: 'PCI', fullName: 'Pharmacy Council of India', logo: '/recognition/PCI.webp' },
  { name: 'UGC', fullName: 'University Grants Commission', logo: '/recognition/UGC.webp' },
  { name: 'DCI', fullName: 'Dental Council of India', logo: '/recognition/DCI.webp' },
  { name: 'AIU-1', fullName: 'Association of Indian Universities', logo: '/recognition/AIU.webp' },
];

export default function Recognition() {
  // Duplicated list for seamless continuous infinite scroll
  const marqueeItems = [...RECOGNITIONS, ...RECOGNITIONS];

  return (
    <section className="w-full bg-white py-10 sm:py-16 overflow-hidden">
      {/* Heading & Subtitle */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center mb-7 sm:mb-12">
        <h2 className="font-display text-[26px] sm:text-4xl md:text-[34px] text-[#0F172A] tracking-tight leading-[1.2] sm:leading-snug">
          <span className="font-bold">Recognition &amp;</span>
          <br className="sm:hidden" />{' '}
          <span className="font-bold sm:font-normal">Regulatory Approvals</span>
        </h2>
        <p className="mt-2.5 sm:mt-3 font-sans text-[12.5px] sm:text-[14px] font-normal text-[#475569] leading-relaxed max-w-2xl mx-auto">
          RBU degrees carry premier statutory accreditations recognizing national bodies and
          international equivalence organisations.
        </p>
      </div>

      {/* Continuous Horizontal Marquee */}
      <div className="relative w-full overflow-hidden">
        <div className="animate-marquee flex items-center gap-4 sm:gap-5 px-4 sm:px-2">
          {marqueeItems.map((item, idx) => (
            <div
              key={`${item.name}-${idx}`}
              title={item.fullName}
              className="flex items-center justify-center w-[235px] h-[165px] sm:w-42 sm:h-25 shrink-0 rounded-2xl bg-[#F8F6F5] sm:bg-[#F6F3F2] border border-[#EDE8E6] p-5 sm:p-4 transition-transform duration-300 hover:-translate-y-0.5 hover:shadow-sm"
            >
              <div className="relative w-40 h-28 sm:w-36 sm:h-24">
                <Image
                  src={item.logo}
                  alt={item.fullName}
                  fill
                  sizes="(max-width: 640px) 160px, 144px"
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}