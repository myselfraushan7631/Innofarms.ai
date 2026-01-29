import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import { styled } from '@mui/material/styles';
import { useNavigate } from 'react-router-dom';

const StyledAppBar = styled(AppBar)({
  backgroundColor: 'white',
  boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
});

const Logo = styled(Typography)({
  fontWeight: 700,
  fontSize: '20px',
  color: '#2e7d32',
  cursor: 'pointer',
  flexGrow: 0,
  marginRight: '40px',
});

const NavButton = styled(Button)({
  color: '#333',
  textTransform: 'none',
  fontSize: '14px',
  fontWeight: 500,
  marginLeft: '24px',
  '&:hover': {
    backgroundColor: 'transparent',
    color: '#2e7d32',
  },
});

const SignInButton = styled(Button)({
  color: '#2e7d32',
  textTransform: 'none',
  fontSize: '14px',
  fontWeight: 500,
  border: '1px solid #2e7d32',
  borderRadius: '4px',
  padding: '6px 20px',
  '&:hover': {
    backgroundColor: '#f1f8f4',
    borderColor: '#2e7d32',
  },
});

const DemoButton = styled(Button)({
  backgroundColor: '#ff5722',
  color: 'white',
  textTransform: 'none',
  fontSize: '14px',
  fontWeight: 500,
  borderRadius: '4px',
  padding: '6px 20px',
  marginLeft: '12px',
  '&:hover': {
    backgroundColor: '#e64a19',
  },
});

const Header = () => {
  const navigate = useNavigate();

  return (
    <StyledAppBar position="static">
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <Logo variant="h6" onClick={() => navigate('/')}>
            INNOFarms.AI
          </Logo>
          <Box sx={{ flexGrow: 1, display: 'flex', alignItems: 'center' }}>
            <NavButton onClick={() => navigate('/')}>Home</NavButton>
            <NavButton onClick={() => navigate('/innomarket-trend')}>
              INNOMarket Trend
            </NavButton>
            <NavButton>Solutions</NavButton>
            <NavButton>About</NavButton>
            <NavButton>Contact</NavButton>
          </Box>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <SignInButton>Sign In</SignInButton>
            <DemoButton>Request Demo</DemoButton>
          </Box>
        </Toolbar>
      </Container>
    </StyledAppBar>
  );
};

export default Header;
