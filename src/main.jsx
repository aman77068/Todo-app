import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)


// In React, StrictMode is a wrapper component that helps you write better and safer React code by highlighting potential issues during development.
// It doesn’t render anything visible on the UI — it only runs extra checks and warnings in development mode (not in production).
