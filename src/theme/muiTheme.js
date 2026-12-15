import { createTheme } from '@mui/material/styles';

export default createTheme({
  palette: {
    primary: { main: '#4a2d20' },
    secondary: { main: '#8b4529' },
    background: { default: '#f7f3ed', paper: '#fffdf9' },
    text: { primary: '#2e2018', secondary: '#68594c' },
  },
  typography: { fontFamily: 'system-ui, sans-serif', button: { textTransform: 'none' } },
  shape: { borderRadius: 9 },
});
