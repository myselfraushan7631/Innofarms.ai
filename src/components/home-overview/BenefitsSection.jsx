import { Box, Container, Typography, Grid } from '@mui/material';
import { styled } from '@mui/material/styles';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';

const SectionContainer = styled(Box)({
  padding: '80px 0',
  backgroundColor: '#f5f5f5',
});

const SectionTitle = styled(Typography)({
  fontSize: '36px',
  fontWeight: 700,
  color: '#1b5e20',
  textAlign: 'center',
  marginBottom: '60px',
});

const BenefitItem = styled(Box)({
  display: 'flex',
  alignItems: 'flex-start',
  marginBottom: '32px',
});

const BenefitTitle = styled(Typography)({
  fontSize: '18px',
  fontWeight: 600,
  color: '#1b5e20',
  marginBottom: '8px',
});

const BenefitDescription = styled(Typography)({
  fontSize: '14px',
  color: '#666',
  lineHeight: 1.7,
});

const BenefitsSection = () => {
  const leftBenefits = [
    {
      title: 'Real-Time Monitoring',
      description:
        'Track your crops and farm operations in real-time with advanced IoT sensors',
    },
    {
      title: 'Data-Driven Decisions',
      description:
        'Make informed choices based on comprehensive analytics and historical data',
    },
    {
      title: 'Increased Productivity',
      description:
        'Optimize resource allocation and improve yields with intelligent recommendations',
    },
  ];

  const rightBenefits = [
    {
      title: 'Cost Reduction',
      description:
        'Minimize waste and reduce operational costs through efficient management',
    },
    {
      title: 'Sustainable Farming',
      description:
        'Implement eco-friendly practices with environmental impact monitoring',
    },
    {
      title: '24/7 Support',
      description:
        'Access expert assistance and technical support whenever you need it',
    },
  ];

  return (
    <SectionContainer>
      <Container maxWidth="lg">
        <SectionTitle>Why Enterprises Need INNOFarms.AI</SectionTitle>
        <Grid container spacing={6}>
          <Grid item xs={12} md={6}>
            {leftBenefits.map((benefit, index) => (
              <BenefitItem key={index}>
                <CheckCircleIcon
                  sx={{ color: '#2e7d32', fontSize: 28, mr: 2, flexShrink: 0 }}
                />
                <Box>
                  <BenefitTitle>{benefit.title}</BenefitTitle>
                  <BenefitDescription>{benefit.description}</BenefitDescription>
                </Box>
              </BenefitItem>
            ))}
          </Grid>
          <Grid item xs={12} md={6}>
            {rightBenefits.map((benefit, index) => (
              <BenefitItem key={index}>
                <CheckCircleIcon
                  sx={{ color: '#ff5722', fontSize: 28, mr: 2, flexShrink: 0 }}
                />
                <Box>
                  <BenefitTitle>{benefit.title}</BenefitTitle>
                  <BenefitDescription>{benefit.description}</BenefitDescription>
                </Box>
              </BenefitItem>
            ))}
          </Grid>
        </Grid>
      </Container>
    </SectionContainer>
  );
};

export default BenefitsSection;
