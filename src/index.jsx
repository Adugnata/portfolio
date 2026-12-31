import React from 'react';
import ReactDOM from 'react-dom/client';
import './css/index.css';
import App from './App';
import initializeAnalytics from './analytics';
import reportWebVitals from './reportWebVitals';

if (import.meta.env.PROD) {
  initializeAnalytics(import.meta.env.VITE_GA_MEASUREMENT_ID);
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
