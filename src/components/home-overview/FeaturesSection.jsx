import { Box, Container, Typography, Grid, Card, CardContent } from '@mui/material';
import { styled } from '@mui/material/styles';
import AgricultureIcon from '@mui/icons-material/Agriculture';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import CloudIcon from '@mui/icons-material/Cloud';
import InsightsIcon from '@mui/icons-material/Insights';

const SectionContainer = styled(Box)({
  padding: '80px 0',
  backgroundColor: 'white',
});

const SectionTitle = styled(Typography)({
  fontSize: '36px',
  fontWeight: 700,
  color: '#1b5e20',
  textAlign: 'center',
  marginBottom: '16px',
});

const SectionSubtitle = styled(Typography)({
  fontSize: '18px',
  color: '#666',
  textAlign: 'center',
  marginBottom: '60px',
  maxWidth: '800px',
  margin: '0 auto 60px',
});

const FeatureCard = styled(Card)({
  height: '100%',
  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  transition: 'all 0.3s',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
  },
});

const IconWrapper = styled(Box)({
  width: '60px',
  height: '60px',
  borderRadius: '12px',
  backgroundColor: '#e8f5e9',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: '20px',
});

const FeatureTitle = styled(Typography)({
  fontSize: '20px',
  fontWeight: 600,
  color: '#1b5e20',
  marginBottom: '12px',
});

const FeatureDescription = styled(Typography)({
  fontSize: '14px',
  color: '#666',
  lineHeight: 1.7,
});

const FeaturesSection = () => {
  const features = [
    {
      icon: <AgricultureIcon sx={{ fontSize: 32, color: '#2e7d32' }} />,
      title: 'INNOFarms.AI Platform',
      description:
        'Comprehensive agricultural management platform with real-time monitoring and analytics',
    },
    {
      icon: <TrendingUpIcon sx={{ fontSize: 32, color: '#2e7d32' }} />,
      title: 'Market Intelligence',
      description:
        'Access real-time market trends and pricing data to make informed decisions',
    },
    {
      icon: <CloudIcon sx={{ fontSize: 32, color: '#2e7d32' }} />,
      title: 'Weather Forecasting',
      description:
        'Advanced weather prediction and climate analysis for better planning',
    },
    {
      icon: <InsightsIcon sx={{ fontSize: 32, color: '#2e7d32' }} />,
      title: 'AI-Powered Insights',
      description:
        'Machine learning algorithms provide actionable insights for crop optimization',
    },
  ];

  return (
    <SectionContainer>
      <Container maxWidth="lg">
        <SectionTitle>Why Choose INNOFarms.AI?</SectionTitle>
        <SectionSubtitle>
          Our platform provides comprehensive tools and insights to help you make
          data-driven decisions for your farming operations
        </SectionSubtitle>
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <FeatureCard>
                <CardContent sx={{ p: 3 }}>
                  <IconWrapper>{feature.icon}</IconWrapper>
                  <FeatureTitle>{feature.title}</FeatureTitle>
                  <FeatureDescription>{feature.description}</FeatureDescription>
                </CardContent>
              </FeatureCard>
            </Grid>
          ))}
        </Grid>
      </Container>
    </SectionContainer>
  );
};

export default FeaturesSection;
