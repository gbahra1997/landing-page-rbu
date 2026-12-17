// src/app/international/page.tsx
import type { Metadata } from 'next';
// New International-specific components
import HeroSection from '../components/international/HeroSection';
import CoursesSection from '../components/international/CoursesSection';
import InternationalStudents from '../components/international/InternationalStudents';
import CampusLife from '../components/international/CampusLife';
import AspirationsToReality from '../components/international/AspirationsToReality';
import JourneySection from '../components/international/JourneySection';
import InternationalConvocation from '../components/international/InternationalConvocation';
import VideoSection from '../components/international/VideoSection';
import TestimonialsSection from '../components/international/TestimonialsSection';

// Reused sections from landing page
import HighlightsStrip from '../components/shared/HighlightsStrip';
import Recruiters from '../components/shared/Recruiters';
import Recognition from '../components/shared/Recognition';
import Pillars from '../components/shared/Pillars';
import FaqSection from '../components/shared/FaqSection';
import CtaSection from '../components/shared/CtaSection';






export const metadata: Metadata = {
  title: 'International Admissions 2027 | Rayat Bahra University',
  description:
    'Explore international admissions, global scholarships, visa support, and campus life at Rayat Bahra University.',
};

export default function InternationalPage() {
  return (
    <>
      <HeroSection />
      <HighlightsStrip />
      <Recruiters />
      <Recognition />
      <CoursesSection />
      <InternationalStudents />
      <Pillars />
      <CampusLife />
      <AspirationsToReality />
      <JourneySection />
      <InternationalConvocation />
      {/* <VideoSection /> */}
<VideoSection
        youtubeUrl="https://www.youtube.com/watch?v=6lI3ge6N9Nw"
        durationLabel="03:23"
      />
<TestimonialsSection />

      <FaqSection />
      <CtaSection />
    </>
  );
}