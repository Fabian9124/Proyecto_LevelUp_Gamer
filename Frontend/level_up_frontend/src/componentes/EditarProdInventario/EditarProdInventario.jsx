import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

export function EditarProdInventario() {

    const { id } = useParams();
    const navigate = useNavigate();
    const productoId = parseInt(id);

    const [producto, setProducto] = useState({
        nombre: '',
        descripcion: '',
        precio: '',
        stock: '',
        Imagen: ''
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        const fetchProducto = async () => {
            try {
                const response = await fetch(`http://localhost:8082/api/productos/producto/${productoId}`);
                if (!response.ok) throw new Error('Error al cargar el producto');

                const data = await response.json();
                setProducto(data);
            } catch (error) {
                console.error('Error al cargar el producto:', error);
                setError('No se pudo cargar el producto.');
            } finally {
                setLoading(false);
            }
        };

        fetchProducto();
    }, [productoId]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setProducto((prev) => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError(null);
        setSuccess(false);

        try {
            const response = await fetch(`http://localhost:8082/api/productos/${productoId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(producto),
            });

            if (!response.ok) throw new Error('Error al guardar el producto');

            setSuccess(true);
            navigate('/admin');
        } catch (error) {
            console.error('Error al guardar el producto:', error);
            setError('Error al guardar el producto');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <p className="text-center mt-5">Cargando producto...</p>;

    return (
        <div className="container mt-5" >
            <div className="row justify-content-center">
                <div className="col-12 col-md-8 col-lg-6">
                    <div className="card shadow-sm">
                        <div className="card-body">
                            <h4 className="card-title text-center mb-4">Editar Producto</h4>

                            {error && (
                                <div className="alert alert-danger text-center">{error}</div>
                            )}
                            {success && (
                                <div className="alert alert-success text-center">
                                    Producto guardado con éxito.
                                </div>
                            )}
                            {(producto.imagen || producto.Imagen) ? (
                                <div className="text-center mb-4">
                                    <img
                                        src={`http://localhost:8082/imagenes/${producto.imagen || producto.Imagen}`}
                                        alt={producto.nombre || 'Producto'}
                                        className="img-fluid"
                                        style={{ maxHeight: 250, objectFit: 'contain' }}
                                    />
                                </div>
                            ) : (
                                <div className="text-center mb-4 text-muted">Sin imagen disponible</div>
                            )}

                            <form onSubmit={handleSubmit}>
                                <div className="mb-3">
                                    <label className="form-label">Nombre</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        name="nombre"
                                        value={producto.nombre}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>

                                <div className="mb-3">
                                    <label className="form-label">Descripción</label>
                                    <textarea
                                        className="form-control"
                                        name="descripcion"
                                        rows="3"
                                        value={producto.descripcion}
                                        onChange={handleChange}
                                        required
                                    ></textarea>
                                </div>

                                <div className="row">
                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Precio</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            name="precio"
                                            value={producto.precio}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>

                                    <div className="col-md-6 mb-3">
                                        <label className="form-label">Stock</label>
                                        <input
                                            type="number"
                                            className="form-control"
                                            name="stock"
                                            value={producto.stock}
                                            onChange={handleChange}
                                            required
                                        />
                                    </div>
                                </div>

                                <div className="d-flex justify-content-between mt-4">
                                    <button
                                        type="button"
                                        className="btn btn-secondary"
                                        onClick={() => navigate('/admin')}
                                    >
                                        Volver
                                    </button>

                                    <button
                                        type="submit"
                                        className="btn btn-primary"
                                        disabled={saving}
                                    >
                                        {saving ? 'Guardando...' : 'Guardar Cambios'}
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}


// prueba