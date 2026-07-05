export interface UsuarioLogin {
    correo: string;
    contrasena: string;
}

export interface UsuarioRegistro {
    nombre: string;
    telefono: string;
    correo: string;
    contrasena: string;
    rol: 'CLIENTE' | 'ARTISTA'; // TypeScript restringe que solo existan estos dos roles
}