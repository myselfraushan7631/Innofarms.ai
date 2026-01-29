import { Box, Container, Typography, Grid, Card, CardContent } from '@mui/material';
import { styled } from '@mui/material/styles';
import ShowChartIcon from '@mui/icons-material/ShowChart';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import BarChartIcon from '@mui/icons-material/BarChart';
import NotificationsActiveIcon from '@mui/icons-material/NotificationsActive';

const SectionContainer = styled(Box)({
  padding: '80px 0',
  backgroundColor: '#f5f5f5',
});

const SectionTitle = styled(Typography)({
  fontSize: '36px',
  fontWeight: 700,
  color: '#0d47a1',
  textAlign: 'center',
  marginBottom: '60px',
});

const FeatureCard = styled(Card)({
  height: '100%',
  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  transition: 'all 0.3s',
  borderTop: '4px solid #1976d2',
  '&:hover': {
    transform: 'translateY(-4px)',
    boxShadow: '0 8px 20px rgba(0,0,0,0.15)',
  },
});

const IconWrapper = styled(Box)({
  width: '60px',
  height: '60px',
  borderRadius: '12px',
  backgroundColor: '#e3f2fd',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: '20px',
});

const FeatureTitle = styled(Typography)({
  fontSize: '20px',
  fontWeight: 600,
  color: '#0d47a1',
  marginBottom: '12px',
});

const FeatureDescription = styled(Typography)({
  fontSize: '14px',
  color: '#666',
  lineHeight: 1.7,
});

const WhyChooseSection = () => {
  const features = [
    {
      icon: <ShowChartIcon sx={{ fontSize: 32, color: '#1976d2' }} />,
      title: 'Real-Time Data',
      description:
        'Access up-to-the-minute market prices and trends across multiple commodities',
    },
    {
      icon: <AccessTimeIcon sx={{ fontSize: 32, color: '#1976d2' }} />,
      title: 'Historical Analysis',
      description:
        'Analyze years of historical data to identify patterns and predict future trends',
    },
    {
      icon: <BarChartIcon sx={{ fontSize: 32, color: '#1976d2' }} />,
      title: 'Visual Analytics',
      description:
        'Interactive charts and graphs make complex data easy to understand',
    },
    {
      icon: <NotificationsActiveIcon sx={{ fontSize: 32, color: '#1976d2' }} />,
      title: 'Price Alerts',
      description:
        'Set custom alerts for price movements and market opportunities',
    },
  ];

  return (
    <SectionContainer>
      <Container maxWidth="lg">
        <SectionTitle>Why INNOMarket Trend Stands Out</SectionTitle>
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

export default WhyChooseSection;
