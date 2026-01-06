import { useState } from "react";

export function ContactoForm() {
    const [formData, setFormData] = useState({
        nombre: "",
        email: "",
        telefono: "",
        mensaje: "",
    });

    const [tocado, setTocado] = useState({
        nombre: false,
        email: false,
        telefono: false,
        mensaje: false,
    });

    const [alertaExito, setAlertaExito] = useState(false);
    const [alertaError, setAlertaError] = useState(false);

    const regexNombre = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]{3,100}$/;
    const regexEmail = /^[\w.-]+@(duoc\.cl|profesor\.duoc\.cl|gmail\.com)$/;
    const regexTelefono = /^[0-9]{8,12}$/;

    const validarNombre = () =>
        regexNombre.test(formData.nombre.trim()) && formData.nombre.trim().length <= 100;

    const validarEmail = () =>
        regexEmail.test(formData.email.trim()) && formData.email.trim().length <= 100;

    const validarTelefono = () => regexTelefono.test(formData.telefono.trim());

    const validarMensaje = () =>
        formData.mensaje.trim().length >= 10 && formData.mensaje.trim().length <= 500;

    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData({ ...formData, [id]: value });
    };

    const handleBlur = (e) => {
        const { id } = e.target;
        setTocado({ ...tocado, [id]: true });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setTocado({ nombre: true, email: true, telefono: true, mensaje: true });
        setAlertaExito(false);
        setAlertaError(false);

        if (validarNombre() && validarEmail() && validarTelefono() && validarMensaje()) {
            try {
                const response = await fetch("http://localhost:8083/api/contactos", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    body: JSON.stringify(formData),
                });

                if (response.ok) {
                    setAlertaExito(true);
                    setFormData({ nombre: "", email: "", telefono: "", mensaje: "" });
                    setTocado({ nombre: false, email: false, telefono: false, mensaje: false });
                    setTimeout(() => setAlertaExito(false), 3000);
                } else {
                    throw new Error("Error al enviar el formulario");
                }
            } catch (error) {
                console.error("Error al enviar los datos:", error);
                setAlertaError(true);
                setTimeout(() => setAlertaError(false), 4000);
            }
        }
    };

    return (
        <>
            <div
                className="d-flex flex-column align-items-center justify-content-center"
                style={{ minHeight: "60vh", marginTop: "50px", marginBottom: "20px" }}
            >
                <img
                    src="src/assets/img/Logo.png"
                    alt="Logo Level-Up Gamer"
                    width="150px"
                    className="mb-3"
                />
                <h2
                    className="mb-4"
                    style={{ fontFamily: "'Orbitron', sans-serif", fontWeight: "bolder" }}
                >
                    Level-Up Gamer
                </h2>

                <div
                    className="card shadow-lg p-4 w-100"
                    id="tarjeta_contacto"
                    style={{
                        maxWidth: "700px",
                        width: "90%",
                    }}
                >
                    <h2
                        className="text-center my-4"
                        style={{ fontFamily: "'Orbitron', sans-serif", fontWeight: "bolder" }}
                    >
                        Contáctanos
                    </h2>

                    <form className="form-contacto" noValidate onSubmit={handleSubmit}>
                        {/* NOMBRE */}
                        <div className="mb-3">
                            <label htmlFor="nombre" className="form-label">
                                Nombre
                            </label>
                            <input
                                type="text"
                                id="nombre"
                                className={`form-control ${
                                    tocado.nombre
                                        ? validarNombre()
                                            ? "is-valid"
                                            : "is-invalid"
                                        : ""
                                }`}
                                placeholder="Nombre"
                                value={formData.nombre}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                style={{ fontFamily: "'Roboto', sans-serif" }}
                            />
                            {tocado.nombre && !validarNombre() && (
                                <div className="invalid-feedback d-block">
                                    El nombre debe tener al menos 3 letras y no contener números.
                                </div>
                            )}
                        </div>

                        {/* EMAIL */}
                        <div className="mb-3">
                            <label htmlFor="email" className="form-label">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                className={`form-control ${
                                    tocado.email
                                        ? validarEmail()
                                            ? "is-valid"
                                            : "is-invalid"
                                        : ""
                                }`}
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                style={{ fontFamily: "'Roboto', sans-serif" }}
                            />
                            {tocado.email && !validarEmail() && (
                                <div className="invalid-feedback d-block">
                                    Ingrese un correo válido (duoc.cl, profesor.duoc.cl o gmail.com).
                                </div>
                            )}
                        </div>

                        {/* TELÉFONO */}
                        <div className="mb-3">
                            <label htmlFor="telefono" className="form-label">
                                Teléfono
                            </label>
                            <input
                                type="tel"
                                id="telefono"
                                className={`form-control ${
                                    tocado.telefono
                                        ? validarTelefono()
                                            ? "is-valid"
                                            : "is-invalid"
                                        : ""
                                }`}
                                placeholder="Ej: 987654321"
                                value={formData.telefono}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                style={{ fontFamily: "'Roboto', sans-serif" }}
                            />
                            {tocado.telefono && !validarTelefono() && (
                                <div className="invalid-feedback d-block">
                                    El teléfono debe contener solo números (8 a 12 dígitos).
                                </div>
                            )}
                        </div>

                        {/* MENSAJE */}
                        <div className="mb-3">
                            <label htmlFor="mensaje" className="form-label">
                                Mensaje
                            </label>
                            <textarea
                                id="mensaje"
                                rows="4"
                                className={`form-control ${
                                    tocado.mensaje
                                        ? validarMensaje()
                                            ? "is-valid"
                                            : "is-invalid"
                                        : ""
                                }`}
                                placeholder="Escribe tu mensaje aquí..."
                                value={formData.mensaje}
                                onChange={handleChange}
                                onBlur={handleBlur}
                                style={{ fontFamily: "'Roboto', sans-serif" }}
                            />
                            {tocado.mensaje && !validarMensaje() && (
                                <div className="invalid-feedback d-block">
                                    El mensaje debe tener al menos 10 caracteres.
                                </div>
                            )}
                        </div>

                        {/* BOTÓN */}
                        <button type="submit" className="btn btn-primary" id="boton_enviar">
                            Enviar
                        </button>

                        {/* ALERTAS */}
                        {alertaExito && (
                            <div className="alert alert-success mt-3 text-center">
                                Tu mensaje ha sido enviado con éxito. ¡Gracias por contactarnos!
                            </div>
                        )}

                        {alertaError && (
                            <div className="alert alert-danger mt-3 text-center">
                                Ocurrió un error al enviar el mensaje. Intenta nuevamente.
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </>
    );
}
