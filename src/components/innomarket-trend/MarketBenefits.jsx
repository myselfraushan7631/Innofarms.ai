import { Box, Container, Typography, Grid, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const SectionContainer = styled(Box)({
  padding: '80px 0',
  backgroundColor: 'white',
});

const SectionTitle = styled(Typography)({
  fontSize: '36px',
  fontWeight: 700,
  color: '#0d47a1',
  textAlign: 'center',
  marginBottom: '60px',
});

const BenefitCard = styled(Paper)({
  padding: '30px',
  height: '100%',
  backgroundColor: '#e8f5e9',
  boxShadow: 'none',
  borderRadius: '12px',
  borderLeft: '5px solid #2e7d32',
});

const BenefitTitle = styled(Typography)({
  fontSize: '20px',
  fontWeight: 600,
  color: '#1b5e20',
  marginBottom: '12px',
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
});

const BenefitDescription = styled(Typography)({
  fontSize: '14px',
  color: '#666',
  lineHeight: 1.7,
});

const MarketBenefits = () => {
  const benefits = [
    {
      title: 'Maximize Profits',
      description:
        'Sell at the right time by understanding market cycles and price peaks',
    },
    {
      title: 'Reduce Risk',
      description:
        'Make informed decisions based on comprehensive market intelligence',
    },
    {
      title: 'Save Time',
      description:
        'Get instant insights instead of manually tracking multiple sources',
    },
    {
      title: 'Stay Competitive',
      description:
        'Access the same market intelligence as large agricultural corporations',
    },
    {
      title: 'Plan Better',
      description:
        'Use forecasts and trends to optimize your planting and harvesting schedule',
    },
    {
      title: 'Expand Markets',
      description:
        'Discover new market opportunities and export possibilities',
    },
  ];

  return (
    <SectionContainer>
      <Container maxWidth="lg">
        <SectionTitle>Benefits of INNOMarket Trend</SectionTitle>
        <Grid container spacing={3}>
          {benefits.map((benefit, index) => (
            <Grid item xs={12} md={6} key={index}>
              <BenefitCard>
                <BenefitTitle>
                  <CheckCircleIcon sx={{ color: '#2e7d32' }} />
                  {benefit.title}
                </BenefitTitle>
                <BenefitDescription>{benefit.description}</BenefitDescription>
              </BenefitCard>
            </Grid>
          ))}
        </Grid>
      </Container>
    </SectionContainer>
  );
};

export default MarketBenefits;
