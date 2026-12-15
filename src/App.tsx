import { useState } from 'react';
import { Home } from './views/home/Home';
import { Login } from './views/auth/Login';
import { LogoLeon } from './components/LogoLeon';
import './App.css';

function App() {
  const [vistaActual, setVistaActual] = useState<'inicio' | 'login'>('inicio');

  return (
    <div>
      <nav className="navbar">
        <div className="navbar-brand" onClick={() => setVistaActual('inicio')}>
          <LogoLeon size={36} />
          <span>Paíto Eventos</span>
        </div>

        <div className="navbar-links">
          <button onClick={() => setVistaActual('inicio')} className="nav-link">
            Inicio
          </button>
          <button onClick={() => setVistaActual('login')} className="nav-btn">
            Ingresar
          </button>
        </div>
      </nav>

      <main>
        {vistaActual === 'inicio' ? (
          <Home alIrALogin={() => setVistaActual('login')} />
        ) : (
          <Login />
        )}
      </main>
    </div>
  );
}

export default App;
