import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { AuthProvider } from './context/AuthContext';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <AuthProvider>
      <App />
    </AuthProvider>
  </React.StrictMode>
);

// Measure performance: pass a function to log results or send to analytics
// Example: reportWebVitals(console.log)
// Wire to console for development – logs web-vitals metrics to the browser console
if (process.env.NODE_ENV === 'development') {
  reportWebVitals(console.log);
}

