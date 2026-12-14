import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import HeroSection from './components/home/HeroSection';
import HighlightsStrip from './components/home/HighlightsStrip';
import Recognition from './components/home/Recognition';
import KeyHighlightMetrics from './components/home/KeyHighlightMetrics';
import Programs from './components/home/Programs';
import Pillars from './components/home/Pillars';
import AchieveBanner from './components/home/AchieveBanner';
import RbgsetTiers from './components/home/RbgsetTiers';
import JourneySteps from './components/home/JourneySteps';
import Infrastructure from './components/home/Infrastructure';
import CampusLife from './components/home/CampusLife';
import Testimonials from './components/home/Testimonials';
import Recruiters from './components/home/Recruiters';
import FaqSection from './components/home/FaqSection';
import CtaSection from './components/home/CtaSection';
import TopBar from './components/layout/TopBar';
import AnnouncementBar from './components/layout/AnnouncementBar';
import ApplyModalProvider from './components/modals/ApplyModalProvider';
import AspirationsToReality from './components/home/AspirationsToReality';

export default function HomePage() {
  return (
    <ApplyModalProvider>
      <div className="min-h-screen flex flex-col bg-white text-gray-900">
        <TopBar />
        {/* Top Sticky Header */}
        <Header />

        {/* Main Landing Content */}
        <main className="flex-1">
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
        </main>

        {/* Bottom University Footer */}
        <Footer />

        <AnnouncementBar />
      </div>
    </ApplyModalProvider>
  );
}