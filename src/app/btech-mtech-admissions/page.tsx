// src/app/btech-cse/page.tsx
import type { Metadata } from 'next';

import HeroSection from '../components/btech-mtech-admissions/HeroSection';
import KeyMetricsStrip from '../components/btech-mtech-admissions/KeyMetricsStrip';
import WhyChooseUs from '../components/btech-mtech-admissions/WhyChooseUs';
import ProgramsOffered from '../components/btech-mtech-admissions/ProgramsOffered';
import Stats from '../components/btech-mtech-admissions/Stats';
import Recognition from '../components/shared/Recognition';
import Scholarships from '../components/btech-mtech-admissions/Scholarships';
import TrainingCentre from '../components/btech-mtech-admissions/TrainingCentre';
import Journey from '../components/btech-mtech-admissions/Journey';
import Alumni from '../components/btech-mtech-admissions/Alumni';
import Recruiters from '../components/shared/Recruiters';
import AdmissionsCTA from '../components/btech-mtech-admissions/AdmissionsCTA';

export const metadata: Metadata = {
  title: 'B.Tech | M.Tech Computer Science & Engineering Admissions | Rayat Bahra University',
  description:
    'Join Top Engineering University in Chandigarh. Pursue B.Tech CSE with specializations in AI & ML, Cyber Security, Data Science, and Cloud Computing. Apply now for Admissions.',
};

export default function BtechCsePage() {
  return (
    <main className="min-h-screen bg-[#FBFBFD] text-[#0E1624]">

        <HeroSection />
        <KeyMetricsStrip />
        <WhyChooseUs />
        <ProgramsOffered />
        <Stats />
        <Recognition />
        <Scholarships />
        <TrainingCentre />
        <Journey />
        <Alumni />
        <Recruiters />
        <AdmissionsCTA />
    
    </main>
  );
}