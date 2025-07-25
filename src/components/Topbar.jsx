import React from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Select,
  MenuItem,
  Box,
  Tooltip,
} from '@mui/material';
import { Brightness4, Brightness7, Language } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';

const Topbar = ({ mode, setMode }) => {
  const { i18n } = useTranslation();
  const currentLang = i18n.language;

  const handleLangChange = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  const toggleColorMode = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const { t } = useTranslation();
  return (
    <AppBar position="fixed" sx={{ zIndex: 1201 }}>
      <Toolbar>
        <Typography variant="h6" sx={{ flexGrow: 1 }}>
          Anh Nguyen
        </Typography>

        <Tooltip>
          <Box sx={{ mr: 2 }}>
            <Select
              value={currentLang}
              onChange={handleLangChange}
              size="small"
              variant="standard"
              sx={{ color: 'inherit', borderBottom: '1px solid white' }}
              startAdornment={<Language sx={{ mr: 1 }} />}
            >
              <MenuItem value="en">English</MenuItem>
              <MenuItem value="vi">Tiếng Việt</MenuItem>
              <MenuItem value="ja">日本語</MenuItem>
            </Select>
          </Box>
        </Tooltip>

        <Tooltip title={t('light_dark_mode')}>
          <IconButton onClick={toggleColorMode} color="inherit">
            {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
          </IconButton>
        </Tooltip>
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;
