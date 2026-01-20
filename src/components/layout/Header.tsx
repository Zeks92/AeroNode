import { AppBar, Toolbar, Typography, Container, Box } from '@mui/material';
import FlightTakeoffIcon from '@mui/icons-material/FlightTakeoff';

const Header = () => {
  return (
    <AppBar position="sticky" color="inherit" elevation={1} sx={{ borderBottom: '1px solid #e2e8f0' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ justifyContent: 'space-between' }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <FlightTakeoffIcon color="primary" fontSize="large" />
            <Typography variant="h6" component="div" sx={{ color: 'secondary.main' }}>
              Aero<Box component="span" sx={{ color: 'primary.main' }}>Node</Box>
            </Typography>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;