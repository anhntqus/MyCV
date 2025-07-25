import React, { useState } from 'react';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Select,
  MenuItem,
  Box,
  Tooltip,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Divider,
  useTheme,
  useMediaQuery,
  Button,
} from '@mui/material';
import { Brightness4, Brightness7, Language, Menu as MenuIcon } from '@mui/icons-material';
import { useTranslation } from 'react-i18next';

const Topbar = ({ mode, setMode }) => {
  const { i18n, t } = useTranslation();
  const currentLang = i18n.language;
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('xl'));
  const [drawerOpen, setDrawerOpen] = useState(false);

  const handleLangChange = (e) => {
    i18n.changeLanguage(e.target.value);
  };

  const toggleColorMode = () => {
    setMode((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const navItems = [
    { id: 'contact', label: t('contact') },
    { id: 'education', label: t('education') },
    { id: 'skills', label: t('skills') },
    { id: 'experience', label: t('experience') },
    { id: 'projects', label: t('projects') },
    { id: 'connect', label: t('connect') },
    { id: 'demo', label: t('demo') },
  ];

  return (
    <AppBar position="fixed" sx={{ zIndex: 1201 }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Typography variant="h6">Anh Nguyen</Typography>

        {isMobile ? (
          <>
            <IconButton color="inherit" onClick={() => setDrawerOpen(true)}>
              <MenuIcon />
            </IconButton>
            <Drawer
              anchor="right"
              open={drawerOpen}
              onClose={() => setDrawerOpen(false)}
              PaperProps={{
                sx: {
                  mt: { xs: '56px', md: '64px' },
                  height: { xs: 'calc(100% - 56px)', md: 'calc(100% - 64px)' },
                },
              }}
            >
              <Box sx={{ width: 250, p: 2 }} role="presentation">
                <List>
                  {navItems.map((item) => (
                    <ListItemButton
                      key={item.id}
                      component="a"
                      href={`#${item.id}`}
                      onClick={() => setDrawerOpen(false)}
                    >
                      <ListItemText primary={item.label} />
                    </ListItemButton>
                  ))}
                </List>
                <Divider />
                <Box sx={{ p: 2 }}>

                  <Select
                    value={currentLang}
                    onChange={handleLangChange}
                    fullWidth
                    size="small"
                  >
                    <MenuItem value="en">English</MenuItem>
                    <MenuItem value="vi">Tiếng Việt</MenuItem>
                    <MenuItem value="ja">日本語</MenuItem>
                    <MenuItem value="es">Español</MenuItem>
                    <MenuItem value="fr">Français</MenuItem>
                    <MenuItem value="ko">한국어</MenuItem>
                    <MenuItem value="zh">中文 (简体)</MenuItem>
                    <MenuItem value="hi">हिन्दी</MenuItem>
                  </Select>
                </Box>
                <Divider />
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
                  <Tooltip title={t('light_dark_mode') || 'Toggle light/dark mode'}>
                    <IconButton onClick={toggleColorMode} color="inherit">
                      {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
                    </IconButton>
                  </Tooltip>
                </Box>

              </Box>
            </Drawer>
          </>
        ) : (
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
            <Box sx={{ display: 'flex', gap: 1 }}>
              {navItems.map((item) => (
                <Box
                  key={item.id}
                  component="a"
                  href={`#${item.id}`}
                  sx={{
                    textDecoration: 'none',
                    color: 'inherit',
                    px: 2,
                    py: 1,
                    borderRadius: 1,
                    transition: 'background-color 0.3s',
                    '&:hover': {
                      backgroundColor: (theme) =>
                        theme.palette.mode === 'light'
                          ? 'rgba(0, 0, 0, 0.08)'
                          : 'rgba(255, 255, 255, 0.1)',
                    },
                  }}
                >
                  {item.label}
                </Box>
              ))}
            </Box>

            <Tooltip title={t('language') || 'Language'}>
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
                <MenuItem value="es">Español</MenuItem>
                <MenuItem value="fr">Français</MenuItem>
                <MenuItem value="ko">한국어</MenuItem>
                <MenuItem value="zh">中文 (简体)</MenuItem>
                <MenuItem value="hi">हिन्दी</MenuItem>
              </Select>
            </Tooltip>

            <Tooltip title={t('light_dark_mode') || 'Toggle light/dark mode'}>
              <IconButton onClick={toggleColorMode} color="inherit">
                {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
              </IconButton>
            </Tooltip>
          </Box>
        )}
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;