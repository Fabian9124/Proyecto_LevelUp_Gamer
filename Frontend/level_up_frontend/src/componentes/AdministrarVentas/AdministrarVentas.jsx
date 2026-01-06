import { useEffect, useState } from 'react';
import './AdministrarVentas.css';

export function AdministrarVentas() {
    const [ventas, setVentas] = useState([]);
    const [ventaExpandida, setVentaExpandida] = useState(null);

    const cargarVentas = async () => {
        try {
            const token = localStorage.getItem('token');
            const headers = { 'Content-Type': 'application/json' };
            if (token) headers['Authorization'] = `Bearer ${token}`;

            const response = await fetch('http://localhost:8082/api/ventas', { headers });
            if (!response.ok) throw new Error('Error al cargar las ventas');

            const data = await response.json();
            // Ordenar por fecha más reciente primero
            const ventasOrdenadas = data.sort((a, b) => {
                if (!a.boleta || !b.boleta) return 0;
                return new Date(b.boleta.fecha) - new Date(a.boleta.fecha);
            });
            setVentas(ventasOrdenadas);
        } catch (error) {
            console.error('Error al cargar las ventas:', error);
        }
    };

    useEffect(() => {
        cargarVentas();
    }, []);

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

    const toggleDetalleVenta = (ventaId) => {
        setVentaExpandida(ventaExpandida === ventaId ? null : ventaId);
    };

    return (
        <div className="container mt-4">
            <h2 className="mb-0">Administrar Ventas</h2>
            
            <div className="d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2">
            </div>

            {ventas.length === 0 ? (
                <div className="alert alert-info text-center">
                    No hay ventas registradas aún.
                </div>
            ) : (
                <>
                    {/* Vista de escritorio - Tabla */}
                    <div className="card p-3 d-none d-md-block table-container">
                        <table className="table table-hover align-middle text-center">
                            <thead className="table-light">
                                <tr>
                                    <th>ID Venta</th>
                                    <th>N° Boleta</th>
                                    <th>Email Cliente</th>
                                    <th>Fecha</th>
                                    <th>Items</th>
                                    <th>Total</th>
                                    <th>Acciones</th>
                                </tr>
                            </thead>
                            <tbody>
                                {ventas.map((venta) => (
                                    <>
                                        <tr key={venta.id}>
                                            <td>{venta.id}</td>
                                            <td><strong>{venta.boleta?.numero || 'N/A'}</strong></td>
                                            <td>{venta.emailUsuario}</td>
                                            <td>{formatearFecha(venta.boleta?.fecha)}</td>
                                            <td>
                                                <span className="badge bg-secondary">
                                                    {venta.items?.length || 0}
                                                </span>
                                            </td>
                                            <td className="text-success fw-bold">{formatearMoneda(venta.total)}</td>
                                            <td>
                                                <button 
                                                    className="btn btn-outline-primary btn-sm"
                                                    onClick={() => toggleDetalleVenta(venta.id)}
                                                >
                                                    {ventaExpandida === venta.id ? (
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
                                            </td>
                                        </tr>
                                        
                                        {/* Detalle expandible */}
                                        {ventaExpandida === venta.id && (
                                            <tr>
                                                <td colSpan="7">
                                                    <div className="detalle-venta p-4">
                                                        <h6 className="mb-3">
                                                            <i className="bi bi-list-ul me-2"></i>
                                                            Detalle de la venta
                                                        </h6>

                                                        <div className="table-responsive">
                                                            <table className="table table-sm table-bordered">
                                                                <thead className="table-light">
                                                                    <tr>
                                                                        <th>Producto</th>
                                                                        <th className="text-center">Cantidad</th>
                                                                        <th className="text-end">Precio Unit.</th>
                                                                        <th className="text-end">Subtotal</th>
                                                                    </tr>
                                                                </thead>
                                                                <tbody>
                                                                    {venta.items?.map((item) => (
                                                                        <tr key={item.id}>
                                                                            <td><strong>{item.nombreProducto}</strong></td>
                                                                            <td className="text-center">{item.cantidad}</td>
                                                                            <td className="text-end">{formatearMoneda(item.precioUnitario)}</td>
                                                                            <td className="text-end"><strong>{formatearMoneda(item.subtotal)}</strong></td>
                                                                        </tr>
                                                                    ))}
                                                                </tbody>
                                                            </table>
                                                        </div>

                                                        <div className="resumen-venta mt-3">
                                                            <div className="row">
                                                                <div className="col-md-6 offset-md-6">
                                                                    {(venta.descuentoPorcentaje != null && venta.descuentoPorcentaje > 0) || (venta.montoDescuento != null && venta.montoDescuento > 0) ? (
                                                                        <>
                                                                            <div className="d-flex justify-content-between mb-2">
                                                                                <span>Subtotal:</span>
                                                                                <strong>{formatearMoneda(venta.subtotalSinDescuento || venta.total + (venta.montoDescuento || 0))}</strong>
                                                                            </div>
                                                                            <div className="d-flex justify-content-between mb-2 text-success">
                                                                                <span>
                                                                                    <i className="bi bi-mortarboard-fill me-1"></i>
                                                                                    Descuento Estudiante {venta.descuentoPorcentaje > 0 ? `(${venta.descuentoPorcentaje}%)` : ''}:
                                                                                </span>
                                                                                <strong>-{formatearMoneda(venta.montoDescuento || 0)}</strong>
                                                                            </div>
                                                                            <div className="d-flex justify-content-between pt-2 border-top">
                                                                                <span className="h6 mb-0">Total Final:</span>
                                                                                <span className="h6 mb-0 text-success">
                                                                                    {formatearMoneda(venta.total)}
                                                                                </span>
                                                                            </div>
                                                                        </>
                                                                    ) : (
                                                                        <div className="d-flex justify-content-between">
                                                                            <span className="h6 mb-0">Total:</span>
                                                                            <span className="h6 mb-0 text-success">
                                                                                {formatearMoneda(venta.total)}
                                                                            </span>
                                                                        </div>
                                                                    )}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </td>
                                            </tr>
                                        )}
                                    </>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* Vista móvil - Cards */}
                    <div className="d-md-none cards-container">
                        {ventas.map((venta) => (
                            <div key={venta.id} className="card mb-3 shadow-sm">
                                <div className="card-body">
                                    <div className="d-flex justify-content-between align-items-start mb-2">
                                        <h6 className="card-title mb-0">Venta #{venta.id}</h6>
                                        <span className="badge bg-primary">{venta.items?.length || 0} items</span>
                                    </div>
                                    
                                    <p className="mb-1"><strong>Boleta:</strong> {venta.boleta?.numero || 'N/A'}</p>
                                    <p className="mb-1"><strong>Cliente:</strong> {venta.emailUsuario}</p>
                                    <p className="mb-1"><strong>Fecha:</strong> {formatearFecha(venta.boleta?.fecha)}</p>
                                    <p className="mb-3"><strong>Total:</strong> <span className="text-success fw-bold">{formatearMoneda(venta.total)}</span></p>
                                    
                                    <button 
                                        className="btn btn-outline-primary btn-sm w-100"
                                        onClick={() => toggleDetalleVenta(venta.id)}
                                    >
                                        {ventaExpandida === venta.id ? 'Ocultar Detalle' : 'Ver Detalle'}
                                    </button>

                                    {ventaExpandida === venta.id && (
                                        <div className="mt-3 pt-3 border-top">
                                            <h6>Productos:</h6>
                                            {venta.items?.map((item) => (
                                                <div key={item.id} className="mb-2 p-2 bg-light rounded">
                                                    <p className="mb-1"><strong>{item.nombreProducto}</strong></p>
                                                    <small>Cantidad: {item.cantidad} | Precio: {formatearMoneda(item.precioUnitario)}</small>
                                                    <p className="mb-0 text-end"><strong>Subtotal: {formatearMoneda(item.subtotal)}</strong></p>
                                                </div>
                                            ))}
                                            
                                            {venta.montoDescuento > 0 && (
                                                <div className="mt-2 p-2 bg-success bg-opacity-10 rounded">
                                                    <small className="text-success">
                                                        <i className="bi bi-mortarboard-fill me-1"></i>
                                                        Descuento aplicado: -{formatearMoneda(venta.montoDescuento)}
                                                    </small>
                                                </div>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}
            
            <div className="mt-4 text fw-bold fs-5">
                Total de ventas: <span className="text-primary">{ventas.length}</span>
            </div>
        </div>
    );
}
