import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import CssBaseline from '@mui/material/CssBaseline';
import { ThemeProvider } from '@mui/material/styles';
import muiTheme from './theme/muiTheme';
import App from './App';
import './index.css';

createRoot(document.getElementById('root')).render(<StrictMode>
  <ThemeProvider theme={muiTheme}>
    <CssBaseline />
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <App />
    </BrowserRouter>
  </ThemeProvider>
</StrictMode>);
