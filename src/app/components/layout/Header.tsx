'use client';

import Image from 'next/image';
import Link from 'next/link';
import { User } from 'lucide-react';

interface HeaderProps {
  onOpenSignIn?: () => void;
}

export default function Header({ onOpenSignIn }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        {/* Left: University Logo */}
        <Link href="/" className="flex items-center shrink-0">
          <div className="relative h-10 w-36 sm:h-12 sm:w-48">
            <Image
              src="/header/logo.webp"
              alt="Rayat Bahra University"
              fill
              priority
              sizes="(max-width: 640px) 144px, 192px"
              className="object-contain object-left"
            />
          </div>
        </Link>

        {/* Right: Sign In & Apply Now 2027 Buttons */}
        <div className="flex items-center gap-2.5 sm:gap-3.5 text-[12px] leading-none">
          <button
            type="button"
            onClick={onOpenSignIn}
            className="inline-flex items-center gap-1.5 sm:gap-2 rounded-xl border border-gray-200 bg-white px-3.5 sm:px-4 py-2.5 font-sans text-gray-600 shadow-2xs hover:border-gray-300 hover:bg-gray-50 transition-colors cursor-pointer"
          >
            <User className="w-4 h-4 text-gray-500 shrink-0" />
            <span className="hidden sm:inline font-normal">Existing User?</span>
            <span className="font-bold text-gray-900">Sign In</span>
          </button>

          <button
            type="button"
            data-open-apply-modal
            className="inline-flex items-center gap-2 rounded-full bg-[#E31E24] px-4 sm:px-6 py-2.5 font-display font-bold uppercase tracking-wide text-white shadow-sm hover:bg-[#c8191e] transition-colors cursor-pointer"
          >
            <span className="h-2.5 w-2.5 rounded-full bg-[#34D399] shrink-0" />
            <span>APPLY NOW 2027</span>
          </button>
        </div>
      </div>
    </header>
  );
}