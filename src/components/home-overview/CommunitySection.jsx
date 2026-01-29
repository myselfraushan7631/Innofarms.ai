import { Box, Container, Typography, Grid, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';
import PeopleIcon from '@mui/icons-material/People';
import PublicIcon from '@mui/icons-material/Public';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import LocalFloristIcon from '@mui/icons-material/LocalFlorist';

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
  maxWidth: '700px',
  margin: '0 auto 60px',
});

const StatCard = styled(Paper)({
  padding: '40px 20px',
  textAlign: 'center',
  height: '100%',
  backgroundColor: '#e8f5e9',
  boxShadow: 'none',
  borderRadius: '12px',
});

const IconWrapper = styled(Box)({
  width: '70px',
  height: '70px',
  borderRadius: '50%',
  backgroundColor: 'white',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto 20px',
});

const StatNumber = styled(Typography)({
  fontSize: '40px',
  fontWeight: 700,
  color: '#1b5e20',
  marginBottom: '8px',
});

const StatLabel = styled(Typography)({
  fontSize: '16px',
  color: '#2e7d32',
  fontWeight: 500,
});

const CommunitySection = () => {
  const stats = [
    {
      icon: <PeopleIcon sx={{ fontSize: 36, color: '#2e7d32' }} />,
      number: '10,000+',
      label: 'Active Farmers',
    },
    {
      icon: <PublicIcon sx={{ fontSize: 36, color: '#2e7d32' }} />,
      number: '50+',
      label: 'Countries',
    },
    {
      icon: <TrendingUpIcon sx={{ fontSize: 36, color: '#2e7d32' }} />,
      number: '2M+',
      label: 'Hectares Managed',
    },
    {
      icon: <LocalFloristIcon sx={{ fontSize: 36, color: '#2e7d32' }} />,
      number: '30%',
      label: 'Yield Increase',
    },
  ];

  return (
    <SectionContainer>
      <Container maxWidth="lg">
        <SectionTitle>Sustainability & Community Impact</SectionTitle>
        <SectionSubtitle>
          Join thousands of farmers worldwide who are transforming agriculture
          with INNOFarms.AI
        </SectionSubtitle>
        <Grid container spacing={4}>
          {stats.map((stat, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <StatCard>
                <IconWrapper>{stat.icon}</IconWrapper>
                <StatNumber>{stat.number}</StatNumber>
                <StatLabel>{stat.label}</StatLabel>
              </StatCard>
            </Grid>
          ))}
        </Grid>
      </Container>
    </SectionContainer>
  );
};

export default CommunitySection;
