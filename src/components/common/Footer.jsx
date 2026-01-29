import { Box, Container, Typography, Link, Grid } from '@mui/material';
import { styled } from '@mui/material/styles';
import FacebookIcon from '@mui/icons-material/Facebook';
import TwitterIcon from '@mui/icons-material/Twitter';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import YouTubeIcon from '@mui/icons-material/YouTube';

const FooterContainer = styled(Box)({
  backgroundColor: '#1a1a1a',
  color: 'white',
  padding: '60px 0 20px',
  marginTop: '80px',
});

const FooterTitle = styled(Typography)({
  fontWeight: 600,
  fontSize: '16px',
  marginBottom: '20px',
  color: 'white',
});

const FooterLink = styled(Link)({
  display: 'block',
  color: '#b0b0b0',
  textDecoration: 'none',
  fontSize: '14px',
  marginBottom: '12px',
  cursor: 'pointer',
  '&:hover': {
    color: 'white',
  },
});

const SocialIcon = styled(Box)({
  display: 'inline-flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '36px',
  height: '36px',
  borderRadius: '50%',
  backgroundColor: '#2e7d32',
  color: 'white',
  marginRight: '12px',
  cursor: 'pointer',
  transition: 'background-color 0.3s',
  '&:hover': {
    backgroundColor: '#1b5e20',
  },
});

const Footer = () => {
  return (
    <FooterContainer>
      <Container maxWidth="xl">
        <Grid container spacing={4}>
          <Grid item xs={12} md={3}>
            <Typography variant="h6" sx={{ fontWeight: 700, mb: 2, color: '#2e7d32' }}>
              INNOFarms.AI
            </Typography>
            <Typography sx={{ color: '#b0b0b0', fontSize: '14px', mb: 3 }}>
              Transforming agriculture through intelligent solutions and data-driven insights.
            </Typography>
            <Box>
              <SocialIcon component="span">
                <FacebookIcon fontSize="small" />
              </SocialIcon>
              <SocialIcon component="span">
                <TwitterIcon fontSize="small" />
              </SocialIcon>
              <SocialIcon component="span">
                <LinkedInIcon fontSize="small" />
              </SocialIcon>
              <SocialIcon component="span">
                <YouTubeIcon fontSize="small" />
              </SocialIcon>
            </Box>
          </Grid>
          <Grid item xs={12} md={3}>
            <FooterTitle>Products</FooterTitle>
            <FooterLink>INNOMarket Trend</FooterLink>
            <FooterLink>INNOCrops AI</FooterLink>
            <FooterLink>INNOFarm Management</FooterLink>
            <FooterLink>Analytics Platform</FooterLink>
          </Grid>
          <Grid item xs={12} md={3}>
            <FooterTitle>Company</FooterTitle>
            <FooterLink>About Us</FooterLink>
            <FooterLink>Careers</FooterLink>
            <FooterLink>Press</FooterLink>
            <FooterLink>Partners</FooterLink>
          </Grid>
          <Grid item xs={12} md={3}>
            <FooterTitle>Support</FooterTitle>
            <FooterLink>Help Center</FooterLink>
            <FooterLink>Contact Us</FooterLink>
            <FooterLink>Privacy Policy</FooterLink>
            <FooterLink>Terms of Service</FooterLink>
          </Grid>
        </Grid>
        <Box
          sx={{
            borderTop: '1px solid #333',
            mt: 4,
            pt: 3,
            textAlign: 'center',
          }}
        >
          <Typography sx={{ color: '#b0b0b0', fontSize: '14px' }}>
            © 2024 INNOFarms.AI. All rights reserved.
          </Typography>
        </Box>
      </Container>
    </FooterContainer>
  );
};

export default Footer;
