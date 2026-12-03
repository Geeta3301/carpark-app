import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App'; // This imports your App.jsx file

// Find the root element from public/index.html and mount the React app there.
const root = ReactDOM.createRoot(document.getElementById('root'));

// StrictMode helps reveal potential problems while developing the app.
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
