// 'export' permite que otros archivos (como Login.tsx, Registro.tsx o auth.service.ts) importen estos tipos.
// 'interface' define la forma exacta que debe tener un objeto en TypeScript.

// Molde para los datos que se envían al iniciar sesión.
// Coincide con 'correo' y 'password' de la entidad Usuario en Spring Boot.
export interface UsuarioLogin {
  correo: string;   // Texto obligatorio para el correo del usuario.
  password: string; // Texto obligatorio para la contraseña.
}

// Molde para los datos que se envían al crear una cuenta nueva.
// Refleja las columnas principales de la tabla 'usuarios' en el backend.
export interface UsuarioRegistro {
  nombre: string;
  apellido: string;
  correo: string;
  password: string;
  telefono: string;
  fechaRegistro: string; // Se envía como texto 'YYYY-MM-DD' para que Java lo convierta a LocalDate.
  estadoUsuario: 'ACTIVO' | 'INACTIVO' | 'BLOQUEADO'; // Unión literal: solo permite uno de estos textos exactos.
}

// Molde para la respuesta que devuelve el backend cuando un usuario existe o se acaba de registrar.
export interface UsuarioRespuesta {
  idUsuario: number;       // Identificador numérico generado por la base de datos.
  nombre: string;
  apellido: string;
  correo: string;
  telefono?: string;      // El signo '?' indica que este campo es opcional en la respuesta.
  fechaRegistro?: string; // Opcional por si el backend no lo incluye en alguna respuesta.
  estadoUsuario?: string; // Opcional.
}
