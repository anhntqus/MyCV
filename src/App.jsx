// File: src/App.jsx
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
        <Box display="flex" flexDirection="column" minHeight="100vh">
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
              pb: 15, // prevent overlap with footer
            }}
          >
            <Box sx={{ width: '100%', maxWidth: 900 }}>
              <Container sx={{ mt: 4, mb: 4, px: { xs: 0, sm: 2 } }}>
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
