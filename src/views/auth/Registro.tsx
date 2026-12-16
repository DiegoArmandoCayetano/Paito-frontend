import React, { useState } from 'react';
import { authService } from '../../services/auth.service';
import type { UsuarioRegistro, UsuarioRespuesta } from '../../types/auth.types';
import { LogoLeon } from '../../components/LogoLeon';
import './Login.css';

interface RegistroProps {
  alRegistrarse?: (usuario: UsuarioRespuesta) => void;
  alIrALogin?: () => void;
}

export const Registro = ({ alRegistrarse, alIrALogin }: RegistroProps) => {
  // Obtiene la fecha de hoy en formato ISO ('2026-12-16T...') y toma solo la parte de fecha ('YYYY-MM-DD').
  const hoy = new Date().toISOString().split('T')[0];

  // Estado inicial con todos los campos requeridos para crear el registro.
  const [formulario, setFormulario] = useState<UsuarioRegistro>({
    nombre: '',
    apellido: '',
    correo: '',
    password: '',
    telefono: '',
    fechaRegistro: hoy,
    estadoUsuario: 'ACTIVO',
  });

  const [error, setError] = useState<string | null>(null);
  const [exito, setExito] = useState<string | null>(null);

  const registrarCambio = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormulario({
      ...formulario,
      [name]: value,
    });
  };

  const manejarEnvio = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setExito(null);

    try {
      // Calcula la fecha actual justo al enviar por si la pantalla estuvo abierta cambiando de día,
      // y envía el objeto completo a POST /api/usuarios.
      const creado = await authService.registrar({
        ...formulario,
        fechaRegistro: new Date().toISOString().split('T')[0],
      });

      setExito(`Usuario ${creado.nombre} registrado correctamente.`);
      alRegistrarse?.(creado);
    } catch (err: any) {
      console.error('Error en registro:', err);
      setError(err.message || 'No se pudo registrar el usuario.');
    }
  };

  return (
    <div className="login-container">
      <div className="login-header">
        <LogoLeon size={54} />
        <h2 className="login-title">Registrarse</h2>
      </div>

      {/* Mensajes condicionales de error o confirmación */}
      {error && <p className="error-message">{error}</p>}
      {exito && (
        <p style={{ color: '#2e7d32', textAlign: 'center', marginBottom: '0.75rem' }}>
          {exito}
        </p>
      )}

      <form onSubmit={manejarEnvio}>
        <div className="form-group">
          <label>Nombre:</label>
          <input
            type="text"
            name="nombre"
            value={formulario.nombre}
            onChange={registrarCambio}
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label>Apellido:</label>
          <input
            type="text"
            name="apellido"
            value={formulario.apellido}
            onChange={registrarCambio}
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label>Teléfono:</label>
          <input
            type="text"
            name="telefono"
            value={formulario.telefono}
            onChange={registrarCambio}
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label>Correo Electrónico:</label>
          <input
            type="email"
            name="correo"
            value={formulario.correo}
            onChange={registrarCambio}
            required
            className="form-input"
          />
        </div>

        <div className="form-group">
          <label>Contraseña:</label>
          <input
            type="password"
            name="password"
            value={formulario.password}
            onChange={registrarCambio}
            required
            className="form-input"
          />
        </div>

        <button type="submit" className="btn-submit">
          Registrarme
        </button>
      </form>

      {alIrALogin && (
        <p style={{ textAlign: 'center', marginTop: '1rem', fontSize: '0.9rem' }}>
          ¿Ya tienes cuenta?{' '}
          <button
            type="button"
            onClick={alIrALogin}
            style={{
              background: 'none',
              border: 'none',
              color: '#7B84CC',
              fontWeight: 'bold',
              cursor: 'pointer',
              textDecoration: 'underline',
            }}
          >
            Iniciar sesión
          </button>
        </p>
      )}
    </div>
  );
};
