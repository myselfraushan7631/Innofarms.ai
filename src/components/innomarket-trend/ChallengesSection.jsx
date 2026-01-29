import { Box, Container, Typography, Grid, Paper } from '@mui/material';
import { styled } from '@mui/material/styles';
import TrendingDownIcon from '@mui/icons-material/TrendingDown';
import WarningIcon from '@mui/icons-material/Warning';
import TimelineIcon from '@mui/icons-material/Timeline';

const SectionContainer = styled(Box)({
  padding: '80px 0',
  backgroundColor: 'white',
});

const SectionTitle = styled(Typography)({
  fontSize: '36px',
  fontWeight: 700,
  color: '#0d47a1',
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

const ChallengeCard = styled(Paper)({
  padding: '40px 30px',
  textAlign: 'center',
  height: '100%',
  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
  backgroundColor: '#fff3e0',
  transition: 'transform 0.3s',
  '&:hover': {
    transform: 'translateY(-4px)',
  },
});

const IconBox = styled(Box)({
  width: '80px',
  height: '80px',
  borderRadius: '50%',
  backgroundColor: '#ff5722',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  margin: '0 auto 24px',
});

const CardTitle = styled(Typography)({
  fontSize: '20px',
  fontWeight: 600,
  color: '#0d47a1',
  marginBottom: '12px',
});

const CardDescription = styled(Typography)({
  fontSize: '14px',
  color: '#666',
  lineHeight: 1.6,
});

const ChallengesSection = () => {
  const challenges = [
    {
      icon: <TrendingDownIcon sx={{ fontSize: 40, color: 'white' }} />,
      title: 'Price Volatility',
      description:
        'Unpredictable market fluctuations make it difficult to plan and optimize profits',
    },
    {
      icon: <WarningIcon sx={{ fontSize: 40, color: 'white' }} />,
      title: 'Limited Information',
      description:
        'Lack of access to real-time market data leads to missed opportunities',
    },
    {
      icon: <TimelineIcon sx={{ fontSize: 40, color: 'white' }} />,
      title: 'Complex Analysis',
      description:
        'Difficulty in interpreting market trends and making informed decisions',
    },
  ];

  return (
    <SectionContainer>
      <Container maxWidth="lg">
        <SectionTitle>Key Challenges We Solve</SectionTitle>
        <SectionSubtitle>
          Agricultural markets are complex. INNOMarket Trend simplifies the data
          and provides clear insights
        </SectionSubtitle>
        <Grid container spacing={4}>
          {challenges.map((challenge, index) => (
            <Grid item xs={12} md={4} key={index}>
              <ChallengeCard elevation={0}>
                <IconBox>{challenge.icon}</IconBox>
                <CardTitle>{challenge.title}</CardTitle>
                <CardDescription>{challenge.description}</CardDescription>
              </ChallengeCard>
            </Grid>
          ))}
        </Grid>
      </Container>
    </SectionContainer>
  );
};

export default ChallengesSection;
