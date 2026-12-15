import React, { useState } from 'react';
import { authService } from '../../services/auth.service';
import { type UsuarioLogin } from '../../types/auth.types';
import { LogoLeon } from '../../components/LogoLeon';
import './Login.css';

export const Login = () => {
    const [formulario, setFormulario] = useState<UsuarioLogin>({
        correo: '',
        contraseña: ''
    });

    const [error, setError] = useState<string | null>(null);

    const registrarCambio = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormulario({
            ...formulario,
            [name]: value
        });
    };

    const manejarEnvio = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);

        try {
            console.log("Enviando datos al backend de Paito:", formulario);
            const respuesta = await authService.login(formulario);
            alert("¡Login exitoso! Bienvenido de nuevo.");
            console.log("Respuesta de tu backend:", respuesta);
        } catch (err: any) {
            console.error("Error en el login:", err);
            setError("Credenciales incorrectas o el servidor no responde.");
        }
    };

    return (
        <div className="login-container">
            <div className="login-header">
                <LogoLeon size={54} />
                <h2 className="login-title">Iniciar Sesión</h2>
            </div>
            
            {error && <p className="error-message">{error}</p>}

            <form onSubmit={manejarEnvio}>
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
                        name="contraseña"
                        value={formulario.contraseña}
                        onChange={registrarCambio}
                        required
                        className="form-input"
                    />
                </div>

                <button type="submit" className="btn-submit">
                    Ingresar
                </button>
            </form>
        </div>
    );
};
