import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { TransactionProvider } from './context/TransactionContext';
import { NotificationProvider } from './context/NotificationContext'; // ✅ import
import { FormProvider } from "./context/FormContext";
import { ThemeProvider, createTheme } from '@mui/material/styles';
import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';

const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    secondary: { main: '#2e7d32' },
    background: { default: '#f7f7f7' },
  },
  typography: {
    fontFamily: 'Roboto, Arial, sans-serif',
  },
});

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <ThemeProvider theme={theme}>
      <TransactionProvider>
        <FormProvider>
        <NotificationProvider> {/* ✅ wrap here */}
          <App />
        </NotificationProvider>
        </FormProvider>
      </TransactionProvider>
    </ThemeProvider>
  </React.StrictMode>
);

reportWebVitals();
