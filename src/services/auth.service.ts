
import type { UsuarioLogin, UsuarioRegistro } from '../types/auth.types';

const API_URL = 'http://localhost:8080/api';

export const authService = {
  login: async (credenciales: UsuarioLogin) => {
    const respuesta = await fetch(`${API_URL}/usuarios/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credenciales),
    });

    if (!respuesta.ok) {
      throw new Error(`Error en login: ${respuesta.status}`);
    }

    return await respuesta.json();
  },

  registro: async (datos: UsuarioRegistro) => {
    const respuesta = await fetch(`${API_URL}/usuarios/registro`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(datos),
    });

    if (!respuesta.ok) {
      throw new Error(`Error en registro: ${respuesta.status}`);
    }

    return await respuesta.json();
  },
};