import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCarrito } from '../../context/CarritoContext';
import "./ProductoDetalle.css";

export function ProductoDetalle() {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [cantidad, setCantidad] = useState(1);
  const [mensaje, setMensaje] = useState('');
  const { agregarItem } = useCarrito();

  useEffect(() => {
    const cargarProducto = async () => {
      try {
        const response = await fetch(`http://localhost:8082/api/productos/producto/${id}`);
        if (!response.ok) throw new Error("Error al cargar el producto");
        const data = await response.json();
        setProducto(data);
      } catch (error) {
        console.error("Error al cargar el producto:", error);
      }
    };
    cargarProducto();
  }, [id]);

  const handleAgregar = () => {
    // Validar stock
    if (cantidad > producto.stock) {
      setMensaje('No hay suficiente stock disponible');
      setTimeout(() => setMensaje(''), 3000);
      return;
    }

    agregarItem(producto, cantidad);
    setMensaje('¡Producto agregado al carrito!');
    setTimeout(() => setMensaje(''), 2000);
  };

  if (!producto) return <div className="text-center my-5 fs-4 text-white">Cargando producto...</div>;

  const stockClass = producto.stock < 5 ? "text-danger fw-bold" : "text-success fw-bold";

  return (
    <div className="container my-5">
      {/* Botón Volver visible arriba */}
      <div className="mb-3">
        <Link to="/productos" className="btn btn-outline-secondary back-button" aria-label="Volver a productos">
          ← Volver a productos
        </Link>
      </div>

      <div className="detalle-card mx-auto shadow-lg p-4 bg-light rounded-4">
        <div className="row g-4 align-items-center">
          <div className="col-md-5 text-center">
            <img
              src={`http://localhost:8082/imagenes/${producto.imagen}`}
              alt={producto.nombre}
              className="detalle-imagen rounded-4 shadow-sm"
            />
          </div>

          <div className="col-md-7">
            <h2 className="detalle-nombre mb-3">{producto.nombre}</h2>
            <p className="text-muted mb-1">Categoría: {producto.categoria?.nombre}</p>
            <p className="detalle-precio mb-3 text-primary">${producto.precio.toLocaleString("es-CL")}</p>
            <p className="detalle-descripcion">{producto.descripcion}</p>
            <p className={`mt-3 ${stockClass}`}>Stock disponible: {producto.stock}</p>

            {mensaje && (
              <div className={`alert ${mensaje.includes('agregado') ? 'alert-success' : 'alert-warning'} mt-3`}>
                {mensaje}
              </div>
            )}

            <div className="mt-4 d-flex flex-wrap gap-3 align-items-center">
              <div className="d-flex align-items-center gap-2">
                <label htmlFor="cantidad" className="mb-0">Cantidad:</label>
                <input
                  id="cantidad"
                  type="number"
                  min="1"
                  max={producto.stock}
                  value={cantidad}
                  onChange={(e) => {
                    const val = parseInt(e.target.value);
                    if (val > 0 && val <= producto.stock) {
                      setCantidad(val);
                    }
                  }}
                  className="form-control"
                  style={{ width: '80px' }}
                  disabled={producto.stock === 0}
                />
              </div>
              <button 
                className="btn btn-primary px-4"
                onClick={handleAgregar}
                disabled={producto.stock === 0}
              >
                {producto.stock === 0 ? 'Sin stock' : 'Agregar al carrito'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
