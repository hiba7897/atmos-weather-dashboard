import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "./App.css";
import SavedCitiesProvider from './context/SavedCitiesProvider.jsx';
import SettingsProvider from './context/SettingsProvider.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SettingsProvider>
      <SavedCitiesProvider>
        <App />
      </SavedCitiesProvider>
    </SettingsProvider>
  </StrictMode>
);
