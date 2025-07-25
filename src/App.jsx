import React, { useState, useMemo } from 'react';
import {
  ThemeProvider,
  createTheme,
  CssBaseline,
  Container,
  Box,
  Toolbar,
} from '@mui/material';
import Topbar from './components/Topbar';
import Header from './components/Header';
import Sections from './components/Sections';
import Footer from './components/Footer';
import { I18nextProvider } from 'react-i18next';
import i18n from './i18n';

function App() {
  const [mode, setMode] = useState('light');

  const theme = useMemo(
    () =>
      createTheme({
        palette: {
          mode,
        },
        typography: {
          fontFamily: 'Segoe UI, Tahoma, Geneva, Verdana, sans-serif',
        },
      }),
    [mode]
  );

  return (
    <I18nextProvider i18n={i18n}>
      <ThemeProvider theme={theme}>
        <CssBaseline />
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            minHeight: '100vh',
            pb: 0,
          }}
        >
          <Topbar mode={mode} setMode={setMode} />
          <Toolbar />
          {/* Header full-width */}
          <Header />
          {/* Content container centered */}
          <Box
            sx={{
              display: 'flex',
              justifyContent: 'center',
              flexGrow: 1,
              pb: { xs: 10, md: 15 }, // tăng padding-bottom cho mobile
            }}
          >
            <Box sx={{ width: '100%', maxWidth: 900 }}>
              <Container sx={{ mt: 4, mb: 8, px: { xs: 0, sm: 2 }, pb: { xs: '64px', md: '64px' } }}>
                <Sections />
              </Container>
            </Box>
          </Box>
          <Footer />
        </Box>
      </ThemeProvider>
    </I18nextProvider>
  );
}

export default App;