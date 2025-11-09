import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import './styles.css';

// Start MSW only in dev and before rendering:
if (import.meta.env.DEV) {
  const { worker } = await import('./mocks/browser');
  await worker.start(); // default looks for /mockServiceWorker.js under public/
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
