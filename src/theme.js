import { createTheme } from '@mui/material/styles';

const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: {
      main: '#b983ff',
      light: '#e1bcf9',
      dark: '#8554c9',
    },
    secondary: {
      main: '#00f2fe',
      light: '#6effff',
      dark: '#00bfcb',
    },
    background: {
      default: '#0b0c10',
      paper: 'rgba(30, 30, 35, 0.6)',
    },
    error: {
      main: '#ff4b4b',
    },
    success: {
      main: '#00e676',
    },
  },
  typography: {
    fontFamily: '"Outfit", "Inter", sans-serif',
    h1: { fontWeight: 700, letterSpacing: '-0.02em' },
    h2: { fontWeight: 700, letterSpacing: '-0.01em' },
    h3: { fontWeight: 600 },
    h4: { fontWeight: 600 },
    h5: { fontWeight: 500 },
    h6: { fontWeight: 500 },
    button: { fontWeight: 600, letterSpacing: '0.02em' },
  },
  shape: {
    borderRadius: 16,
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          backgroundColor: '#0b0c10',
          backgroundImage: `radial-gradient(circle at 15% 50%, rgba(76, 29, 149, 0.15) 0%, transparent 50%), radial-gradient(circle at 85% 30%, rgba(3, 218, 198, 0.1) 0%, transparent 50%)`,
          backgroundAttachment: 'fixed',
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          borderRadius: 12,
          padding: '8px 24px',
          boxShadow: '4px 4px 10px rgba(0,0,0,0.3), -2px -2px 6px rgba(255,255,255,0.05)',
          transition: 'all 0.2s ease-in-out',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: '6px 6px 14px rgba(0,0,0,0.4), -2px -2px 8px rgba(255,255,255,0.1)',
          },
          '&:active': {
            transform: 'translateY(1px)',
            boxShadow: '2px 2px 5px rgba(0,0,0,0.3), -1px -1px 3px rgba(255,255,255,0.05)',
          }
        },
        containedPrimary: {
          background: 'linear-gradient(135deg, #b983ff 0%, #8554c9 100%)',
        },
        containedSecondary: {
          background: 'linear-gradient(135deg, #00f2fe 0%, #4facfe 100%)',
        }
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
          backdropFilter: 'blur(16px)',
          borderTop: '1px solid rgba(255, 255, 255, 0.08)',
          borderLeft: '1px solid rgba(255, 255, 255, 0.05)',
          boxShadow: '8px 8px 16px rgba(0, 0, 0, 0.4), -4px -4px 12px rgba(255, 255, 255, 0.02)',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 20,
          background: 'linear-gradient(145deg, rgba(30, 30, 35, 0.6) 0%, rgba(20, 20, 25, 0.4) 100%)',
          overflow: 'visible',
        },
      },
    },
    MuiTextField: {
      styleOverrides: {
        root: {
          '& .MuiOutlinedInput-root': {
            borderRadius: 12,
            background: 'rgba(0,0,0,0.2)',
            boxShadow: 'inset 2px 2px 5px rgba(0,0,0,0.3), inset -1px -1px 2px rgba(255,255,255,0.05)',
            '& fieldset': {
              borderColor: 'rgba(255,255,255,0.1)',
            },
            '&:hover fieldset': {
              borderColor: 'rgba(255,255,255,0.2)',
            },
            '&.Mui-focused fieldset': {
              borderColor: '#b983ff',
            },
          },
        },
      },
    },
    MuiSelect: {
      styleOverrides: {
        root: {
          borderRadius: 12,
          background: 'rgba(0,0,0,0.2)',
          boxShadow: 'inset 2px 2px 5px rgba(0,0,0,0.3), inset -1px -1px 2px rgba(255,255,255,0.05)',
        }
      }
    },
    MuiTab: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
          fontSize: '1rem',
          minHeight: 48,
          borderRadius: '12px 12px 0 0',
          '&.Mui-selected': {
            color: '#b983ff',
          },
        },
      },
    },
  },
});

export default theme;
