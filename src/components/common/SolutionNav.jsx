import { Box, Container, Typography, Grid, Card, CardContent, CardActionArea } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import AgricultureIcon from '@mui/icons-material/Agriculture';
import AssessmentIcon from '@mui/icons-material/Assessment';
import CloudIcon from '@mui/icons-material/Cloud';

const SectionContainer = styled(Box)({
  padding: '80px 0',
  backgroundColor: '#f5f5f5',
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
  maxWidth: '700px',
  margin: '0 auto 60px',
});

const SolutionCard = styled(Card)({
  height: '100%',
  transition: 'all 0.3s',
  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 12px 24px rgba(0,0,0,0.15)',
  },
});

const IconWrapper = styled(Box)({
  width: '80px',
  height: '80px',
  borderRadius: '16px',
  background: 'linear-gradient(135deg, #2e7d32 0%, #66bb6a 100%)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginBottom: '24px',
});

const CardTitle = styled(Typography)({
  fontSize: '22px',
  fontWeight: 600,
  color: '#1b5e20',
  marginBottom: '12px',
});

const CardDescription = styled(Typography)({
  fontSize: '14px',
  color: '#666',
  lineHeight: 1.7,
});

const SolutionNav = () => {
  const navigate = useNavigate();

  const solutions = [
    {
      icon: <TrendingUpIcon sx={{ fontSize: 40, color: 'white' }} />,
      title: 'INNOMarket Trend',
      description:
        'Real-time market intelligence and price forecasting for agricultural commodities',
      path: '/innomarket-trend',
    },
    {
      icon: <AgricultureIcon sx={{ fontSize: 40, color: 'white' }} />,
      title: 'INNOCrops AI',
      description:
        'AI-powered crop monitoring and disease detection for optimal yields',
      path: '/innocrops-ai',
    },
    {
      icon: <AssessmentIcon sx={{ fontSize: 40, color: 'white' }} />,
      title: 'Farm Management',
      description:
        'Comprehensive farm operations management and resource optimization',
      path: '/farm-management',
    },
    {
      icon: <CloudIcon sx={{ fontSize: 40, color: 'white' }} />,
      title: 'Weather Analytics',
      description:
        'Advanced weather forecasting and climate analysis for better planning',
      path: '/weather-analytics',
    },
  ];

  return (
    <SectionContainer>
      <Container maxWidth="lg">
        <SectionTitle>Explore Our Solutions</SectionTitle>
        <SectionSubtitle>
          Discover the full range of intelligent agricultural solutions designed to
          transform your farming operations
        </SectionSubtitle>
        <Grid container spacing={4}>
          {solutions.map((solution, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <SolutionCard>
                <CardActionArea onClick={() => navigate(solution.path)}>
                  <CardContent sx={{ p: 3, textAlign: 'center' }}>
                    <IconWrapper sx={{ margin: '0 auto 24px' }}>
                      {solution.icon}
                    </IconWrapper>
                    <CardTitle>{solution.title}</CardTitle>
                    <CardDescription>{solution.description}</CardDescription>
                  </CardContent>
                </CardActionArea>
              </SolutionCard>
            </Grid>
          ))}
        </Grid>
      </Container>
    </SectionContainer>
  );
};

export default SolutionNav;
