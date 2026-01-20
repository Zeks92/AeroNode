import { Box, Container, Typography, Link, Stack } from '@mui/material';
import GitHubIcon from '@mui/icons-material/GitHub';
import LinkedInIcon from '@mui/icons-material/LinkedIn';

const Footer = () => {
  return (
    <Box component="footer" sx={{ py: 4, mt: 'auto', backgroundColor: 'secondary.main', color: 'white' }}>
      <Container maxWidth="lg">
        <Stack 
          direction={{ xs: 'column', sm: 'row' }} 
          justifyContent="space-between" 
          alignItems="center" 
          spacing={2}
        >
          <Typography variant="body2">
            © {new Date().getFullYear()} AeroNode. All rights reserved.
          </Typography>
          
          <Stack direction="row" spacing={3}>
            <Link href="https://github.com/zeks92" target="_blank" color="inherit" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <GitHubIcon fontSize="small" /> GitHub
            </Link>
            <Link href="https://linkedin.com/in/zeljko-lazovic/" target="_blank" color="inherit" sx={{ display: 'flex', alignItems: 'center', gap: 0.5 }}>
              <LinkedInIcon fontSize="small" /> LinkedIn
            </Link>
          </Stack>
        </Stack>
      </Container>
    </Box>
  );
};

export default Footer;