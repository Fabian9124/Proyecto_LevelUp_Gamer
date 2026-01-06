import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './MisCompras.css';

const API_URL = 'http://localhost:8082/api/ventas/mias';

export default function MisCompras() {
    const navigate = useNavigate();
    const [compras, setCompras] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [compraExpandida, setCompraExpandida] = useState(null);

    useEffect(() => {
        cargarCompras();
    }, []);

    const cargarCompras = async () => {
        setLoading(true);
        setError('');
        try {
            const token = localStorage.getItem('token');
            if (!token) {
                navigate('/login');
                return;
            }

            const response = await fetch(API_URL, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });

            if (response.status === 401) {
                navigate('/login');
                return;
            }

            if (!response.ok) {
                throw new Error('Error al cargar las compras');
            }

            const data = await response.json();
            
            // Procesar compras para calcular descuento si no está guardado
            const comprasProcesadas = data.map(compra => {
                // Si ya tiene información de descuento, devolverla tal cual
                if (compra.subtotalSinDescuento != null || compra.montoDescuento != null) {
                    return compra;
                }
                
                // Si es un usuario @duocuc.cl, calcular el descuento retroactivamente
                if (compra.emailUsuario && compra.emailUsuario.toLowerCase().endsWith('@duocuc.cl')) {
                    const subtotalCalculado = Math.round(compra.total / 0.8); // Revertir el descuento del 20%
                    const descuentoCalculado = subtotalCalculado - compra.total;
                    
                    return {
                        ...compra,
                        subtotalSinDescuento: subtotalCalculado,
                        descuentoPorcentaje: 20,
                        montoDescuento: descuentoCalculado
                    };
                }
                
                return compra;
            });
            
            // Ordenar por fecha más reciente primero
            const comprasOrdenadas = comprasProcesadas.sort((a, b) => {
                if (!a.boleta || !b.boleta) return 0;
                return new Date(b.boleta.fecha) - new Date(a.boleta.fecha);
            });
            console.log('Compras cargadas:', comprasOrdenadas); // Para depuración
            setCompras(comprasOrdenadas);
        } catch (err) {
            console.error('Error cargando compras:', err);
            setError('No se pudieron cargar tus compras. Intenta nuevamente.');
        } finally {
            setLoading(false);
        }
    };

    const formatearFecha = (fechaISO) => {
        if (!fechaISO) return 'N/A';
        const fecha = new Date(fechaISO);
        const opciones = { 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric', 
            hour: '2-digit', 
            minute: '2-digit' 
        };
        return fecha.toLocaleDateString('es-CL', opciones);
    };

    const formatearMoneda = (monto) => {
        if (!monto && monto !== 0) return '$0';
        return new Intl.NumberFormat('es-CL', {
            style: 'currency',
            currency: 'CLP',
            minimumFractionDigits: 0
        }).format(monto);
    };

    const toggleDetalleCompra = (compraId) => {
        setCompraExpandida(compraExpandida === compraId ? null : compraId);
    };

    if (loading) {
        return (
            <div className="text-center py-5">
                <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Cargando...</span>
                </div>
                <p className="mt-3">Cargando tus compras...</p>
            </div>
        );
    }

    if (error) {
        return (
            <div className="alert alert-danger">
                <i className="bi bi-exclamation-triangle-fill me-2"></i>
                {error}
                <button className="btn btn-sm btn-outline-danger ms-3" onClick={cargarCompras}>
                    Reintentar
                </button>
            </div>
        );
    }

    if (compras.length === 0) {
        return (
            <div className="card shadow text-center py-5">
                <div className="card-body">
                    <i className="bi bi-cart-x display-1 text-muted mb-3"></i>
                    <h5 className="card-title">No tienes compras registradas</h5>
                    <p className="card-text text-muted">
                        Cuando realices tu primera compra, aparecerá aquí con todos los detalles.
                    </p>
                    <button 
                        className="btn btn-primary mt-3" 
                        onClick={() => navigate('/productos')}
                    >
                        Ir a Productos
                    </button>
                </div>
            </div>
        );
    }

    return (
        <>
            <div className="mis-compras-card">
                <div className="mis-compras-header">
                    <h5>
                        <i className="bi bi-bag-check me-2"></i>
                        Mis Compras
                    </h5>
                    <span className="badge badge-compras">
                        {compras.length} {compras.length === 1 ? 'compra' : 'compras'}
                    </span>
                </div>
                <div className="mis-compras-body">
                    <div className="compras-lista">
                        {compras.map((compra) => (
                            <div key={compra.id} className="card compra-card shadow-sm mb-3">
                        <div className="card-body">
                            <div className="row align-items-center">
                                <div className="col-md-3">
                                    <small className="text-muted">Número de Boleta</small>
                                    <h6 className="mb-0">
                                        {compra.boleta?.numero || 'N/A'}
                                    </h6>
                                </div>
                                <div className="col-md-3">
                                    <small className="text-muted">Fecha</small>
                                    <p className="mb-0">
                                        {formatearFecha(compra.boleta?.fecha)}
                                    </p>
                                </div>
                                <div className="col-md-2">
                                    <small className="text-muted">Items</small>
                                    <p className="mb-0">
                                        <i className="bi bi-box me-1"></i>
                                        {compra.items?.length || 0}
                                    </p>
                                </div>
                                <div className="col-md-2">
                                    <small className="text-muted">Total</small>
                                    <p className="mb-0 fw-bold text-success">
                                        {formatearMoneda(compra.total)}
                                    </p>
                                </div>
                                <div className="col-md-2 text-end">
                                    <button 
                                        className="btn btn-outline-primary btn-sm"
                                        onClick={() => toggleDetalleCompra(compra.id)}
                                    >
                                        {compraExpandida === compra.id ? (
                                            <>
                                                <i className="bi bi-chevron-up me-1"></i>
                                                Ocultar
                                            </>
                                        ) : (
                                            <>
                                                <i className="bi bi-chevron-down me-1"></i>
                                                Ver Detalle
                                            </>
                                        )}
                                    </button>
                                </div>
                            </div>

                            {/* Detalle expandible */}
                            {compraExpandida === compra.id && (
                                <div className="detalle-compra mt-4 pt-4 border-top">
                                    <h6 className="mb-3">
                                        <i className="bi bi-list-ul me-2"></i>
                                        Detalle de la compra
                                    </h6>

                                    <div className="table-responsive">
                                        <table className="table table-hover">
                                            <thead className="table-light">
                                                <tr>
                                                    <th>Producto</th>
                                                    <th className="text-center">Cantidad</th>
                                                    <th className="text-end">Precio Unit.</th>
                                                    <th className="text-end">Subtotal</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {compra.items?.map((item) => (
                                                    <tr key={item.id}>
                                                        <td>
                                                            <strong>{item.nombreProducto}</strong>
                                                        </td>
                                                        <td className="text-center">
                                                            {item.cantidad}
                                                        </td>
                                                        <td className="text-end">
                                                            {formatearMoneda(item.precioUnitario)}
                                                        </td>
                                                        <td className="text-end">
                                                            <strong>{formatearMoneda(item.subtotal)}</strong>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>

                                    <div className="resumen-compra mt-3">
                                        <div className="row">
                                            <div className="col-md-6 offset-md-6">
                                                {(compra.descuentoPorcentaje != null && compra.descuentoPorcentaje > 0) || (compra.montoDescuento != null && compra.montoDescuento > 0) ? (
                                                    <>
                                                        <div className="d-flex justify-content-between mb-2">
                                                            <span>Subtotal:</span>
                                                            <strong>{formatearMoneda(compra.subtotalSinDescuento || compra.total + (compra.montoDescuento || 0))}</strong>
                                                        </div>
                                                        <div className="d-flex justify-content-between mb-2 text-success">
                                                            <span>
                                                                <i className="bi bi-mortarboard-fill me-1"></i>
                                                                Descuento Estudiante Duoc UC {compra.descuentoPorcentaje > 0 ? `(${compra.descuentoPorcentaje}%)` : ''}:
                                                            </span>
                                                            <strong>-{formatearMoneda(compra.montoDescuento || 0)}</strong>
                                                        </div>
                                                        <div className="d-flex justify-content-between pt-2 border-top">
                                                            <span className="h6 mb-0">Total Final:</span>
                                                            <span className="h6 mb-0 text-success">
                                                                {formatearMoneda(compra.total)}
                                                            </span>
                                                        </div>
                                                    </>
                                                ) : (
                                                    <div className="d-flex justify-content-between">
                                                        <span className="h6 mb-0">Total:</span>
                                                        <span className="h6 mb-0 text-success">
                                                            {formatearMoneda(compra.total)}
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
                </div>
            </div>
        </div>
        </>
    );
}
