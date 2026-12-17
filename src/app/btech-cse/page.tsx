// src/app/btech-cse/page.tsx
import type { Metadata } from 'next';

import HeroSection from '../components/btech-cse/HeroSection';
import KeyMetricsStrip from '../components/btech-cse/KeyMetricsStrip';
import WhyChooseUs from '../components/btech-cse/WhyChooseUs';
import ProgramsOffered from '../components/btech-cse/ProgramsOffered';
import Stats from '../components/btech-cse/Stats';
import Recognition from '../components/shared/Recognition';
import Scholarships from '../components/btech-cse/Scholarships';
import TrainingCentre from '../components/btech-cse/TrainingCentre';
import Journey from '../components/btech-cse/Journey';
import Alumni from '../components/btech-cse/Alumni';
import Recruiters from '../components/shared/Recruiters';
import AdmissionsCTA from '../components/btech-cse/AdmissionsCTA';

export const metadata: Metadata = {
  title: 'B.Tech Computer Science & Engineering Admissions | Rayat Bahra University',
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