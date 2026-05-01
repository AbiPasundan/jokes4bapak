import type { PaletteMode, ThemeOptions } from '@mui/material/styles'

const getDesignTokens = (mode: PaletteMode): ThemeOptions => ({
  palette: {
    mode,
    primary: {
      main: mode === 'light' ? '#F5A623' : '#FFB84D',
      light: mode === 'light' ? '#FFD07B' : '#FFD07B',
      dark: mode === 'light' ? '#D4891A' : '#E5A030',
      contrastText: mode === 'light' ? '#1A1A2E' : '#1A1A2E',
    },
    secondary: {
      main: mode === 'light' ? '#FF6B6B' : '#FF8A8A',
      light: mode === 'light' ? '#FF8E8E' : '#FFAAAA',
      dark: mode === 'light' ? '#E05555' : '#CC6666',
      contrastText: '#FFFFFF',
    },
    background: {
      default: mode === 'light' ? '#FFF8EE' : '#121218',
      paper: mode === 'light' ? '#FFFFFF' : '#1E1E28',
    },
    text: {
      primary: mode === 'light' ? '#2D2D3A' : '#E8E8F0',
      secondary: mode === 'light' ? '#6B6B80' : '#9898A8',
    },
    divider: mode === 'light' ? '#F0E6D8' : '#2A2A38',
    error: {
      main: '#FF4757',
    },
    warning: {
      main: '#FFA502',
    },
    info: {
      main: '#3B82F6',
    },
    success: {
      main: '#2ED573',
    },
  },
  typography: {
    fontFamily: "'Roboto', 'Helvetica', 'Arial', sans-serif",
    h1: {
      fontWeight: 800,
      fontSize: '3rem',
      lineHeight: 1.1,
      letterSpacing: '-0.02em',
    },
    h2: {
      fontWeight: 700,
      fontSize: '2.25rem',
      lineHeight: 1.2,
      letterSpacing: '-0.01em',
    },
    h3: {
      fontWeight: 700,
      fontSize: '1.75rem',
      lineHeight: 1.3,
    },
    h4: {
      fontWeight: 600,
      fontSize: '1.5rem',
      lineHeight: 1.3,
    },
    h5: {
      fontWeight: 600,
      fontSize: '1.25rem',
      lineHeight: 1.4,
    },
    h6: {
      fontWeight: 600,
      fontSize: '1.125rem',
      lineHeight: 1.4,
    },
    body1: {
      fontSize: '1rem',
      lineHeight: 1.6,
    },
    body2: {
      fontSize: '0.875rem',
      lineHeight: 1.6,
    },
    button: {
      fontWeight: 600,
      textTransform: 'none' as const,
      letterSpacing: '0.02em',
    },
    caption: {
      fontSize: '0.75rem',
      lineHeight: 1.5,
    },
  },
  shape: {
    borderRadius: 16,
  },
  spacing: 8,
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        body: {
          scrollbarWidth: 'thin',
          scrollbarColor: mode === 'light' ? '#F5A623 #FFF8EE' : '#FFB84D #121218',
          '&::-webkit-scrollbar': {
            width: '8px',
          },
          '&::-webkit-scrollbar-track': {
            background: mode === 'light' ? '#FFF8EE' : '#121218',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: mode === 'light' ? '#F5A623' : '#FFB84D',
            borderRadius: '4px',
          },
        },
      },
    },
    MuiButton: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
          padding: '10px 24px',
          fontWeight: 600,
          textTransform: 'none' as const,
          boxShadow: 'none',
          '&:hover': {
            boxShadow: 'none',
            transform: 'translateY(-1px)',
          },
        },
        contained: {
          '&.MuiButton-containedPrimary': {
            boxShadow: mode === 'light'
              ? '0 4px 14px rgba(245, 166, 35, 0.35)'
              : '0 4px 14px rgba(255, 184, 77, 0.3)',
            '&:hover': {
              boxShadow: mode === 'light'
                ? '0 6px 20px rgba(245, 166, 35, 0.45)'
                : '0 6px 20px rgba(255, 184, 77, 0.4)',
            },
          },
        },
        sizeLarge: {
          padding: '14px 32px',
          fontSize: '1rem',
          borderRadius: '14px',
        },
      },
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: '20px',
          boxShadow: mode === 'light'
            ? '0 4px 24px rgba(0, 0, 0, 0.06)'
            : '0 4px 24px rgba(0, 0, 0, 0.2)',
          border: `1px solid ${mode === 'light' ? '#F0E6D8' : '#2A2A38'}`,
          transition: 'transform 0.2s ease, box-shadow 0.2s ease',
        },
      },
    },
    MuiCardContent: {
      styleOverrides: {
        root: {
          padding: '24px',
          '&:last-child': {
            paddingBottom: '24px',
          },
        },
      },
    },
    MuiChip: {
      styleOverrides: {
        root: {
          borderRadius: '10px',
          fontWeight: 600,
        },
      },
    },
    MuiAppBar: {
      styleOverrides: {
        root: {
          boxShadow: 'none',
          borderBottom: `1px solid ${mode === 'light' ? '#F0E6D8' : '#2A2A38'}`,
          backdropFilter: 'blur(12px)',
          backgroundColor: mode === 'light'
            ? 'rgba(255, 248, 238, 0.9)'
            : 'rgba(18, 18, 24, 0.9)',
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
    MuiIconButton: {
      styleOverrides: {
        root: {
          borderRadius: '12px',
        },
      },
    },
  },
})

export const createAppTheme = (mode: PaletteMode): ThemeOptions => ({
  ...getDesignTokens(mode),
})
