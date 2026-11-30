import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import '@fontsource/cinzel/500.css';
import '@fontsource/inter/400.css';
import '@fontsource/inter/600.css';

const rootElement = document.getElementById('root');
if (rootElement) {
  ReactDOM.createRoot(rootElement).render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}
