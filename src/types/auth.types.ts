export interface UsuarioLogin {
    correo: string;
    contraseña: string;
}

export interface UsuarioRegistro {
    nombre: string;
    telefono: string;
    correo: string;
    contraseña: string;
    rol: 'CLIENTE' | 'ARTISTA'; // TypeScript restringe que solo existan estos dos roles
}
