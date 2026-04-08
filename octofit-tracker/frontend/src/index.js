

import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import App from './App';
import reportWebVitals from './reportWebVitals';

// Set REACT_APP_CODESPACE_URL from environment variable or fallback to Codespace URL
if (!process.env.REACT_APP_CODESPACE_URL) {
  // Try to set from window.env or fallback to Codespace URL
  const codespaceName = window?.env?.REACT_APP_CODESPACE_NAME || process.env.REACT_APP_CODESPACE_NAME;
  if (codespaceName) {
    process.env.REACT_APP_CODESPACE_URL = `https://${codespaceName}-8000.app.github.dev`;
    console.log('Set REACT_APP_CODESPACE_URL to', process.env.REACT_APP_CODESPACE_URL);
  } else {
    console.warn('REACT_APP_CODESPACE_URL is not set. Please set it in your .env file.');
  }
} else {
  console.log('REACT_APP_CODESPACE_URL:', process.env.REACT_APP_CODESPACE_URL);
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
