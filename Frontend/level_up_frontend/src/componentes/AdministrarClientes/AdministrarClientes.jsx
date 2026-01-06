import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './AdministrarClientes.css';

// Componente para administrar clientes en el panel de administración
export function AdministrarClientes() {
    const [clientes, setClientes] = useState([]);
    const [totalClientes, setTotalClientes] = useState(0);
    // Función para cargar clientes desde la API
    const cargarClientes = async () => {
        try {
            const token = localStorage.getItem('token');
            const headers = { 'Content-Type': 'application/json' };
            if (token) headers['Authorization'] = `Bearer ${token}`;

            const response = await fetch('http://localhost:8081/api/usuarios/', { headers });
            if (!response.ok) throw new Error('Error en la respuesta del servidor');

            const data = await response.json();
            setClientes(data);
        } catch (error) {
            console.error('Error al cargar los clientes:', error);
        }
    };

    // Función para cargar el total de clientes
    const cargarTotalClientes = async () => {
        try {
            const token = localStorage.getItem('token');
            const headers = { 'Content-Type': 'application/json' };
            if (token) headers['Authorization'] = `Bearer ${token}`;

            const response = await fetch('http://localhost:8081/api/usuarios/clientes/count', { headers });
            if (!response.ok) throw new Error('Error al contar los clientes');

            const data = await response.json();
            setTotalClientes(data);
        } catch (error) {
            console.error('Error al cargar el conteo de clientes:', error);
        }
    };
    // Cargar clientes al montar el componente
    useEffect(() => {
        cargarClientes();
        cargarTotalClientes();
    }, []);
    // Función para cambiar el estado activo/inactivo de un cliente
    const cambiarEstado = (id, nombre) => {
        if (window.confirm(`¿Estás seguro de que deseas cambiar el estado del cliente "${nombre}"?`)) {
            const token = localStorage.getItem('token');
            const headers = { 'Content-Type': 'application/json' };
            if (token) headers['Authorization'] = `Bearer ${token}`;

            fetch(`http://localhost:8081/api/usuarios/${id}/cambiar-estado`, {
                method: 'PATCH',
                headers
            })
            .then(response => {
                if (!response.ok) {
                    throw new Error('Error al cambiar el estado del cliente');
                }
            })
            .then(() => {
                alert(`El estado del cliente "${nombre}" ha sido actualizado.`);
                cargarClientes();
                cargarTotalClientes();
            })
            .catch(error => {
                console.error('Error al cambiar el estado del cliente:', error);
                alert('Error al cambiar el estado del cliente');
            });
        }
    };
    // Renderizar la tabla de clientes
    return (
        <div className="container mt-4">
            <h2 className="mb-0">Administrar Usuarios</h2>
            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                <Link className="btn btn-success btn-sm btn_crear" to="/crear_cliente">
                    Crear Cliente
                </Link>
            </div>

            <div className="card p-3 d-none d-md-block table-container">
                <table className="table table-hover align-middle text-center">
                    <thead className="table-light">
                        <tr>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Apellido</th>
                            <th>Correo</th>
                            <th>Teléfono</th>
                            <th>Fecha Nac.</th>
                            <th>Dirección</th>
                            <th>Región</th>
                            <th>Comuna</th>
                            <th>Editar</th>
                            <th>Estado</th>
                        </tr>
                    </thead>
                    <tbody>
                        {clientes.map(cliente => (
                            <tr key={cliente.id}>
                                <td>{cliente.id}</td>
                                <td>{cliente.nombre}</td>
                                <td>{cliente.apellido}</td>
                                <td>{cliente.correoUsuario}</td>
                                <td>{cliente.telefono}</td>
                                <td>{cliente.fechaNacimiento}</td>
                                <td className="text-truncate" style={{ maxWidth: '150px' }}>{cliente.direccion}</td>
                                <td>{cliente.region}</td>
                                <td>{cliente.comuna}</td>
                                <td>
                                    <Link className="btn btn-outline-primary btn-sm" to={`/editar_cliente/${cliente.id}`}>
                                        Editar
                                    </Link>
                                </td>
                                <td>
                                    <button
                                        onClick={() => cambiarEstado(cliente.id, `${cliente.nombre} ${cliente.apellido}`)}
                                        className={`btn btn-sm ${cliente.activo ? 'btn-outline-danger' : 'btn-outline-success'}`}>
                                        {cliente.activo ? 'Desactivar' : 'Activar'}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="d-md-none cards-container">
                {clientes.map((cliente) => (
                    <div key={cliente.id} className="card mb-3 shadow-sm">
                        <div className="row g-0 align-items-center">
                            <div className="col-12">
                                <div className="card-body">
                                    <h6 className="card-title">{cliente.nombre} {cliente.apellido}</h6>
                                    <p className="card-text mb-1 small text-muted">{cliente.correoUsuario}</p>
                                    <p className="mb-1"><strong>Teléfono:</strong> {cliente.telefono}</p>
                                    <p className="mb-1"><strong>Región:</strong> {cliente.region}</p>
                                    <p className="mb-1"><strong>Comuna:</strong> {cliente.comuna}</p>

                                    <div className="d-flex justify-content-between mt-2">
                                        <Link className="btn btn-outline-primary btn-sm" to={`/editar_cliente/${cliente.id}`}>
                                            Editar
                                        </Link>
                                        <button
                                            onClick={() => cambiarEstado(cliente.id, `${cliente.nombre} ${cliente.apellido}`)}
                                            className={`btn btn-sm ${cliente.activo ? 'btn-outline-danger' : 'btn-outline-success'}`}>
                                            {cliente.activo ? 'Desactivar' : 'Activar'}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-4 text fw-bold fs-5">
                Clientes Registrados: <span className="text-primary">{totalClientes}</span>
            </div>
        </div>
    );
}

export default AdministrarClientes;
