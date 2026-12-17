// 'use client';

// import { useState } from 'react';
// import Image from 'next/image';
// import Link from 'next/link';
// import { User, Menu, X, Phone } from 'lucide-react';

// interface HeaderProps {
//   onOpenSignIn?: () => void;
// }

// const MOBILE_NAV_LINKS = [
//   { label: 'Courses Offered', href: '#courses' },
//   { label: 'RBGSET Scholarships', href: '#rbgset' },
//   { label: 'Campus Life', href: '#campus-life' },
//   { label: 'Infrastructure', href: '#infrastructure' },
//   { label: 'Apply Online', href: '#apply-form' },
// ];

// export default function Header({ onOpenSignIn }: HeaderProps) {
//   const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

//   const scrollToApplyForm = () => {
//     const formEl = document.getElementById('apply-form');
//     if (formEl) {
//       formEl.scrollIntoView({ behavior: 'smooth' });
//     }
//   };

//   return (
//     <>
//       <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100">
//         <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
//           {/* Left: University Logo */}
//           <Link href="/" className="flex items-center shrink-0">
//             <div className="relative h-10 w-32 sm:h-12 sm:w-48">
//               <Image
//                 src="/home/header/logo.webp"
//                 alt="Rayat Bahra University"
//                 fill
//                 priority
//                 sizes="(max-width: 640px) 128px, 192px"
//                 className="object-contain object-left"
//               />
//             </div>
//           </Link>

//           {/* MOBILE RIGHT CONTROLS (< sm): Cream Phone Pill + Circular Hamburger */}
//           <div className="flex sm:hidden items-center gap-2 shrink-0">
//             <a
//               href="tel:+919780040777"
//               className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F5] border border-[#E6E0D6] px-3.5 py-2 font-sans text-[11.5px] font-bold text-[#14171F] shadow-2xs active:scale-95 transition-transform"
//             >
//               <Phone className="w-3.5 h-3.5 text-[#B91C1C] shrink-0" />
//               <span>+91 97800 40777</span>
//             </a>

//             <button
//               type="button"
//               onClick={() => setMobileMenuOpen((prev) => !prev)}
//               aria-label="Toggle navigation menu"
//               aria-expanded={mobileMenuOpen}
//               className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F172A] hover:bg-slate-50 transition-colors cursor-pointer"
//             >
//               {mobileMenuOpen ? (
//                 <X className="w-4 h-4" />
//               ) : (
//                 <Menu className="w-4 h-4" />
//               )}
//             </button>
//           </div>

//           {/* DESKTOP RIGHT CONTROLS (sm and above - Unchanged) */}
//           <div className="hidden sm:flex items-center gap-3.5 text-[12px] leading-none">
//             <button
//               type="button"
//               onClick={onOpenSignIn}
//               className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 font-sans text-gray-600 shadow-2xs hover:border-gray-300 hover:bg-gray-50 transition-colors cursor-pointer"
//             >
//               <User className="w-4 h-4 text-gray-500 shrink-0" />
//               <span className="font-normal">Existing User?</span>
//               <span className="font-bold text-gray-900">Sign In</span>
//             </button>

//             <button
//               type="button"
//               data-open-apply-modal
//               className="inline-flex items-center gap-2 rounded-full bg-[#E31E24] px-6 py-2.5 font-display font-bold uppercase tracking-wide text-white shadow-sm hover:bg-[#c8191e] transition-colors cursor-pointer"
//             >
//               <span className="h-2.5 w-2.5 rounded-full bg-[#34D399] shrink-0" />
//               <span>APPLY NOW 2027</span>
//             </button>
//           </div>
//         </div>

//         {/* MOBILE DROPDOWN MENU */}
//         {mobileMenuOpen && (
//           <div className="sm:hidden border-t border-gray-100 bg-white px-4 pt-3 pb-5 shadow-lg">
//             <nav className="flex flex-col divide-y divide-gray-100">
//               {MOBILE_NAV_LINKS.map((item) => (
//                 <a
//                   key={item.href}
//                   href={item.href}
//                   onClick={() => setMobileMenuOpen(false)}
//                   className="py-3 font-display text-[13px] font-semibold text-[#0F172A] hover:text-[#B91C1C] transition-colors"
//                 >
//                   {item.label}
//                 </a>
//               ))}
//             </nav>

//             {onOpenSignIn && (
//               <button
//                 type="button"
//                 onClick={() => {
//                   setMobileMenuOpen(false);
//                   onOpenSignIn();
//                 }}
//                 className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-[#F8FAFC] py-2.5 font-sans text-[12.5px] font-semibold text-[#0F172A] cursor-pointer"
//               >
//                 <User className="w-4 h-4 text-gray-500" />
//                 <span>Existing User? Sign In</span>
//               </button>
//             )}
//           </div>
//         )}
//       </header>

//       {/* RIGHT-SIDE STICKY VERTICAL "APPLY NOW" TAB (Mobile & Desktop) */}
//       <button
//         type="button"
//         onClick={scrollToApplyForm}
//         aria-label="Apply Now"
//         className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex items-center justify-center rounded-l-xl bg-[#C8161D] hover:bg-[#a81117] px-2 py-4 sm:px-2.5 sm:py-5 text-white shadow-[0_6px_20px_rgba(200,22,29,0.4)] transition-colors cursor-pointer"
//       >
//         <span className="[writing-mode:vertical-rl] rotate-180 font-display text-[11px] sm:text-[12px] font-extrabold uppercase tracking-[0.16em] leading-none">
//           APPLY NOW
//         </span>
//       </button>
//     </>
//   );
// }




'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { User, Menu, X, Phone } from 'lucide-react';

interface HeaderProps {
  onOpenSignIn?: () => void;
}

const MOBILE_NAV_LINKS = [
  { label: 'Courses Offered', href: '#courses' },
  { label: 'RBGSET Scholarships', href: '#rbgset' },
  { label: 'Campus Life', href: '#campus-life' },
  { label: 'Infrastructure', href: '#infrastructure' },
  { label: 'Apply Online', href: '#apply-form' },
];

export default function Header({ onOpenSignIn }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToApplyForm = () => {
    const formEl = document.getElementById('apply-form');
    if (formEl) {
      formEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
          {/* Left: University Logo */}
          <Link href="/" className="flex items-center shrink-0">
            <div className="relative h-10 w-32 sm:h-12 sm:w-48">
              <Image
                src="/home/header/logo.webp"
                alt="Rayat Bahra University"
                fill
                priority
                sizes="(max-width: 640px) 128px, 192px"
                className="object-contain object-left"
              />
            </div>
          </Link>

          {/* MOBILE RIGHT CONTROLS (< sm): Cream Phone Pill + Circular Hamburger */}
          <div className="flex sm:hidden items-center gap-2 shrink-0">
            <a
              href="tel:+919780040777"
              className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF8F5] border border-[#E6E0D6] px-3.5 py-2 font-sans text-[11.5px] font-bold text-[#14171F] shadow-2xs active:scale-95 transition-transform"
            >
              <Phone className="w-3.5 h-3.5 text-[#B91C1C] shrink-0" />
              <span>+91 97800 40777</span>
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0F172A] hover:bg-slate-50 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <X className="w-4 h-4" />
              ) : (
                <Menu className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* DESKTOP RIGHT CONTROLS (sm and above - Unchanged) */}
          <div className="hidden sm:flex items-center gap-3.5 text-[12px] leading-none">
            <button
              type="button"
              onClick={onOpenSignIn}
              className="inline-flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-4 py-2.5 font-sans text-gray-600 shadow-2xs hover:border-gray-300 hover:bg-gray-50 transition-colors cursor-pointer"
            >
              <User className="w-4 h-4 text-gray-500 shrink-0" />
              <span className="font-normal">Existing User?</span>
              <span className="font-bold text-gray-900">Sign In</span>
            </button>

            <button
              type="button"
              data-open-apply-modal
              className="inline-flex items-center gap-2 rounded-full bg-[#E31E24] px-6 py-2.5 font-display font-bold uppercase tracking-wide text-white shadow-sm hover:bg-[#c8191e] transition-colors cursor-pointer"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#34D399] shrink-0" />
              <span>APPLY NOW 2027</span>
            </button>
          </div>
        </div>

        {/* MOBILE DROPDOWN MENU */}
        {mobileMenuOpen && (
          <div className="sm:hidden border-t border-gray-100 bg-white px-4 pt-3 pb-5 shadow-lg">
            <nav className="flex flex-col divide-y divide-gray-100">
              {MOBILE_NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-3 font-display text-[13px] font-semibold text-[#0F172A] hover:text-[#B91C1C] transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>

            {onOpenSignIn && (
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenSignIn();
                }}
                className="mt-3 w-full inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-[#F8FAFC] py-2.5 font-sans text-[12.5px] font-semibold text-[#0F172A] cursor-pointer"
              >
                <User className="w-4 h-4 text-gray-500" />
                <span>Existing User? Sign In</span>
              </button>
            )}
          </div>
        )}
      </header>

      {/* RIGHT-SIDE STICKY VERTICAL "APPLY NOW" TAB (Matches Header Typography) */}
      <button
        type="button"
        onClick={scrollToApplyForm}
        aria-label="Apply Now"
        className="fixed right-0 top-1/2 -translate-y-1/2 z-50 flex items-center justify-center rounded-l-xl bg-[#E31E24] hover:bg-[#c8191e] px-2.5 py-4 sm:px-3 sm:py-5 text-white shadow-[0_6px_20px_rgba(227,30,36,0.35)] transition-colors cursor-pointer"
      >
        <span className="[writing-mode:vertical-rl] rotate-180 font-display text-[12px] font-bold uppercase tracking-wide leading-none">
          APPLY NOW
        </span>
      </button>
    </>
  );
}