import React from 'react';
import { Box, Avatar, Typography, Paper } from '@mui/material';
import { useTranslation } from 'react-i18next';

const Header = () => {
  const { t } = useTranslation();
  return (
    <Paper
      elevation={0}
      sx={{
        width: '100%',
        borderRadius: 0,
        mt: 0,
        py: { xs: 2, sm: 3 },
        textAlign: 'center',
        background: (theme) =>
          `linear-gradient(to right, ${theme.palette.primary.main}, ${theme.palette.primary.dark})`,
        color: 'white',
      }}
    >
      {/* Anh Avatar */}
      <Box sx={{ display: 'flex', justifyContent: 'center', mb: 2 }}>
        <Avatar
          src="./ntqanh.jpg"
          alt="Anh Nguyen Avatar"
          sx={{
            width: { xs: 80, sm: 120 },
            height: { xs: 80, sm: 120 },
            border: '1px solid white',
            boxShadow: 3,
          }}
        />
      </Box>
      <Typography variant="h4" fontWeight="bold">
        {t('name')}
      </Typography>
      <Typography variant="h6" sx={{ mt: 1 }}>
        {t('title')}
      </Typography>
    </Paper>
  );
};

export default Header;
