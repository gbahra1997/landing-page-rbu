// src/app/page.tsx
import HeroSection from './components/home/HeroSection';
import HighlightsStrip from './components/shared/HighlightsStrip';
import Recognition from './components/shared/Recognition';
import KeyHighlightMetrics from './components/home/KeyHighlightMetrics';
import Programs from './components/home/Programs';
import Pillars from './components/shared/Pillars';
import AchieveBanner from './components/home/AchieveBanner';
import RbgsetTiers from './components/home/RbgsetTiers';
import JourneySteps from './components/home/JourneySteps';
import Infrastructure from './components/home/Infrastructure';
import CampusLife from './components/home/CampusLife';
import Testimonials from './components/home/Testimonials';
import Recruiters from './components/shared/Recruiters';
import FaqSection from './components/shared/FaqSection';
import CtaSection from './components/shared/CtaSection';
import AspirationsToReality from './components/home/AspirationsToReality';

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <HighlightsStrip />
      {/* <KeyHighlightMetrics /> */}
      <Recruiters />
      <Recognition />
      <Programs />
      <Pillars />
      <AchieveBanner />
      <RbgsetTiers />
      <AspirationsToReality />
      <JourneySteps />
      <CampusLife />
      <Infrastructure />
      <Testimonials />
      <FaqSection />
      <CtaSection />
    </>
  );
}