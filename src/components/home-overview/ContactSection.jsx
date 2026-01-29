import { Box, Container, Typography, Grid, TextField, Button } from '@mui/material';
import { styled } from '@mui/material/styles';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';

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

const FormContainer = styled(Box)({
  backgroundColor: 'white',
  padding: '40px',
  borderRadius: '12px',
  boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
});

const ContactInfoBox = styled(Box)({
  padding: '40px',
});

const ContactItem = styled(Box)({
  display: 'flex',
  alignItems: 'center',
  marginBottom: '32px',
});

const ContactIconWrapper = styled(Box)({
  width: '50px',
  height: '50px',
  borderRadius: '50%',
  backgroundColor: '#e8f5e9',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  marginRight: '20px',
  flexShrink: 0,
});

const ContactText = styled(Box)({});

const ContactLabel = styled(Typography)({
  fontSize: '14px',
  color: '#666',
  marginBottom: '4px',
});

const ContactValue = styled(Typography)({
  fontSize: '16px',
  color: '#1b5e20',
  fontWeight: 600,
});

const SubmitButton = styled(Button)({
  backgroundColor: '#2e7d32',
  color: 'white',
  textTransform: 'none',
  fontSize: '16px',
  fontWeight: 600,
  borderRadius: '8px',
  padding: '12px 40px',
  marginTop: '20px',
  '&:hover': {
    backgroundColor: '#1b5e20',
  },
});

const ContactSection = () => {
  return (
    <SectionContainer>
      <Container maxWidth="lg">
        <SectionTitle>Connect with INNOFarms.AI</SectionTitle>
        <SectionSubtitle>
          Get in touch with our team to learn more about how we can help transform
          your agricultural operations
        </SectionSubtitle>
        <Grid container spacing={4}>
          <Grid item xs={12} md={7}>
            <FormContainer>
              <Typography variant="h6" sx={{ mb: 3, fontWeight: 600, color: '#1b5e20' }}>
                Send us a message
              </Typography>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="First Name" variant="outlined" />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField fullWidth label="Last Name" variant="outlined" />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth label="Email Address" variant="outlined" type="email" />
                </Grid>
                <Grid item xs={12}>
                  <TextField fullWidth label="Phone Number" variant="outlined" />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Message"
                    variant="outlined"
                    multiline
                    rows={4}
                  />
                </Grid>
                <Grid item xs={12}>
                  <SubmitButton fullWidth>Send Message</SubmitButton>
                </Grid>
              </Grid>
            </FormContainer>
          </Grid>
          <Grid item xs={12} md={5}>
            <ContactInfoBox>
              <Typography variant="h6" sx={{ mb: 4, fontWeight: 600, color: '#1b5e20' }}>
                Contact Information
              </Typography>
              <ContactItem>
                <ContactIconWrapper>
                  <EmailIcon sx={{ color: '#2e7d32' }} />
                </ContactIconWrapper>
                <ContactText>
                  <ContactLabel>Email</ContactLabel>
                  <ContactValue>contact@innofarms.ai</ContactValue>
                </ContactText>
              </ContactItem>
              <ContactItem>
                <ContactIconWrapper>
                  <PhoneIcon sx={{ color: '#2e7d32' }} />
                </ContactIconWrapper>
                <ContactText>
                  <ContactLabel>Phone</ContactLabel>
                  <ContactValue>+1 (555) 123-4567</ContactValue>
                </ContactText>
              </ContactItem>
              <ContactItem>
                <ContactIconWrapper>
                  <LocationOnIcon sx={{ color: '#2e7d32' }} />
                </ContactIconWrapper>
                <ContactText>
                  <ContactLabel>Address</ContactLabel>
                  <ContactValue>123 Agriculture Tech Park</ContactValue>
                </ContactText>
              </ContactItem>
            </ContactInfoBox>
          </Grid>
        </Grid>
      </Container>
    </SectionContainer>
  );
};

export default ContactSection;
