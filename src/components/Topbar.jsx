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
import CircularText from './CircularText';
import { FormControlLabel } from '@mui/material';
import { styled } from '@mui/material/styles';
import { Switch } from '@mui/material';
// import { MaterialUISwitch } from './MaterialUISwitch';
import { ConnectWithoutContact, School, Architecture, WorkHistory, Business, Send, Preview } from '@mui/icons-material';
import TranslateIcon from '@mui/icons-material/Translate';
import CheckIcon from '@mui/icons-material/Check';
import { Menu } from '@mui/material';
import { ListItemIcon } from '@mui/material';

const MaterialUISwitch = styled(Switch)(({ theme }) => ({
  width: 62,
  height: 34,
  padding: 7,
  '& .MuiSwitch-switchBase': {
    margin: 1,
    padding: 0,
    transform: 'translateX(6px)',
    '&.Mui-checked': {
      color: '#fff',
      transform: 'translateX(22px)',
      '& .MuiSwitch-thumb:before': {
        backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
          '#fff',
        )}" d="M4.2 2.5l-.7 1.8-1.8.7 1.8.7.7 1.8.6-1.8L6.7 5l-1.9-.7-.6-1.8zm15 8.3a6.7 6.7 0 11-6.6-6.6 5.8 5.8 0 006.6 6.6z"/></svg>')`,
      },
      '& + .MuiSwitch-track': {
        opacity: 1,
        backgroundColor: '#aab4be',
        ...theme.applyStyles('dark', {
          backgroundColor: '#8796A5',
        }),
      },
    },
  },
  '& .MuiSwitch-thumb': {
    backgroundColor: '#001e3c',
    width: 32,
    height: 32,
    '&::before': {
      content: "''",
      position: 'absolute',
      width: '100%',
      height: '100%',
      left: 0,
      top: 0,
      backgroundRepeat: 'no-repeat',
      backgroundPosition: 'center',
      backgroundImage: `url('data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" height="20" width="20" viewBox="0 0 20 20"><path fill="${encodeURIComponent(
        '#fff',
      )}" d="M9.305 1.667V3.75h1.389V1.667h-1.39zm-4.707 1.95l-.982.982L5.09 6.072l.982-.982-1.473-1.473zm10.802 0L13.927 5.09l.982.982 1.473-1.473-.982-.982zM10 5.139a4.872 4.872 0 00-4.862 4.86A4.872 4.872 0 0010 14.862 4.872 4.872 0 0014.86 10 4.872 4.872 0 0010 5.139zm0 1.389A3.462 3.462 0 0113.471 10a3.462 3.462 0 01-3.473 3.472A3.462 3.462 0 016.527 10 3.462 3.462 0 0110 6.528zM1.665 9.305v1.39h2.083v-1.39H1.666zm14.583 0v1.39h2.084v-1.39h-2.084zM5.09 13.928L3.616 15.4l.982.982 1.473-1.473-.982-.982zm9.82 0l-.982.982 1.473 1.473.982-.982-1.473-1.473zM9.305 16.25v2.083h1.389V16.25h-1.39z"/></svg>')`,
    },
    ...theme.applyStyles('dark', {
      backgroundColor: '#003892',
    }),
  },
  '& .MuiSwitch-track': {
    opacity: 1,
    backgroundColor: '#aab4be',
    borderRadius: 20 / 2,
    ...theme.applyStyles('dark', {
      backgroundColor: '#8796A5',
    }),
  },
}));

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


  // Trạng thái menu ngôn ngữ
  const [langAnchorEl, setLangAnchorEl] = useState(null);
  const handleLangClick = (event) => setLangAnchorEl(event.currentTarget);
  const handleLangSelect = (lng) => {
    i18n.changeLanguage(lng);
    setLangAnchorEl(null);
  };

  return (
    <AppBar position="fixed" sx={{ zIndex: 1201 }}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>


        <Box
          sx={{
            display: 'flex',
            alignItems: 'center',
            height: '100%',
          }}
        >
          <Box
            component="a"
            href="https://anhntqus.github.io/MyCV/"
            // target="_blank"
            rel="noopener noreferrer"

            title={t('home')}
          >
            <CircularText
              text=" A N H N G U Y E N "
              spinDuration={60}
              onHover="pause"
              style={{ width: '100%', height: '100%' }}
              className="custom-class"
            />
          </Box>
        </Box>

        {/* <Box
          component="a"
          href="https://anhntqus.github.io/MyCV/"
          sx={{
            display: 'flex',
            alignItems: 'center',
            height: '100%',
            px: 3,
            textDecoration: 'none',
            background: 'linear-gradient(90deg, #1976d2 0%, #42a5f5 100%)',
            color: 'white',
            fontWeight: 'bold',
            fontSize: { xs: '1.1rem', md: '1.3rem' },
            letterSpacing: 1,
            borderRadius: 2,
            boxShadow: 'none',
            transition: 'all 0.25s cubic-bezier(.4,2,.6,1)',
            cursor: 'pointer',
            '&:hover': {
              background: 'linear-gradient(90deg, #42a5f5 0%, #1976d2 100%)',
              boxShadow: '0 2px 16px 0 rgba(33,150,243,0.10)',
              color: 'white',
              transform: 'scale(1.04)',
              textDecoration: 'none',
            },
            '&:active': {
              transform: 'scale(0.98)',
              boxShadow: '0 1px 6px 0 rgba(33,150,243,0.18)',
            },
          }}
          title="Trang chủ Anh Nguyen CV"
          target="_blank"
          rel="noopener noreferrer"
        >
          Anh Nguyen
        </Box> */}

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

                {/* Nút chuyển đổi chế độ sáng/tối */}
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 2 }}>
                  <Tooltip title={t('light_dark_mode') || 'Toggle light/dark mode'}>
                    <IconButton onClick={toggleColorMode} color="inherit">
                      {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
                    </IconButton>
                  </Tooltip>
                </Box>


                {/* Nút chọn ngôn ngữ */}
                {/* <Tooltip title={t('language')} arrow>
                  <IconButton color="inherit" onClick={handleLangClick} sx={{ mr: 1 }}>
                    <TranslateIcon />
                  </IconButton>
                </Tooltip>

                <Menu
                  anchorEl={langAnchorEl}
                  open={Boolean(langAnchorEl)}
                  onClose={() => setLangAnchorEl(null)}
                >
                  {[
                    { code: 'en', label: 'English', short: 'EN' },
                    { code: 'vi', label: 'Tiếng Việt', short: 'VI' },
                    { code: 'ja', label: '日本語', short: 'JA' },
                    { code: 'es', label: 'Español', short: 'ES' },
                    { code: 'fr', label: 'Français', short: 'FR' },
                    { code: 'ko', label: '한국어', short: 'KO' },
                    { code: 'zh', label: '中文 (简体)', short: 'ZH' },
                    { code: 'hi', label: 'हिन्दी', short: 'HI' },
                    { code: 'th', label: 'ไทย', short: 'TH' },
                    { code: 'my', label: 'မြန်မာစာ', short: 'MY' },


                  ].map(({ code, label, short }) => (
                    <MenuItem
                      key={code}
                      selected={i18n.language === code}
                      onClick={() => handleLangSelect(code)}
                    >
                      <ListItemIcon>
                        {i18n.language === code ? (
                          <CheckIcon fontSize="small" />
                        ) : (
                          <span style={{ width: 18 }} />
                        )}
                      </ListItemIcon>
                      <ListItemText primary={`${label} (${short})`} />
                    </MenuItem>
                  ))}
                </Menu> */}


                <Divider />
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
                    <MenuItem value="th">ไทย</MenuItem>
                    <MenuItem value="my">မြန်မာစာ</MenuItem>

                  </Select>
                </Box>



              </Box>
            </Drawer>
          </>
        ) : (
          // <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          //   <Box sx={{ display: 'flex', gap: 1 }}>

          //     {navItems.map((item, index) => (
          //       <React.Fragment key={item.id}>
          //         <Box
          //           component="a"
          //           href={`#${item.id}`}
          //           sx={{
          //             textDecoration: 'none',
          //             color: 'inherit',
          //             px: 1,
          //             py: 1.5,
          //             borderRadius: 1,
          //             transition: 'background-color 0.3s',
          //             '&:hover': {
          //               backgroundColor: (theme) =>
          //                 theme.palette.mode === 'light'
          //                   ? 'rgba(0, 0, 0, 0.08)'
          //                   : 'rgba(255, 255, 255, 0.1)',
          //             },
          //           }}
          //         >
          //           {item.id === 'contact' && <Tooltip title={t('contact') || 'Contact'}> <ConnectWithoutContact /> </Tooltip>}
          //           {item.id === 'education' && <Tooltip title={t('education') || 'Education'}> <School /> </Tooltip>}
          //           {item.id === 'skills' && <Tooltip title={t('skills') || 'Skills'}> <Architecture /> </Tooltip>}
          //           {item.id === 'experience' && <Tooltip title={t('experience') || 'Experience'}> <WorkHistory /> </Tooltip>}
          //           {item.id === 'projects' && <Tooltip title={t('projects') || 'Projects'}> <Business /> </Tooltip>}
          //           {item.id === 'connect' && <Tooltip title={t('connect') || 'Connect'}> <Send /> </Tooltip>}
          //           {item.id === 'demo' && <Tooltip title={t('demo') || 'Demo'}> <Preview /> </Tooltip>}
          //         </Box>
          //         {index < navItems.length - 1 && (
          //           <Divider
          //             orientation="vertical"
          //             flexItem
          //             sx={{ mx: 1, borderColor: 'rgba(255,255,255,0.3)' }}
          //           />
          //         )}
          //       </React.Fragment>
          //     ))}


          //   </Box>

          //   <Divider
          //     orientation="vertical"
          //     flexItem
          //     sx={{ mx: 0, borderColor: 'rgba(255,255,255,0.3)' }}
          //   />

          //   <Tooltip title={t('language') || 'Language'}>
          //     <Select
          //       value={currentLang}
          //       onChange={handleLangChange}
          //       size="small"
          //       variant="standard"
          //       sx={{ color: 'inherit', borderBottom: '1px solid white' }}
          //       startAdornment={<Language sx={{ mr: 1 }} />}
          //     >
          //       <MenuItem value="en">English</MenuItem>
          //       <MenuItem value="vi">Tiếng Việt</MenuItem>
          //       <MenuItem value="ja">日本語</MenuItem>
          //       <MenuItem value="es">Español</MenuItem>
          //       <MenuItem value="fr">Français</MenuItem>
          //       <MenuItem value="ko">한국어</MenuItem>
          //       <MenuItem value="zh">中文 (简体)</MenuItem>
          //       <MenuItem value="hi">हिन्दी</MenuItem>
          //     </Select>
          //   </Tooltip>

          //   {/* <Tooltip title={t('light_dark_mode') || 'Toggle light/dark mode'}>
          //     <IconButton onClick={toggleColorMode} color="inherit">
          //       {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
          //     </IconButton>
          //   </Tooltip> */}

          //   <Divider
          //     orientation="vertical"
          //     flexItem
          //     sx={{ mx: 0, borderColor: 'rgba(255,255,255,0.3)' }}
          //   />

          //   <Tooltip title={t('light_dark_mode') || 'Toggle light/dark mode'}>
          //     <FormControlLabel
          //       control={<MaterialUISwitch sx={{ m: 0 }} />}
          //       // label={t('light_dark_mode') || 'light/dark mode'}
          //       onClick={toggleColorMode}
          //     />
          //   </Tooltip>

          // </Box>


          <Box sx={{ display: 'flex', alignItems: 'stretch', height: '64px' /* đảm bảo chiều cao của Topbar */, gap: 0 }}>
            {navItems.map((item, index) => (
              <React.Fragment key={item.id}>
                {/* Item block */}
                <Box
                  component="a"
                  href={`#${item.id}`}
                  sx={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    textDecoration: 'none',
                    color: 'inherit',
                    px: 2,
                    height: '100%',
                    transition: 'background-color 0.3s',
                    '&:hover': {
                      backgroundColor: (theme) =>
                        theme.palette.mode === 'light'
                          ? 'rgba(0, 0, 0, 0.08)'
                          : 'rgba(255, 255, 255, 0.1)',
                    },
                  }}
                >
                  {item.id === 'contact' && (
                    <Tooltip title={t('contact') || 'Contact'}>
                      <ConnectWithoutContact />
                    </Tooltip>
                  )}
                  {item.id === 'education' && (
                    <Tooltip title={t('education') || 'Education'}>
                      <School />
                    </Tooltip>
                  )}
                  {item.id === 'skills' && (
                    <Tooltip title={t('skills') || 'Skills'}>
                      <Architecture />
                    </Tooltip>
                  )}
                  {item.id === 'experience' && (
                    <Tooltip title={t('experience') || 'Experience'}>
                      <WorkHistory />
                    </Tooltip>
                  )}
                  {item.id === 'projects' && (
                    <Tooltip title={t('projects') || 'Projects'}>
                      <Business />
                    </Tooltip>
                  )}
                  {item.id === 'connect' && (
                    <Tooltip title={t('connect') || 'Connect'}>
                      <Send />
                    </Tooltip>
                  )}
                  {item.id === 'demo' && (
                    <Tooltip title={t('demo') || 'Demo'}>
                      <Preview />
                    </Tooltip>
                  )}



                </Box>



                {/* Divider (nằm ngoài phần hover) */}
                {/* {index < navItems.length - 1 && (
                  <Divider
                    orientation="vertical"
                    flexItem
                    sx={{ mx: 0.5, borderColor: 'rgba(255,255,255,0.3)' }}
                  />
                )} */}
              </React.Fragment>
            ))}

            {/* Divider */}
            <Divider
              orientation="vertical"
              flexItem
              sx={{ mx: 0, borderColor: 'rgba(255,255,255,0.3)' }}
            />



            {/* Nút chọn ngôn ngữ */}
            <Tooltip title={t('language')} arrow>
              <IconButton color="inherit" onClick={handleLangClick} sx={{ mr: 1 }}>
                <TranslateIcon />
              </IconButton>
            </Tooltip>

            <Menu
              anchorEl={langAnchorEl}
              open={Boolean(langAnchorEl)}
              onClose={() => setLangAnchorEl(null)}
            >
              {[
                { code: 'en', label: 'English', short: 'EN' },
                { code: 'vi', label: 'Tiếng Việt', short: 'VI' },
                { code: 'ja', label: '日本語', short: 'JA' },
                { code: 'es', label: 'Español', short: 'ES' },
                { code: 'fr', label: 'Français', short: 'FR' },
                { code: 'ko', label: '한국어', short: 'KO' },
                { code: 'zh', label: '中文 (简体)', short: 'ZH' },
                { code: 'hi', label: 'हिन्दी', short: 'HI' },
                { code: 'th', label: 'ไทย', short: 'TH' },
                { code: 'my', label: 'မြန်မာစာ', short: 'MY' },


              ].map(({ code, label, short }) => (
                <MenuItem
                  key={code}
                  selected={i18n.language === code}
                  onClick={() => handleLangSelect(code)}
                >
                  <ListItemIcon>
                    {i18n.language === code ? (
                      <CheckIcon fontSize="small" />
                    ) : (
                      <span style={{ width: 18 }} />
                    )}
                  </ListItemIcon>
                  <ListItemText primary={`${label} (${short})`} />
                </MenuItem>
              ))}
            </Menu>



            {/* <Tooltip title={t('language') || 'Language'}>
              <Select
                value={currentLang}
                onChange={handleLangChange}


                sx={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textDecoration: 'none',
                  color: 'inherit',
                  px: 2,
                  height: '100%',
                  transition: 'background-color 0.3s',
                  '&:hover': {
                    backgroundColor: (theme) =>
                      theme.palette.mode === 'light'
                        ? 'rgba(0, 0, 0, 0.08)'
                        : 'rgba(255, 255, 255, 0.1)',
                  },
                }}
                startAdornment={<Language sx={{ mr: 0 }} />}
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
            </Tooltip> */}


            {/* Nút chọn chế độ sáng/tối */}
            <Tooltip title={t('light_dark_mode') || 'Toggle light/dark mode'}>
              <FormControlLabel
                control={<MaterialUISwitch sx={{ m: 0 }} />}
                // label={t('light_dark_mode') || 'light/dark mode'}
                onClick={toggleColorMode}
              />
            </Tooltip>

          </Box>

        )}
      </Toolbar>
    </AppBar>
  );
};

export default Topbar;