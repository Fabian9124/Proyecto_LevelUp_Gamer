import React, { useState, useRef, useEffect } from "react";
import { getToken, isTokenValid, setToken as saveToken } from '../../utils/auth';
import { useNavigate } from "react-router-dom";
import logo from "../../assets/img/Logo.png";
import "./Login.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
// Componente LoginBody que maneja el formulario de inicio de sesión
export function LoginBody() {
    // Endpoints
    const AUTH_URL = "http://localhost:8081/auth";
    const USERS_URL = "http://localhost:8081/api/usuarios";
    // Expresión regular para validar correos permitidos
    const correoRegex = /^[a-zA-Z0-9._%+-]{1,64}@(duocuc\.cl|profesor\.duoc\.cl|gmail\.com|levelup\.cl)$/;
    // Estados del formulario y validaciones
    const [correo, setCorreo] = useState("");
    const [pass, setPass] = useState("");
    const [correoValido, setCorreoValido] = useState(null);
    const [passValido, setPassValido] = useState(null);
    const [mensajeError, setMensajeError] = useState("");
    const [mensajeExito, setMensajeExito] = useState("");
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    // Navegación entre páginas
    const navigate = useNavigate();
    // If user already has a valid token, keep them on their session page
    useEffect(() => {
        try {
            const token = getToken();
            if (!token) return;
            if (!isTokenValid(token)) return;
            // determine stored session and redirect accordingly
            const sesionUsuario = localStorage.getItem('sesionUsuario');
            const sesionCliente = localStorage.getItem('sesionCliente');
            const sesion = localStorage.getItem('sesion');
            const usuario = localStorage.getItem('usuario');
            const s = sesionUsuario || sesionCliente || sesion || usuario;
            if (s) {
                try {
                    const obj = JSON.parse(s);
                    const role = (obj.rol || obj.role || '').toString().toLowerCase();
                    if (role.includes('admin')) navigate('/admin');
                    else navigate('/cliente');
                } catch (e) {
                    navigate('/cliente');
                }
            }
        } catch (_) {}
    }, [navigate]);
    const passRef = useRef(null);
    // Validar formato de correo electrónico
    function validarCorreoLogin(valor = correo) {
        const ok = correoRegex.test(valor.trim());
        setCorreoValido(ok);
        return ok;
    }

    // Autenticar usuario contra el backend
    async function autenticarBackend() {
        setLoading(true);
        try {
            // 1) Solicitar token al endpoint /auth/login
            const tokenRes = await fetch(`${AUTH_URL}/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ username: correo.trim(), password: pass.trim() })
            });

            if (!tokenRes.ok) {
                if (tokenRes.status === 401) return { ok: false, message: "Correo o Contraseña incorrectos" };
                const text = await tokenRes.text().catch(() => null);
                return { ok: false, message: text || `Error del servidor (${tokenRes.status})` };
            }

            const tokenJson = await tokenRes.json().catch(() => null);
            const token = tokenJson?.token || null;
            if (!token) return { ok: false, message: 'No se recibió token del servidor.' };

            // 2) Con el token obtenido, solicitar el usuario (tu backend ya tiene /api/usuarios/authenticate)
            //    Usamos las credenciales que el usuario ingresó para obtener el objeto Usuario
            const userRes = await fetch(`${USERS_URL}/authenticate`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "Authorization": `Bearer ${token}`
                },
                body: JSON.stringify({ correoUsuario: correo.trim(), contrasena: pass.trim() })
            });

            if (!userRes.ok) {
                const text = await userRes.text().catch(() => null);
                return { ok: false, message: text || `Error al obtener usuario (${userRes.status})` };
            }

            const usuario = await userRes.json().catch(() => null);
            if (!usuario) return { ok: false, message: "Respuesta inesperada al obtener usuario." };

            return { ok: true, data: usuario, token };
        } catch (err) {
            return { ok: false, message: "Error de conexión con el servidor." };
        } finally {
            setLoading(false);
        }
    }
    // Manejar envío del formulario de login
    async function handleSubmit(e) {
        e.preventDefault();
        setMensajeError("");
        setMensajeExito("");
        setPassValido(null);
        // Validar correo y contraseña antes de autenticar
        if (!validarCorreoLogin()) return;
        if (!pass || pass.trim().length < 1) {
            setPassValido(false);
            if (passRef.current) passRef.current.focus();
            return;
        }
        // Autenticar contra el backend
        const resp = await autenticarBackend();
        if (!resp.ok) {
            const friendly = "Correo o Contraseña incorrectos, ingreselo nuevamente";
            setMensajeError(friendly);
            setPassValido(false);
            if (passRef.current) passRef.current.focus();
            // Desaparecer el mensaje después de 3 segundos
            setTimeout(() => setMensajeError(""), 3000);
            return;
        }
        // Guardar sesión en localStorage según el rol del usuario
        const usuario = resp.data;
        const token = resp.token;
        try {
            const copy = { ...usuario };
            delete copy.contrasena;
            const rolLower = (usuario.rol || usuario.role || "").toString().toLowerCase();
            // Escribir claves específicas por rol
            if (rolLower.includes('admin')) {
                localStorage.setItem('sesionUsuario', JSON.stringify(copy));
            } else {
                localStorage.setItem('sesionCliente', JSON.stringify(copy));
            }
            // Además mantener compatibilidad con claves anteriores
            localStorage.setItem('sesion', JSON.stringify(copy));
            localStorage.setItem('usuario', JSON.stringify(copy));
            // Si el backend devolvió un token JWT, guardarlo también (clave: 'token')
            if (token) {
                saveToken(token);
            }
        } catch (_) { }
        // Mostrar mensaje de éxito y redirigir según rol
        setMensajeExito("¡Login exitoso!");
        setPassValido(true);
        // Redirigir después de un breve retraso para mostrar el mensaje
        setTimeout(() => {
            setMensajeExito("");
            const rol = (usuario.rol || usuario.role || "").toString().toLowerCase();
            if (rol.includes("admin")) navigate("/admin");
            else navigate("/cliente");
        }, 900);
        // Limpiar formulario
        setCorreo("");
        setPass("");
        setCorreoValido(null);
        setPassValido(null);
    }
    // Renderizar el formulario de login
    return (
        <div>
            <div className="d-flex flex-column align-items-center justify-content-center py-2">
                <img src={logo} alt="Logo" width={150} />
                <h2 style={{ marginTop: 6 }}>Level-Up Gamer!</h2>
            </div>

            <div className="d-flex justify-content-center align-items-center" style={{ minHeight: "10vh", backgroundColor: "#000000" }}>
                <div className="card shadow-lg p-5" style={{ maxWidth: 700, width: "100%", marginTop: 10, backgroundColor: "#ffffff" }}>
                    <h3 className="text-center my-4" style={{ fontFamily: "Orbitron, sans-serif", fontWeight: "bolder", color: "#000000" }}>
                        Iniciar Sesión
                    </h3>

                    <form id="loginForm" noValidate onSubmit={handleSubmit}>
                        <div className="mb-3">
                            <label htmlFor="correo" className="form-label etiqueta-formato"></label>
                            <input
                                type="email"
                                id="correo"
                                className={`form-control input-formato ${correoValido === true ? "is-valid" : ""} ${correoValido === false ? "is-invalid" : ""}`}
                                placeholder="Correo de Usuario"
                                value={correo}
                                onChange={(e) => {
                                    setCorreo(e.target.value);
                                    validarCorreoLogin(e.target.value);
                                }}
                                required
                                disabled={loading}
                            />
                            <div className="invalid-feedback">
                                {correoValido === false ? "Ingrese un correo válido (duocuc.cl, profesor.duoc.cl, gmail.com, levelup.cl)." : ""}
                            </div>
                        </div>

                        <div className="mb-3">
                            <label htmlFor="pass" className="form-label etiqueta-formato"></label>
                            <div className="input-with-icons">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    id="pass"
                                    ref={passRef}
                                    className={`form-control input-formato ${passValido === true ? "is-valid" : ""} ${passValido === false ? "is-invalid" : ""}`}
                                    placeholder="Contraseña"
                                    title="Escriba aquí su contraseña"
                                    value={pass}
                                    onChange={(e) => {
                                        setPass(e.target.value);
                                        if (passValido !== null) setPassValido(null);
                                    }}
                                    required
                                    disabled={loading}
                                />

                                <i
                                    className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'} toggle-pass`}
                                    role="button"
                                    tabIndex={0}
                                    aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
                                    onClick={() => { if (!loading) setShowPassword((s) => !s); }}
                                    onKeyDown={(e) => { if (!loading && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setShowPassword(s => !s); } }}
                                    aria-hidden={false}
                                />
                            </div>
                            <div className="invalid-feedback">{(passValido === false && !mensajeError) ? "Contraseña incorrecta." : ""}</div>
                        </div>

                        {mensajeError && <div className="alert alert-danger">{mensajeError}</div>}
                        {mensajeExito && <div className="alert alert-success">{mensajeExito}</div>}

                        <div className="d-grid mb-3 mt-4">
                            <button type="submit" className="btn btn-electric-blue" disabled={loading}>
                                {loading ? "Entrando..." : "Iniciar Sesión"}
                            </button>
                        </div>

                        <div className="text-center mt-5">
                            <a href="#" className="d-block mb-1">¿Olvidaste tu contraseña?</a>
                            <button type="button" className="btn btn-link p-0" onClick={() => navigate("/registro")} disabled={loading}>
                                Crear cuenta nueva
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}