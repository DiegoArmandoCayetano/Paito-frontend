import { useState } from 'react';
import { Home } from './views/home/Home';
import { Login } from './views/auth/Login';
import { Registro } from './views/auth/Registro';
import { LogoLeon } from './components/LogoLeon';
import './App.css';

function App() {
  // Controla qué pantalla se ve en el área principal ('main'). Empieza en 'inicio'.
  const [vistaActual, setVistaActual] = useState<'inicio' | 'login' | 'registro'>('inicio');

  return (
    <div>
      {/* Barra superior compartida en toda la aplicación */}
      <nav className="navbar">
        {/* Al hacer clic en el logo/marca, regresa a la vista de inicio */}
        <div className="navbar-brand" onClick={() => setVistaActual('inicio')}>
          <LogoLeon size={36} />
          <span>Paíto Eventos</span>
        </div>

        {/* Botones para cambiar de vista actualizando 'vistaActual' */}
        <div className="navbar-links">
          <button onClick={() => setVistaActual('inicio')} className="nav-link">
            Inicio
          </button>
          <button onClick={() => setVistaActual('registro')} className="nav-link">
            Registrarse
          </button>
          <button onClick={() => setVistaActual('login')} className="nav-btn">
            Ingresar
          </button>
        </div>
      </nav>

      {/* Contenido principal que cambia según el valor de 'vistaActual' */}
      <main>
        {vistaActual === 'inicio' && (
          <Home alIrALogin={() => setVistaActual('login')} />
        )}
        {vistaActual === 'login' && (
          <Login alIrARegistro={() => setVistaActual('registro')} />
        )}
        {vistaActual === 'registro' && (
          <Registro alIrALogin={() => setVistaActual('login')} />
        )}
      </main>
    </div>
  );
}

export default App;
