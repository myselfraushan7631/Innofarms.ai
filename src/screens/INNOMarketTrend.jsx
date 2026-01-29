import { Box } from '@mui/material';
import Header from '../components/common/Header';
import Footer from '../components/common/Footer';
import MarketHero from '../components/innomarket-trend/MarketHero';
import ChallengesSection from '../components/innomarket-trend/ChallengesSection';
import WhyChooseSection from '../components/innomarket-trend/WhyChooseSection';
import MarketBenefits from '../components/innomarket-trend/MarketBenefits';

const INNOMarketTrend = () => {
  return (
    <Box>
      <Header />
      <MarketHero />
      <ChallengesSection />
      <WhyChooseSection />
      <MarketBenefits />
      <Footer />
    </Box>
  );
};

export default INNOMarketTrend;
