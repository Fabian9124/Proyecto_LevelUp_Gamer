import { Header } from '../../componentes/Header/Header';
import { Navbar } from '../../componentes/Navbar/Navbar';
import { Footer } from '../../componentes/Footer/Footer';
import { useCarrito } from '../../context/CarritoContext';
import { Link, useNavigate } from 'react-router-dom';
import { getToken, parseJwt } from '../../utils/auth';
import './Carrito.css';

export function CarritoPage() {
  const { items, eliminarItem, actualizarCantidad, subtotal } = useCarrito();
  const navigate = useNavigate();

  // Calcular descuento DuocUC
  const token = getToken();
  const email = token ? parseJwt(token)?.sub : '';
  const esDuocUC = email && email.toLowerCase().endsWith('@duocuc.cl');
  const descuento = esDuocUC ? Math.round(subtotal * 0.20) : 0;
  const total = subtotal - descuento;

  if (items.length === 0) {
    return (
      <>
        <Header />
        <Navbar />
        <div className="container my-5 text-center">
          <h2 className="text-white mb-4">Tu carrito está vacío</h2>
          <p className="text-white mb-4">Agrega productos para comenzar tu compra</p>
          <Link to="/productos" className="btn btn-primary btn-lg">
            Ver productos
          </Link>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Header />
      <Navbar />
      <div className="container my-5">
        <h2 className="mb-4 text-white" style={{ fontFamily: 'Orbitron, sans-serif' }}>
          Mi Carrito
        </h2>
        
        <div className="row">
          <div className="col-lg-8 mb-4">
            {items.map(item => (
              <div key={item.id} className="card mb-3 shadow-sm carrito-item">
                <div className="card-body">
                  <div className="row align-items-center g-2">
                    <div className="col-6 col-md-2 text-center mb-2 mb-md-0">
                      <img
                        src={`http://localhost:8082/imagenes/${item.imagen}`}
                        alt={item.nombre}
                        className="img-fluid rounded"
                        style={{ maxHeight: '80px', maxWidth: '100%', objectFit: 'contain' }}
                      />
                    </div>
                    <div className="col-6 col-md-4 mb-2 mb-md-0">
                      <h6 className="mb-1">{item.nombre}</h6>
                      <p className="text-muted mb-0 small">
                        ${item.precio.toLocaleString('es-CL')}
                      </p>
                      <small className="text-muted">Stock: {item.stock}</small>
                    </div>
                    <div className="col-4 col-md-2 mb-2 mb-md-0">
                      <label className="form-label small d-block">Cantidad:</label>
                      <input
                        type="number"
                        min="1"
                        max={item.stock}
                        value={item.cantidad}
                        onChange={(e) => {
                          const val = parseInt(e.target.value);
                          if (val > 0 && val <= item.stock) {
                            actualizarCantidad(item.id, val);
                          }
                        }}
                        className="form-control form-control-sm"
                        style={{ width: '70px', margin: '0 auto' }}
                      />
                    </div>
                    <div className="col-4 col-md-3 mb-2 mb-md-0 text-center">
                      <strong className="fs-6 text-primary">
                        ${(item.precio * item.cantidad).toLocaleString('es-CL')}
                      </strong>
                    </div>
                    <div className="col-4 col-md-1 text-center">
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => eliminarItem(item.id)}
                        title="Eliminar producto"
                      >
                        <i className="bi bi-trash"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="col-lg-4">
            <div className="card shadow-lg sticky-top" style={{ top: '20px' }}>
              <div className="card-body">
                <h5 className="card-title mb-4">Resumen del pedido</h5>
                <hr />
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal ({items.reduce((acc, i) => acc + i.cantidad, 0)} productos):</span>
                  <span className="fw-bold">${subtotal.toLocaleString('es-CL')}</span>
                </div>
                {esDuocUC && (
                  <>
                    <div className="d-flex justify-content-between mb-2 text-success">
                      <span>
                        <i className="bi bi-tag-fill me-1"></i>
                        Descuento DuocUC (20%):
                      </span>
                      <span className="fw-bold">-${descuento.toLocaleString('es-CL')}</span>
                    </div>
                    <small className="text-muted d-block mb-2">
                      ¡Descuento aplicado automáticamente!
                    </small>
                  </>
                )}
                <hr />
                <div className="d-flex justify-content-between mb-4">
                  <span className="fs-5 fw-bold">Total:</span>
                  <span className="fs-4 fw-bold text-success">
                    ${total.toLocaleString('es-CL')}
                  </span>
                </div>
                <button
                  className="btn btn-success w-100 mb-2"
                  style={{ 
                    backgroundColor: '#39ff14',
                    border: 'none',
                    color: '#000',
                    fontWeight: 'bold'
                  }}
                  onClick={() => {
                    if (!token) {
                      alert('Debes iniciar sesión para realizar la compra');
                      navigate('/login');
                      return;
                    }
                    navigate('/compra');
                  }}
                >
                  Proceder al pago
                </button>
                <Link 
                  to="/productos" 
                  className="btn w-100"
                  style={{
                    backgroundColor: '#1E90FF',
                    border: 'none',
                    color: '#fff',
                    fontWeight: 'bold'
                  }}
                >
                  Seguir comprando
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
