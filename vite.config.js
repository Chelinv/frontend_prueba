// Configuración de Vite para el frontend
// - Activa el plugin de React
// - Configura un proxy de desarrollo para rutas que comienzan con `/api`
//   de modo que las llamadas desde el navegador se redirijan al backend.
//   En producción, el código usa `import.meta.env.PROD` y apunta directamente
//   al backend, pero en desarrollo es más conveniente usar el proxy.
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  // Habilita soporte para React (Fast Refresh, JSX, etc.)
  plugins: [react()],
  server: {
    proxy: {
      // Todas las peticiones a `/api/*` serán reenviadas al backend
      '/api': {
        // URL del backend (Render). Si trabajas en local, puedes cambiar a `http://localhost:8000`
        target: 'https://backend-eeq-10.onrender.com',
        // Ajusta el encabezado `Origin` para evitar problemas CORS
        changeOrigin: true,
        // No validar certificado (útil si el entorno tiene certificados no confiables)
        secure: false,
        // El backend no espera el prefijo `/api`, por eso se lo removemos
        rewrite: (path) => path.replace(/^\/api/, ''),
      },
    },
  },
})
