// frontend/src/App.jsx
// Componente raíz de la aplicación.
// - Controla la autenticación simple (estado `isAuthenticated`).
// - Muestra `Login` o el panel `ClientesTable` según corresponda.
import React, { useState } from 'react';
import Login from './Login';
import ClientesTable from './ClientesTable';
import './App.css' 

// ErrorBoundary: captura errores en componentes hijos y muestra un UI de respaldo.
// React recomienda usar límites de error para personalizar el manejo de errores.
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  componentDidCatch(error) {
    this.setState({ hasError: true, error });
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ color: '#dc3545', padding: '20px', textAlign: 'center' }}>
          Ha ocurrido un error al renderizar el panel de clientes.
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f9f9f9', display: 'flex', flexDirection: 'column', marginLeft: '350px' }}> 
      <h1 style={{ textAlign: 'center', color: '#333', padding: '20px 0', margin: 0 }}>
        Aplicativo CRUD - FastAPI & React
      </h1>
      
      <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', flex: 1 }}>
        {!isAuthenticated ? (
          <Login onLogin={setIsAuthenticated} /> 
        ) : (
          // Envuelve el panel de clientes en un límite de error
          <ErrorBoundary>
            <ClientesTable />
          </ErrorBoundary>
        )}
      </div>
    </div>
  );
}

export default App;
