import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { entryUrl } from './router/routes.js'

const entry = entryUrl(window.location)
if (entry) window.history.replaceState(window.history.state, '', entry)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
