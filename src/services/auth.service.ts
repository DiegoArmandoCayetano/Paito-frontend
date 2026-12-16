// Importamos solo los tipos ('import type') para que TypeScript valide los datos sin dejar código extra al compilar.
import type { UsuarioLogin, UsuarioRegistro, UsuarioRespuesta } from '../types/auth.types';

// Lee la URL del backend desde variables de entorno (útil en producción);
// si no existe, usa 'http://localhost:8080/api' para trabajar en tu PC.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

// Objeto que agrupa las funciones relacionadas con autenticación.
export const authService = {
  // Función asíncrona ('async') porque esperar la respuesta de red toma tiempo y no debe congelar la pantalla.
  registrar: async (datos: UsuarioRegistro): Promise<UsuarioRespuesta> => {
    // 'await' pausa esta función hasta que el backend responda a la petición POST en /api/usuarios.
    const respuesta = await fetch(`${API_URL}/usuarios`, {
      method: 'POST', // Método HTTP usado para crear un recurso nuevo.
      headers: {
        'Content-Type': 'application/json', // Le avisa a Spring Boot que el cuerpo va en formato JSON.
      },
      // Convierte el objeto JavaScript 'datos' a una cadena de texto JSON para enviarlo por la red.
      body: JSON.stringify(datos),
    });

    // 'respuesta.ok' es true si el código HTTP está entre 200 y 299 (ej. 200 OK o 201 Created).
    if (!respuesta.ok) {
      // Lee el mensaje de error enviado por el servidor como texto plano.
      const textoError = await respuesta.text();
      // Lanza un error para que el bloque 'catch' del componente lo capture y muestre al usuario.
      throw new Error(textoError || `Error en registro: ${respuesta.status}`);
    }

    // Convierte la respuesta JSON del servidor en un objeto JavaScript/TypeScript y lo retorna.
    return await respuesta.json();
  },

  // Función asíncrona para validar credenciales contra el endpoint /api/usuarios/login.
  login: async (credenciales: UsuarioLogin): Promise<UsuarioRespuesta> => {
    const respuesta = await fetch(`${API_URL}/usuarios/login`, {
      method: 'POST', // Enviamos correo y password en el cuerpo (no en la URL por seguridad).
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(credenciales),
    });

    if (!respuesta.ok) {
      const textoError = await respuesta.text();
      throw new Error(textoError || `Error en login: ${respuesta.status}`);
    }

    return await respuesta.json();
  },
};
