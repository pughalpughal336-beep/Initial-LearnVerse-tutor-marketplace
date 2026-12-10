import Hero from '@/components/home/Hero';
import TrustIndicators from '@/components/home/TrustIndicators';
import SubjectsGrid from '@/components/home/SubjectsGrid';
import LearningGoals from '@/components/home/LearningGoals';
import FeaturedTutors from '@/components/home/FeaturedTutors';
import HowItWorks from '@/components/home/HowItWorks';
import WhyLearnverse from '@/components/home/WhyLearnverse';
import LearningAdventure from '@/components/home/LearningAdventure';
import Testimonials from '@/components/home/Testimonials';
import BecomeTutorCta from '@/components/home/BecomeTutorCta';
import Faq from '@/components/home/Faq';
import FinalCta from '@/components/home/FinalCta';

export default function Home() {
  return (
    <>
      <Hero />
      <TrustIndicators />
      <SubjectsGrid />
      <LearningGoals />
      <FeaturedTutors />
      <HowItWorks />
      <WhyLearnverse />
      <LearningAdventure />
      <Testimonials />
      <BecomeTutorCta />
      <Faq />
      <FinalCta />
    </>
  );
}
