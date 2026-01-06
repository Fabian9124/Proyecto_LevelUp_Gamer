import { useEffect, useState } from "react";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./MostrarMsjContacto.css";


export function MostrarMsjContacto() {
    const [contactos, setContactos] = useState([]);
    const [totalMensajes, setTotalMensajes] = useState(0);

    // Cargar contactos
    const cargarContactos = async () => {
        try {
            const response = await fetch("http://localhost:8083/api/contactos");
            if (!response.ok) throw new Error("Error al obtener los contactos");

            const data = await response.json();
            setContactos(data);
        } catch (error) {
            console.error("Error al cargar los contactos:", error);
        }
    };

    // Cargar cantidad de mensajes
    const cargarTotalMensajes = async () => {
        try {
            const response = await fetch("http://localhost:8083/api/contactos/count");
            if (!response.ok) throw new Error("Error al contar los mensajes");

            const data = await response.json();
            setTotalMensajes(data);
        } catch (error) {
            console.error("Error al cargar el conteo de mensajes:", error);
        }
    };

    // Eliminar contacto
    const eliminarContacto = async (id) => {
        if (!window.confirm("¿Estás seguro de eliminar este mensaje?")) return;

        try {
            const response = await fetch(`http://localhost:8083/api/contactos/${id}`, {
                method: "DELETE",
            });

            if (response.ok) {
                setContactos(contactos.filter((c) => c.id !== id));
                setTotalMensajes((prev) => prev - 1);
            } else {
                throw new Error("Error al eliminar el contacto");
            }
        } catch (error) {
            console.error("Error al eliminar el mensaje:", error);
        }
    };

    // Cargar datos al montar el componente
    useEffect(() => {
        cargarContactos();
        cargarTotalMensajes();
    }, []);

    return (
        <div className="container my-5">
            <h2
                className="mb-4 text-center"
                style={{ fontFamily: "'Orbitron', sans-serif", fontWeight: "bolder" }}
            >
                Mensajes de Contacto
            </h2>

            {contactos.length === 0 ? (
                <div className="alert alert-info text-center">
                    No hay mensajes recibidos aún.
                </div>
            ) : (

                <div className="card p-3 d-none d-md-block table-container">
                    <table className="table  table-hover align-middle">
                        <thead className="table-light text-center">
                            <tr>
                                <th>ID</th>
                                <th>Nombre</th>
                                <th>Email</th>
                                <th>Teléfono</th>
                                <th>Mensaje</th>
                                <th>Acciones</th>
                            </tr>
                        </thead>
                        <tbody>
                            {contactos.map((c) => (
                                <tr key={c.id}>
                                    <td className="text-center">{c.id}</td>
                                    <td>{c.nombre}</td>
                                    <td>{c.email}</td>
                                    <td>{c.telefono}</td>
                                    <td>{c.mensaje}</td>
                                    <td className="text-center">
                                        <button
                                            className="btn btn-outline-danger btn-sm"
                                            onClick={() => eliminarContacto(c.id)}
                                        >
                                            Eliminar
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

            )}

            <div className="mt-4 text fw-bold fs-5">
                Total de mensajes: <span className="text-primary">{totalMensajes}</span>
            </div>
        </div>
    );
}
