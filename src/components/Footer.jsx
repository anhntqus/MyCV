import React from 'react';
import { Box, Typography, Link, Stack } from '@mui/material';
import { LinkedIn } from '@mui/icons-material';

const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        py: 3,
        px: 2,
        mt: 'auto',
        backgroundColor: (theme) =>
          theme.palette.mode === 'light'
            ? theme.palette.grey[200]
            : theme.palette.grey[900],
        textAlign: 'center',
        width: '100%',
        zIndex: 1300,
        position: 'fixed',
        bottom: 0,
        left: 0,
      }}
    >
      <Typography variant="body2" color="textSecondary">
        &copy; {new Date().getFullYear()} Anh Nguyen. All rights reserved.
      </Typography>
      <Stack direction="row" justifyContent="center" spacing={2} mt={1}>
        <Link
          href="https://www.linkedin.com/in/anh-ntq/"
          target="_blank"
          rel="noopener"
          color="inherit"
          title="My LinkedIn Profile"
          sx={{
            transition: 'color 0.3s',
            '&:hover': {
              color: 'primary.main',
            },
          }}
        >
          <LinkedIn fontSize="large" />
        </Link>
      </Stack>
    </Box>
  );
};

export default Footer;
