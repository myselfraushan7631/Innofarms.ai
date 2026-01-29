import { Box, Container, Typography, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';

const HeroContainer = styled(Box)({
  position: 'relative',
  minHeight: '600px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  background: 'linear-gradient(135deg, #e8f5e9 0%, #a5d6a7 100%)',
  overflow: 'hidden',
});

const ContentBox = styled(Box)({
  textAlign: 'center',
  zIndex: 2,
  maxWidth: '800px',
  padding: '40px 20px',
});

const MainTitle = styled(Typography)({
  fontSize: '48px',
  fontWeight: 700,
  color: '#1b5e20',
  marginBottom: '20px',
  lineHeight: 1.2,
});

const SubTitle = styled(Typography)({
  fontSize: '20px',
  color: '#2e7d32',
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
  marginRight: '16px',
  '&:hover': {
    backgroundColor: '#e64a19',
  },
});

const VideoButton = styled(Button)({
  color: '#2e7d32',
  textTransform: 'none',
  fontSize: '16px',
  fontWeight: 600,
  borderRadius: '8px',
  padding: '14px 40px',
  border: '2px solid #2e7d32',
  '&:hover': {
    backgroundColor: 'rgba(46, 125, 50, 0.08)',
    borderColor: '#1b5e20',
  },
});

const HeroSection = () => {
  return (
    <HeroContainer>
      <Container maxWidth="lg">
        <ContentBox>
          <MainTitle>
            Use AI Support Services to Harvest the Right and
            Future Farming Insights
          </MainTitle>
          <SubTitle>
            Empowering farmers with intelligent data-driven solutions for sustainable
            agriculture and maximized crop yields
          </SubTitle>
          <Box>
            <CTAButton variant="contained" size="large">
              Get Started
            </CTAButton>
            <VideoButton
              variant="outlined"
              size="large"
              startIcon={<PlayCircleOutlineIcon />}
            >
              Watch Video
            </VideoButton>
          </Box>
        </ContentBox>
      </Container>
    </HeroContainer>
  );
};

export default HeroSection;
