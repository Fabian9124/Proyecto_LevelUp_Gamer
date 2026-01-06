import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import './Inventario.css';

export function Inventario() {
    const [productos, setProductos] = useState([]);
    const [categorias, setCategorias] = useState([]);
    const [totalProductos, setTotalProductos] = useState(0);

    const cargarProductos = async () => {
        try {
            const response = await fetch('http://localhost:8082/api/productos');
            if (!response.ok) throw new Error('Error en la respuesta del servidor');

            const data = await response.json();
            setProductos(data);
        } catch (error) {
            console.error('Error al cargar los productos:', error);
        }
    };

    const cargarCategorias = async () => {
        try {
            const response = await fetch('http://localhost:8082/api/categorias');
            if (!response.ok) throw new Error('Error al cargar categorías');

            const data = await response.json();
            setCategorias(data);
        } catch (error) {
            console.error('Error al cargar categorías:', error);
        }
    };

    const cargarTotalProductos = async () => {
        try {
            const response = await fetch('http://localhost:8082/api/productos/contar');
            if (!response.ok) throw new Error('Error al contar productos');

            const data = await response.json();
            setTotalProductos(data);
        } catch (error) {
            console.error('Error al cargar el conteo de productos:', error);
        }
    };

    useEffect(() => {
        cargarProductos();
        cargarCategorias();
        cargarTotalProductos();
    }, []);

    const cambiarEstado = (id, nombre) => {
        if (window.confirm(`¿Estás seguro de que deseas cambiar el estado del producto "${nombre}"?`)) {
            fetch(`http://localhost:8082/api/productos/producto/${id}`, {
                method: 'PATCH',
            })
                .then(response => {
                    if (!response.ok) {
                        throw new Error('Error al cambiar el estado del producto');
                    }
                })
                .then(() => {
                    alert(`El estado del producto "${nombre}" ha sido actualizado.`);
                    cargarProductos();
                    cargarTotalProductos(); // ✅ actualiza también el contador
                })
                .catch(error => {
                    console.error('Error al cambiar el estado del producto:', error);
                    alert('Error al cambiar el estado del producto');
                });
        }
    };

    return (
        <div className="container mt-4">
            <h2 className="mb-0">Inventario de Productos</h2>

            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
                <Link className="btn btn-success btn-sm btn_crear" to="/crear_producto">
                    Crear Producto
                </Link>
            </div>

            <div className="card p-3 d-none d-md-block table-container">
                <table className="table table-hover align-middle text-center">
                    <thead className="table-light">
                        <tr>
                            <th>Imagen</th>
                            <th>ID</th>
                            <th>Nombre</th>
                            <th>Descripción</th>
                            <th>Precio</th>
                            <th>Categoría</th>
                            <th>Stock</th>
                            <th>Fecha creación</th>
                            <th>Editar</th>
                            <th>Estado</th>
                        </tr>
                    </thead>
                    <tbody>
                        {productos.map((producto) => (
                            <tr key={producto.id}>
                                <td style={{ width: '90px' }}>
                                    {producto.imagen ? (
                                        <img
                                            key={`img-${producto.id}-${producto.imagen}`}
                                            src={`http://localhost:8082/imagenes/${producto.imagen}?t=${Date.now()}`}
                                            alt={producto.nombre}
                                            className="img-fluid rounded shadow-sm"
                                            style={{
                                                width: '70px',
                                                height: '70px',
                                                objectFit: 'cover',
                                                display: 'block',
                                                margin: '0 auto'
                                            }}
                                            onError={(e) => {
                                                e.target.onerror = null;
                                                e.target.src = '/no-image.png';
                                            }}
                                            loading="lazy"
                                        />
                                    ) : (
                                        <span className="text-muted">Sin imagen</span>
                                    )}
                                </td>

                                <td>{producto.id}</td>
                                <td>{producto.nombre}</td>
                                <td className="text-truncate" style={{ maxWidth: '200px' }}>{producto.descripcion}</td>
                                <td>${producto.precio}</td>
                                <td>{producto.categoria?.nombre}</td>
                                <td>{producto.stock}</td>
                                <td>{producto.fechaCreacion}</td>
                                <td>
                                    <Link
                                        className="btn btn-outline-primary btn-sm"
                                        to={`/editar_producto/${producto.id}`}
                                    >
                                        Editar
                                    </Link>
                                </td>
                                <td>
                                    <button
                                        onClick={() => cambiarEstado(producto.id, producto.nombre)}
                                        className={`btn btn-sm ${producto.estado ? 'btn-outline-danger' : 'btn-outline-success'}`}
                                    >
                                        {producto.estado ? 'Desactivar' : 'Activar'}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <div className="d-md-none cards-container">
                {productos.map((producto) => (
                    <div key={producto.id} className="card mb-3 shadow-sm">
                        <div className="row g-0 align-items-center">
                            <div className="col-4">
                                <img
                                    key={`img-mobile-${producto.id}-${producto.imagen}`}
                                    src={`http://localhost:8082/imagenes/${producto.imagen}?t=${Date.now()}`}
                                    alt={producto.nombre}
                                    className="img-thumbnail img-fluid"
                                    style={{ width: '70px', height: '70px', objectFit: 'cover' }}
                                    onError={(e) => {
                                        e.target.onerror = null;
                                        e.target.src = '/no-image.png';
                                    }}
                                    loading="lazy"
                                />
                            </div>
                            <div className="col-8">
                                <div className="card-body">
                                    <h6 className="card-title">{producto.nombre}</h6>
                                    <p className="card-text mb-1 small text-muted">{producto.descripcion}</p>
                                    <p className="mb-1"><strong>Precio:</strong> ${producto.precio}</p>
                                    <p className="mb-1"><strong>Stock:</strong> {producto.stock}</p>
                                    <p className="mb-2"><strong>Categoría:</strong> {producto.categoria?.nombre}</p>

                                    <div className="d-flex justify-content-between">
                                        <Link
                                            className="btn btn-outline-primary btn-sm"
                                            to={`/editar_producto/${producto.id}`}
                                        >
                                            Editar
                                        </Link>
                                        <button
                                            onClick={() => cambiarEstado(producto.id, producto.nombre)}
                                            className={`btn btn-sm ${producto.estado ? 'btn-outline-danger' : 'btn-outline-success'}`}
                                        >
                                            {producto.estado ? 'Desactivar' : 'Activar'}
                                        </button>
                                    </div>
                                    
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <div className="mt-4 text fw-bold fs-5">
                Total de productos: <span className="text-primary">{totalProductos}</span>
            </div>
        </div>
        
    );
}
