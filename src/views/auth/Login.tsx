import React, { useState } from 'react';
import { authService } from '../../services/auth.service';
import type { UsuarioLogin, UsuarioRespuesta } from '../../types/auth.types';
import { LogoLeon } from '../../components/LogoLeon';
import './Login.css';

// Define las propiedades ('props') que el componente padre (App.tsx) puede pasarle a Login.
// El '?' significa que son opcionales, así Login también puede funcionar si no se pasan.
interface LoginProps {
  alIniciarSesion?: (usuario: UsuarioRespuesta) => void; // Función callback cuando el login sale bien.
  alIrARegistro?: () => void; // Función callback para cambiar a la pantalla de registro.
}

export const Login = ({ alIniciarSesion, alIrARegistro }: LoginProps) => {
  // 'useState' crea una variable reactiva: cuando cambia con 'setFormulario', React vuelve a pintar la vista.
  const [formulario, setFormulario] = useState<UsuarioLogin>({
    correo: '',
    password: '',
  });

  // Guarda el mensaje de error si las credenciales fallan o no hay conexión; null significa "sin error".
  const [error, setError] = useState<string | null>(null);

  // Se ejecuta cada vez que el usuario escribe o borra en un <input>.
  const registrarCambio = (e: React.ChangeEvent<HTMLInputElement>) => {
    // 'name' es el atributo name del input ('correo' o 'password') y 'value' es lo que contiene ahora.
    const { name, value } = e.target;

    // Copia los campos anteriores ('...formulario') y actualiza únicamente el campo que cambió ('[name]: value').
    setFormulario({
      ...formulario,
      [name]: value,
    });
  };

  // Se ejecuta cuando el usuario envía el formulario (clic en "Ingresar" o presiona Enter).
  const manejarEnvio = async (e: React.FormEvent) => {
    // Evita que el navegador recargue toda la página (comportamiento por defecto de los formularios HTML).
    e.preventDefault();
    setError(null); // Limpia cualquier error anterior antes de intentar de nuevo.

    try {
      // Llama al backend y espera la respuesta del usuario autenticado.
      const respuesta = await authService.login(formulario);

      // Guarda los datos del usuario en el navegador como texto JSON para recordar la sesión.
      localStorage.setItem('paito_usuario', JSON.stringify(respuesta));

      // Si el padre pasó la función 'alIniciarSesion', la ejecuta enviándole el usuario.
      alIniciarSesion?.(respuesta);
    } catch (err: any) {
      console.error('Error en el login:', err);
      setError('Credenciales incorrectas o el servidor no responde.');
    }
  };

  // Todo lo que está dentro de 'return (...)' es JSX (parecido a HTML, pero dentro de TypeScript/React).
  return (
    <div className="login-container">
      <div className="login-header">
        <LogoLeon size={54} />
        <h2 className="login-title">Iniciar Sesión</h2>
      </div>

      {/* Renderizado condicional: solo muestra el <p> si 'error' tiene algún texto. */}
      {error && <p className="error-message">{error}</p>}

      {/* Vincula el envío del formulario a 'manejarEnvio'. */}
      <form onSubmit={manejarEnvio}>
        <div className="form-group">
          <label>Correo Electrónico:</label>
          <input
            type="email"
            name="correo" // Debe coincidir con la clave 'correo' en el estado 'formulario'.
            value={formulario.correo} // Input controlado: su valor siempre refleja el estado de React.
            onChange={registrarCambio} // Escucha cada tecla que escribe el usuario.
            required // Validación básica del navegador: no envía si está vacío.
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label>Contraseña:</label>
          <input
            type="password" // Oculta los caracteres con puntos en pantalla.
            name="password" // Coincide con la clave 'password' del estado y del backend.
            value={formulario.password}
            onChange={registrarCambio}
            required
            className="form-input"
          />
        </div>

        <button type="submit" className="btn-submit">
          Ingresar
        </button>
      </form>

      {/* Solo muestra este enlace si se recibió la función 'alIrARegistro'. */}
      {alIrARegistro && (
        <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem' }}>
          ¿No tienes cuenta?{' '}
          <button
            type="button" // 'type="button"' evita que este botón intente enviar el formulario.
            onClick={alIrARegistro}
            style={{
              background: 'none',
              border: 'none',
              color: '#7B84CC',
              fontWeight: 'bold',
              cursor: 'pointer',
              textDecoration: 'underline',
            }}
          >
            Crear cuenta
          </button>
        </p>
      )}
    </div>
  );
};
