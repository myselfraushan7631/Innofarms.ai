import { Box, Container, Typography, Grid, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';
import VerifiedUserIcon from '@mui/icons-material/VerifiedUser';

const SectionContainer = styled(Box)({
  padding: '80px 0',
  backgroundColor: '#fafafa',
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

const FeatureCard = styled(Paper)({
  padding: '40px 30px',
  textAlign: 'center',
  height: '100%',
  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
  transition: 'transform 0.3s, box-shadow 0.3s',
  '&:hover': {
    transform: 'translateY(-8px)',
    boxShadow: '0 8px 24px rgba(0,0,0,0.12)',
  },
});

const IconBox = styled(Box)({
  width: '80px',
  height: '80px',
  borderRadius: '50%',
  backgroundColor: '#e8f5e9',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto 24px',
});

const CardTitle = styled(Typography)({
  fontSize: '20px',
  fontWeight: 600,
  color: '#1b5e20',
  marginBottom: '12px',
});

const CardDescription = styled(Typography)({
  fontSize: '14px',
  color: '#666',
  lineHeight: 1.6,
});

const TrustedSection = () => {
  const features = [
    {
      title: 'Trusted Reliable',
      description: 'Built on robust technology with proven track record in agricultural intelligence',
      icon: <VerifiedUserIcon sx={{ fontSize: 40, color: '#2e7d32' }} />,
    },
    {
      title: 'Future Ready',
      description: 'Stay ahead with cutting-edge AI and machine learning capabilities',
      icon: <VerifiedUserIcon sx={{ fontSize: 40, color: '#2e7d32' }} />,
    },
    {
      title: 'Scalable',
      description: 'Grow your operations with solutions that scale with your needs',
      icon: <VerifiedUserIcon sx={{ fontSize: 40, color: '#2e7d32' }} />,
    },
  ];

  return (
    <SectionContainer>
      <Container maxWidth="lg">
        <SectionTitle>Trusted Reliable Future Ready</SectionTitle>
        <SectionSubtitle>
          INNOFarms.AI combines reliability, innovation, and scalability to deliver
          comprehensive agricultural intelligence solutions
        </SectionSubtitle>
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} md={4} key={index}>
              <FeatureCard elevation={0}>
                <IconBox>{feature.icon}</IconBox>
                <CardTitle>{feature.title}</CardTitle>
                <CardDescription>{feature.description}</CardDescription>
              </FeatureCard>
            </Grid>
          ))}
        </Grid>
      </Container>
    </SectionContainer>
  );
};

export default TrustedSection;
