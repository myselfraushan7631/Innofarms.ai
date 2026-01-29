import { Box } from '@mui/material';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import HeroSection from '../components/home-overview/HeroSection';
import TrustedSection from '../components/home-overview/TrustedSection';
import FeaturesSection from '../components/home-overview/FeaturesSection';
import BenefitsSection from '../components/home-overview/BenefitsSection';
import CommunitySection from '../components/home-overview/CommunitySection';
import ContactSection from '../components/home-overview/ContactSection';

const HomeOverview = () => {
  return (
    <Box>
      <Header />
      <HeroSection />
      <TrustedSection />
      <FeaturesSection />
      <BenefitsSection />
      <CommunitySection />
      <ContactSection />
      <Footer />
    </Box>
  );
};

export default HomeOverview;
