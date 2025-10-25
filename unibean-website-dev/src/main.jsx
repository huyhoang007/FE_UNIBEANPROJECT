import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { AuthenticationProvider } from './context/AuthenticationContext.jsx'

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <AuthenticationProvider>
    <App />
  </AuthenticationProvider>
);
