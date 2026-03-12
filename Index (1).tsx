import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/home/HeroSection';
import RoleSection from '@/components/home/RoleSection';
import FeaturesSection from '@/components/home/FeaturesSection';
import CTASection from '@/components/home/CTASection';
import SocialMediaSection from '@/components/home/SocialMediaSection';
import { MedicalBackground } from '@/components/layout/MedicalBackground';

const Index = () => {
  return (
    <MedicalBackground variant="public" overlay="light">
      <div className="min-h-screen">
        <Header />
        <main>
          <HeroSection />
          <RoleSection />
          <FeaturesSection />
          <CTASection />
          <SocialMediaSection />
        </main>
        <Footer />
      </div>
    </MedicalBackground>
  );
};

export default Index;
