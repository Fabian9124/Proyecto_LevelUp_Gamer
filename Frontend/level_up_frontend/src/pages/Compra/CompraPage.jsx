import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCarrito } from '../../context/CarritoContext';
import { getToken, parseJwt } from '../../utils/auth';
import { Header } from '../../componentes/Header/Header';
import { Navbar } from '../../componentes/Navbar/Navbar';
import { Footer } from '../../componentes/Footer/Footer';
import './Compra.css';

export function CompraPage() {
  const { items, vaciarCarrito, subtotal } = useCarrito();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [compraExitosa, setCompraExitosa] = useState(null);
  const navigate = useNavigate();

  // Datos del cliente
  const token = getToken();
  const payload = parseJwt(token);
  const email = payload?.sub;
  const sesion = localStorage.getItem('sesionCliente') || localStorage.getItem('sesionUsuario') || localStorage.getItem('sesion') || localStorage.getItem('usuario');
  const cliente = sesion ? JSON.parse(sesion) : {};

  // Estado del formulario de tarjeta (simulado)
  const [datosTarjeta, setDatosTarjeta] = useState({
    numeroTarjeta: '',
    nombreTitular: cliente.nombre ? `${cliente.nombre} ${cliente.apellido || ''}`.trim() : '',
    fechaExpiracion: '',
    cvv: ''
  });

  const [errorTarjeta, setErrorTarjeta] = useState({});

  // Calcular descuento
  const esDuocUC = email && email.toLowerCase().endsWith('@duocuc.cl');
  const descuento = esDuocUC ? Math.round(subtotal * 0.20) : 0;
  const total = subtotal - descuento;

  // Validaciones en tiempo real
  const validarNumeroTarjeta = (valor) => {
    const numeroLimpio = valor.replace(/\s/g, '');
    if (!numeroLimpio) {
      return 'El número de tarjeta es requerido';
    }
    if (numeroLimpio.length !== 16) {
      return 'Debe tener 16 dígitos';
    }
    if (!/^\d+$/.test(numeroLimpio)) {
      return 'Solo se permiten números';
    }
    return '';
  };

  const validarNombreTitular = (valor) => {
    const nombre = valor.trim();
    if (!nombre) {
      return 'El nombre del titular es requerido';
    }
    if (nombre.length < 3) {
      return 'El nombre debe tener al menos 3 caracteres';
    }
    if (!/^[a-záéíóúñA-ZÁÉÍÓÚÑ\s]+$/.test(nombre)) {
      return 'Solo se permiten letras';
    }
    return '';
  };

  const validarFechaExpiracion = (valor) => {
    if (!valor) {
      return 'La fecha de expiración es requerida';
    }
    if (!/^\d{2}\/\d{2}$/.test(valor)) {
      return 'Formato: MM/AA';
    }
    const [mes, anio] = valor.split('/');
    const mesNum = parseInt(mes);
    const anioNum = parseInt(anio);
    
    if (mesNum < 1 || mesNum > 12) {
      return 'Mes inválido (01-12)';
    }
    
    // Validar que la tarjeta no esté vencida
    const ahora = new Date();
    const anioActual = ahora.getFullYear() % 100; // Últimos 2 dígitos
    const mesActual = ahora.getMonth() + 1;
    
    if (anioNum < anioActual || (anioNum === anioActual && mesNum < mesActual)) {
      return 'Tarjeta vencida';
    }
    
    return '';
  };

  const validarCVV = (valor) => {
    if (!valor) {
      return 'El CVV es requerido';
    }
    if (valor.length !== 3) {
      return 'Debe tener 3 dígitos';
    }
    if (!/^\d+$/.test(valor)) {
      return 'Solo se permiten números';
    }
    return '';
  };

  const validarTarjeta = () => {
    const errores = {
      numeroTarjeta: validarNumeroTarjeta(datosTarjeta.numeroTarjeta),
      nombreTitular: validarNombreTitular(datosTarjeta.nombreTitular),
      fechaExpiracion: validarFechaExpiracion(datosTarjeta.fechaExpiracion),
      cvv: validarCVV(datosTarjeta.cvv)
    };

    // Filtrar solo los errores que tienen valor
    const erroresFiltrados = Object.fromEntries(
      Object.entries(errores).filter(([_, v]) => v !== '')
    );

    setErrorTarjeta(erroresFiltrados);
    return Object.keys(erroresFiltrados).length === 0;
  };

  const formatearNumeroTarjeta = (valor) => {
    const limpio = valor.replace(/\s/g, '');
    const grupos = limpio.match(/.{1,4}/g);
    return grupos ? grupos.join(' ') : limpio;
  };

  const manejarCambioTarjeta = (campo, valor) => {
    let nuevoValor = valor;
    
    if (campo === 'numeroTarjeta') {
      const limpio = valor.replace(/\s/g, '');
      if (limpio.length <= 16 && /^\d*$/.test(limpio)) {
        nuevoValor = formatearNumeroTarjeta(limpio);
        setDatosTarjeta({ ...datosTarjeta, [campo]: nuevoValor });
        
        // Validar en tiempo real
        const error = validarNumeroTarjeta(nuevoValor);
        setErrorTarjeta(prev => ({
          ...prev,
          numeroTarjeta: error
        }));
      }
    } else if (campo === 'nombreTitular') {
      // Solo permitir letras y espacios
      if (/^[a-záéíóúñA-ZÁÉÍÓÚÑ\s]*$/.test(valor)) {
        setDatosTarjeta({ ...datosTarjeta, [campo]: valor });
        
        // Validar en tiempo real
        const error = validarNombreTitular(valor);
        setErrorTarjeta(prev => ({
          ...prev,
          nombreTitular: error
        }));
      }
    } else if (campo === 'fechaExpiracion') {
      let limpio = valor.replace(/\D/g, '');
      if (limpio.length >= 2) {
        limpio = limpio.slice(0, 2) + '/' + limpio.slice(2, 4);
      }
      if (limpio.length <= 5) {
        setDatosTarjeta({ ...datosTarjeta, [campo]: limpio });
        
        // Validar en tiempo real solo si está completo
        if (limpio.length === 5) {
          const error = validarFechaExpiracion(limpio);
          setErrorTarjeta(prev => ({
            ...prev,
            fechaExpiracion: error
          }));
        } else {
          // Limpiar error mientras escribe
          setErrorTarjeta(prev => {
            const { fechaExpiracion, ...rest } = prev;
            return rest;
          });
        }
      }
    } else if (campo === 'cvv') {
      if (valor.length <= 3 && /^\d*$/.test(valor)) {
        setDatosTarjeta({ ...datosTarjeta, [campo]: valor });
        
        // Validar en tiempo real
        const error = validarCVV(valor);
        setErrorTarjeta(prev => ({
          ...prev,
          cvv: error
        }));
      }
    }
  };

  const realizarCompra = async () => {
    if (!validarTarjeta()) {
      setError('Por favor complete correctamente los datos de la tarjeta');
      
      // Limpiar el mensaje después de 3 segundos
      setTimeout(() => {
        setError('');
      }, 3000);
      
      return;
    }

    setLoading(true);
    setError('');

    // Simular procesamiento de pago
    await new Promise(resolve => setTimeout(resolve, 1500));

    try {
      const dto = {
        items: items.map(item => ({
          productoId: item.id,
          cantidad: item.cantidad
        }))
      };

      const response = await fetch('http://localhost:8082/api/ventas', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(dto)
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || 'Error al procesar la compra');
      }

      const venta = await response.json();
      
      setCompraExitosa(venta);
      vaciarCarrito();

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0 && !compraExitosa) {
    navigate('/carrito');
    return null;
  }

  if (compraExitosa) {
    return (
      <>
        <Header />
        <Navbar />
        <div className="container my-5">
          <div className="card shadow-lg mx-auto" style={{ maxWidth: '600px' }}>
            <div className="card-body text-center p-5">
              <div className="mb-4">
                <i className="bi bi-check-circle-fill text-success" style={{ fontSize: '4rem' }}></i>
              </div>
              <h2 className="mb-3 text-success">¡Compra Exitosa!</h2>
              <p className="lead mb-4">Tu pedido ha sido procesado correctamente</p>
              
              <div className="alert alert-info" role="alert">
                <strong>Número de Boleta:</strong> {compraExitosa.boleta.numero}
              </div>
              
              <div className="mb-4">
                <h5>Detalles de la compra:</h5>
                <hr />
                {compraExitosa.items.map(item => (
                  <div key={item.id} className="d-flex justify-content-between mb-2">
                    <span>{item.nombreProducto} x{item.cantidad}</span>
                    <span>${item.subtotal.toLocaleString('es-CL')}</span>
                  </div>
                ))}
                
                {compraExitosa.descuentoPorcentaje && (
                  <>
                    <hr />
                    <div className="d-flex justify-content-between text-success">
                      <span>Descuento DuocUC ({compraExitosa.descuentoPorcentaje}%):</span>
                      <span>-${compraExitosa.montoDescuento.toLocaleString('es-CL')}</span>
                    </div>
                  </>
                )}
                
                <hr />
                <div className="d-flex justify-content-between">
                  <strong className="fs-5">Total pagado:</strong>
                  <strong className="fs-4 text-success">
                    ${compraExitosa.total.toLocaleString('es-CL')}
                  </strong>
                </div>
              </div>

              <div className="d-grid gap-2">
                <button
                  className="btn btn-primary btn-lg"
                  onClick={() => navigate('/cliente')}
                >
                  Ir a mi cuenta
                </button>
                <button
                  className="btn btn-outline-secondary"
                  onClick={() => navigate('/productos')}
                >
                  Seguir comprando
                </button>
              </div>
            </div>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <Navbar />
      <div className="container my-5 compra-container">
        <h2 className="mb-4 text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
          Confirmar Compra
        </h2>
        
        <div className="row">
          {/* Columna izquierda - Información del cliente y productos */}
          <div className="col-lg-8 mb-4">
            {/* Información del Cliente */}
            <div className="card shadow-sm mb-4">
              <div className="card-header bg-info text-white">
                <h5 className="mb-0">
                  <i className="bi bi-person-circle me-2"></i>
                  Información del Cliente
                </h5>
              </div>
              <div className="card-body">
                <div className="row">
                  <div className="col-md-6 mb-2">
                    <strong>Nombre:</strong> {cliente.nombre} {cliente.apellido}
                  </div>
                  <div className="col-md-6 mb-2">
                    <strong>Email:</strong> {email}
                  </div>
                  <div className="col-md-6 mb-2">
                    <strong>Teléfono:</strong> {cliente.telefono || 'No registrado'}
                  </div>
                  <div className="col-md-6 mb-2">
                    <strong>RUT:</strong> {cliente.rut || 'No registrado'}
                  </div>
                  {cliente.direccion && (
                    <div className="col-12 mb-2">
                      <strong>Dirección:</strong> {cliente.direccion}, {cliente.comuna}, {cliente.region}
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Productos */}
            <div className="card shadow-sm mb-4">
              <div className="card-header bg-primary text-white">
                <h5 className="mb-0">
                  <i className="bi bi-cart-check me-2"></i>
                  Productos a comprar
                </h5>
              </div>
              <div className="card-body">
                {items.map(item => (
                  <div key={item.id} className="d-flex justify-content-between align-items-center mb-3 pb-3 border-bottom">
                    <div className="d-flex align-items-center">
                      <img
                        src={`http://localhost:8082/imagenes/${item.imagen}`}
                        alt={item.nombre}
                        className="rounded me-3"
                        style={{ width: '60px', height: '60px', objectFit: 'contain' }}
                      />
                      <div>
                        <h6 className="mb-1">{item.nombre}</h6>
                        <small className="text-muted">
                          ${item.precio.toLocaleString('es-CL')} x {item.cantidad}
                        </small>
                      </div>
                    </div>
                    <strong>${(item.precio * item.cantidad).toLocaleString('es-CL')}</strong>
                  </div>
                ))}
              </div>
            </div>

            {/* Datos de la Tarjeta */}
            <div className="card shadow-sm">
              <div className="card-header bg-warning text-dark">
                <h5 className="mb-0">
                  <i className="bi bi-credit-card me-2"></i>
                  Datos de Pago
                </h5>
              </div>
              <div className="card-body">
                <div className="alert alert-info mb-3">
                  <i className="bi bi-info-circle me-2"></i>
                  <small>Este es un formulario simulado. No se procesarán pagos reales.</small>
                </div>

                <div className="row">
                  <div className="col-md-12 mb-3">
                    <label className="form-label">Número de Tarjeta</label>
                    <input
                      type="text"
                      className={`form-control ${errorTarjeta.numeroTarjeta ? 'is-invalid' : datosTarjeta.numeroTarjeta.replace(/\s/g, '').length === 16 ? 'is-valid' : ''}`}
                      placeholder="1234 5678 9012 3456"
                      value={datosTarjeta.numeroTarjeta}
                      onChange={(e) => manejarCambioTarjeta('numeroTarjeta', e.target.value)}
                      disabled={loading}
                    />
                    {errorTarjeta.numeroTarjeta && (
                      <div className="invalid-feedback">{errorTarjeta.numeroTarjeta}</div>
                    )}
                    {!errorTarjeta.numeroTarjeta && datosTarjeta.numeroTarjeta.replace(/\s/g, '').length === 16 && (
                      <div className="valid-feedback">Número de tarjeta válido</div>
                    )}
                  </div>

                  <div className="col-md-12 mb-3">
                    <label className="form-label">Nombre del Titular</label>
                    <input
                      type="text"
                      className={`form-control ${errorTarjeta.nombreTitular ? 'is-invalid' : datosTarjeta.nombreTitular.trim().length >= 3 ? 'is-valid' : ''}`}
                      placeholder="Como aparece en la tarjeta"
                      value={datosTarjeta.nombreTitular}
                      onChange={(e) => manejarCambioTarjeta('nombreTitular', e.target.value)}
                      disabled={loading}
                    />
                    {errorTarjeta.nombreTitular && (
                      <div className="invalid-feedback">{errorTarjeta.nombreTitular}</div>
                    )}
                    {!errorTarjeta.nombreTitular && datosTarjeta.nombreTitular.trim().length >= 3 && (
                      <div className="valid-feedback">Nombre válido</div>
                    )}
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">Fecha de Expiración</label>
                    <input
                      type="text"
                      className={`form-control ${errorTarjeta.fechaExpiracion ? 'is-invalid' : datosTarjeta.fechaExpiracion.length === 5 && !errorTarjeta.fechaExpiracion ? 'is-valid' : ''}`}
                      placeholder="MM/AA"
                      value={datosTarjeta.fechaExpiracion}
                      onChange={(e) => manejarCambioTarjeta('fechaExpiracion', e.target.value)}
                      disabled={loading}
                    />
                    {errorTarjeta.fechaExpiracion && (
                      <div className="invalid-feedback">{errorTarjeta.fechaExpiracion}</div>
                    )}
                    {!errorTarjeta.fechaExpiracion && datosTarjeta.fechaExpiracion.length === 5 && (
                      <div className="valid-feedback">Fecha válida</div>
                    )}
                  </div>

                  <div className="col-md-6 mb-3">
                    <label className="form-label">CVV</label>
                    <input
                      type="text"
                      className={`form-control ${errorTarjeta.cvv ? 'is-invalid' : datosTarjeta.cvv.length === 3 ? 'is-valid' : ''}`}
                      placeholder="123"
                      value={datosTarjeta.cvv}
                      onChange={(e) => manejarCambioTarjeta('cvv', e.target.value)}
                      disabled={loading}
                    />
                    {errorTarjeta.cvv && (
                      <div className="invalid-feedback">{errorTarjeta.cvv}</div>
                    )}
                    {!errorTarjeta.cvv && datosTarjeta.cvv.length === 3 && (
                      <div className="valid-feedback">CVV válido</div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Columna derecha - Resumen de pago */}
          <div className="col-lg-4">
            <div className="card shadow-lg sticky-top" style={{ top: '20px' }}>
              <div className="card-header bg-success text-white">
                <h5 className="mb-0">Resumen de pago</h5>
              </div>
              <div className="card-body">
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal:</span>
                  <span>${subtotal.toLocaleString('es-CL')}</span>
                </div>
                
                {esDuocUC && (
                  <div className="d-flex justify-content-between mb-2 text-success">
                    <span>
                      <i className="bi bi-tag-fill me-1"></i>
                      Descuento DuocUC (20%):
                    </span>
                    <span>-${descuento.toLocaleString('es-CL')}</span>
                  </div>
                )}
                
                <hr />
                
                <div className="d-flex justify-content-between mb-4">
                  <strong className="fs-5">Total a pagar:</strong>
                  <strong className="fs-4 text-success">
                    ${total.toLocaleString('es-CL')}
                  </strong>
                </div>

                {error && (
                  <div className="alert alert-danger" role="alert">
                    <small>{error}</small>
                  </div>
                )}

                <div className="d-grid gap-2">
                  <button
                    className="btn btn-success btn-lg"
                    style={{ 
                      backgroundColor: '#39ff14',
                      border: 'none',
                      color: '#000',
                      fontWeight: 'bold'
                    }}
                    onClick={realizarCompra}
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Procesando pago...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-lock-fill me-2"></i>
                        Confirmar y Pagar
                      </>
                    )}
                  </button>
                  <button
                    className="btn"
                    style={{
                      backgroundColor: '#1E90FF',
                      border: 'none',
                      color: '#fff',
                      fontWeight: 'bold'
                    }}
                    onClick={() => navigate('/carrito')}
                    disabled={loading}
                  >
                    <i className="bi bi-arrow-left me-2"></i>
                    Volver al carrito
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
