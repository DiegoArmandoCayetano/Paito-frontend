
import axios from 'axios';
import type{UsuarioLogin, UsuarioRegistro} from '../types/auth.types';

// 1. Definimos la URL base de tu backend de Spring Boot
const API_URL ='http:localhost:8080/api';

export const authService={

    // Función para enviar los datos del Login
    login:async(credenciales:UsuarioLogin)=>{
    // Hace un POST invisible a http://localhost:8080/api/usuarios/login
    const respuesta = await axios.post(`${API_URL}/usuarios/login`,credenciales);
    return respuesta.data;// Aquí viene lo que responda tu backend (el usuario)
    },

    // Función para enviar los datos de Registro
    registro:async(datos:UsuarioRegistro)=>{
        // Hace un POST invisible a http://localhost:8080/api/usuarios/registro
        const respuesta = await axios.post(`${API_URL}/usuarios/registro`,datos);
        return respuesta.data;
    }
};