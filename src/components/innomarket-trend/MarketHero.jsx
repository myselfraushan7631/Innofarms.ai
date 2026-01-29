import { Box, Container, Typography, Button } from '@mui/material';
import { styled } from '@mui/material/styles';

const HeroContainer = styled(Box)({
  position: 'relative',
  minHeight: '500px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(135deg, #e3f2fd 0%, #90caf9 100%)',
});

const ContentBox = styled(Box)({
  textAlign: 'center',
  zIndex: 2,
  maxWidth: '900px',
  padding: '40px 20px',
});

const MainTitle = styled(Typography)({
  fontSize: '44px',
  fontWeight: 700,
  color: '#0d47a1',
  marginBottom: '20px',
  lineHeight: 1.2,
});

const SubTitle = styled(Typography)({
  fontSize: '18px',
  color: '#1565c0',
  marginBottom: '40px',
  lineHeight: 1.6,
});

const CTAButton = styled(Button)({
  backgroundColor: '#ff5722',
  color: 'white',
  textTransform: 'none',
  fontSize: '16px',
  fontWeight: 600,
  borderRadius: '8px',
  padding: '14px 40px',
  '&:hover': {
    backgroundColor: '#e64a19',
  },
});

const MarketHero = () => {
  return (
    <HeroContainer>
      <Container maxWidth="lg">
        <ContentBox>
          <MainTitle>
            Empower Your Next Moves with Real-Time
            Agricultural Market Insights
          </MainTitle>
          <SubTitle>
            Stay ahead of market trends with comprehensive data analytics, price
            forecasting, and actionable intelligence
          </SubTitle>
          <CTAButton variant="contained" size="large">
            Explore Market Trends
          </CTAButton>
        </ContentBox>
      </Container>
    </HeroContainer>
  );
};

export default MarketHero;
