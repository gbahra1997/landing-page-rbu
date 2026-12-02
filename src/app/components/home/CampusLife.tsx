// import Image from 'next/image';

// export default function CampusLife() {
//   return (
//     <section
//       id="campus-life"
//       className="w-full bg-gradient-to-r from-[#FDF9F5] via-[#FDF5F3] to-[#FBEFF0] py-14 sm:py-20"
//     >
//       <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
//           {/* LEFT COLUMN: Stacked Script "Campus" + Bold "LIFE" & Description */}
//           <div className="lg:col-span-5 space-y-5">
//             <div className="select-none">
//               <span className="block font-serif italic font-bold text-3xl sm:text-4xl text-[#E32636] ml-7 -mb-2.5 sm:-mb-3">
//                 Campus
//               </span>
//               <h2 className="text-5xl sm:text-6xl font-black uppercase tracking-tight text-[#1E1E1E] leading-none">
//                 LIFE
//               </h2>
//             </div>

//             <p className="text-xs sm:text-[13px] text-[#374151] leading-relaxed max-w-sm">
//               Campus life at our university is a vibrant blend of learning, creativity and
//               community. From lively cultural events and sports activities to
//               collaborative study spaces and student-led clubs, every corner inspires
//               growth and connection.
//             </p>
//           </div>

//           {/* RIGHT COLUMN: Two Staggered Student Portrait Cards */}
//           <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-5 items-center">
//             {/* Image 1 (Slightly shifted down) */}
//             <div className="relative h-72 sm:h-96 w-full overflow-hidden rounded-2xl shadow-lg mt-4 sm:mt-8">
//               <Image
//                 src="/campus-life/1.webp"
//                 alt="Student enjoying campus life at Rayat Bahra Professional University"
//                 fill
//                 sizes="(max-width: 1024px) 50vw, 280px"
//                 className="object-cover object-top transition-transform duration-500 hover:scale-105"
//               />
//             </div>

//             {/* Image 2 (Slightly shifted up) */}
//             <div className="relative h-72 sm:h-96 w-full overflow-hidden rounded-2xl shadow-lg mb-4 sm:mb-8">
//               <Image
//                 src="/campus-life/2.webp"
//                 alt="Rayat Bahra Professional University student portrait"
//                 fill
//                 sizes="(max-width: 1024px) 50vw, 280px"
//                 className="object-cover object-top transition-transform duration-500 hover:scale-105"
//               />
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// }




import Image from 'next/image';

export default function CampusLife() {
  return (
    <section
      id="campus-life"
      className="w-full bg-gradient-to-r from-[#FDF9F5] via-[#FDF5F3] to-[#FBEFF0] py-14 sm:py-20"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* LEFT COLUMN: Campus Life Graphic Image & Description */}
          <div className="lg:col-span-5 space-y-5">
            <div className="relative h-24 w-48 sm:h-28 sm:w-56">
              <Image
                src="/campus-life/3.webp"
                alt="Campus Life"
                fill
                sizes="(max-width: 640px) 192px, 224px"
                className="object-contain object-left"
              />
            </div>

            <p className="font-sans text-[14px] font-normal text-[#374151] leading-relaxed max-w-sm">
              Campus life at our university is a vibrant blend of learning, creativity and
              community. From lively cultural events and sports activities to
              collaborative study spaces and student-led clubs, every corner inspires
              growth and connection.
            </p>
          </div>

          {/* RIGHT COLUMN: Two Staggered Student Portrait Cards */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-5 items-center">
            {/* Image 1 (Slightly shifted down) */}
            <div className="relative h-72 sm:h-96 w-full overflow-hidden rounded-2xl shadow-lg mt-4 sm:mt-8">
              <Image
                src="/campus-life/1.webp"
                alt="Student enjoying campus life at Rayat Bahra Professional University"
                fill
                sizes="(max-width: 1024px) 50vw, 280px"
                className="object-cover object-top transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Image 2 (Slightly shifted up) */}
            <div className="relative h-72 sm:h-96 w-full overflow-hidden rounded-2xl shadow-lg mb-4 sm:mb-8">
              <Image
                src="/campus-life/2.webp"
                alt="Rayat Bahra Professional University student portrait"
                fill
                sizes="(max-width: 1024px) 50vw, 280px"
                className="object-cover object-top transition-transform duration-500 hover:scale-105"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}