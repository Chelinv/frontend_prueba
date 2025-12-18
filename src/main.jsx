// Punto de entrada del frontend (Vite + React)
// - Habilita `StrictMode` para detectar efectos secundarios y errores comunes
// - Renderiza el componente raíz `App` dentro del elemento `#root`
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
// Importaciones no utilizadas anteriormente; se comentan para evitar warnings del linter
// import Login from './Login';
// import ClientesTable from './ClientesTable';
import './App.css';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
