import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import "bootstrap/dist/css/bootstrap.min.css";
import { PlacementProvider } from "./context/PlacementContext";


createRoot(document.getElementById('root')).render(
  <PlacementProvider>
    <App />
  </PlacementProvider>
)
