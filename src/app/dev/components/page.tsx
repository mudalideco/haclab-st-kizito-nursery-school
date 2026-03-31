import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import WelcomeSection from '@/components/sections/WelcomeSection';
import ProgramsSection from '@/components/sections/ProgramsSection';
import WhyChooseSection from '@/components/sections/WhyChooseSection';
import ScheduleSection from '@/components/sections/ScheduleSection';
import FacilitiesSection from '@/components/sections/FacilitiesSection';
import TeachersSection from '@/components/sections/TeachersSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import EnrollmentSection from '@/components/sections/EnrollmentSection';
import FeesSection from '@/components/sections/FeesSection';
import EventsSection from '@/components/sections/EventsSection';
import ResourcesSection from '@/components/sections/ResourcesSection';
import FAQSection from '@/components/sections/FAQSection';
import VisitSection from '@/components/sections/VisitSection';

export default function KitchenSinkPage() {
  return (
    <>
      <Header />
      <main>
        <div className="bg-muted py-4 text-center">
          <p className="font-heading font-semibold text-foreground">🔧 Kitchen Sink — All Sections</p>
        </div>
        <HeroSection />
        <WelcomeSection />
        <ProgramsSection />
        <WhyChooseSection />
        <ScheduleSection />
        <FacilitiesSection />
        <TeachersSection />
        <TestimonialsSection />
        <EnrollmentSection />
        <FeesSection />
        <EventsSection />
        <ResourcesSection />
        <FAQSection />
        <VisitSection />
      </main>
      <Footer />
    </>
  );
}
