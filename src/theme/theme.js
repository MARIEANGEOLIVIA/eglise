import { createTheme } from '@mui/material/styles'
import { carnColors as c } from './palettes'

export const theme = createTheme({
  palette: {
    primary: { main: c.primary, dark: c.primary2, light: c.soft, contrastText: '#fff' },
    secondary: { main: c.soft2 },
    success: { main: c.accent },
    background: { default: c.bg, paper: '#fff' },
    text: { primary: c.ink, secondary: '#5B6280' },
  },
  // Teintes CARN accessibles partout via theme.carn
  carn: c,
  typography: {
    fontFamily: 'Inter, "Segoe UI", Roboto, Arial, sans-serif',
    h4: { fontWeight: 800, fontSize: 24 },
    h6: { fontWeight: 700, fontSize: 15 },
    button: { textTransform: 'none', fontWeight: 600 },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: {
        root: { borderRadius: 16, boxShadow: '0 2px 10px rgba(20,24,61,.05)' },
      },
    },
    MuiCardContent: {
      styleOverrides: { root: { padding: 18, '&:last-child': { paddingBottom: 18 } } },
    },
  },
})
