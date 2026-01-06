import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const API_URL = 'http://localhost:8082/api';

export function CrearProdInventario() {
  const navigate = useNavigate();

  const [producto, setProducto] = useState({
    nombre: '',
    descripcion: '',
    precio: '',
    stock: '',
    categoria: '',
  });

  const [imagen, setImagen] = useState(null);
  const [categorias, setCategorias] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Cargar categorías
  useEffect(() => {
    const fetchCategorias = async () => {
      try {
        const response = await fetch(`${API_URL}/categorias`);
        if (!response.ok) throw new Error('Error al obtener las categorías');
        const data = await response.json();
        setCategorias(data);
      } catch (err) {
        setError(err.message);
      }
    };
    fetchCategorias();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProducto((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setImagen(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
  e.preventDefault();
  setError(null);
  setLoading(true);

  if (!imagen) {
    setError('Por favor selecciona una imagen.');
    setLoading(false);
    return;
  }

  // Construir el objeto producto con categoría como objeto
  const productoConCategoria = {
    ...producto,
    categoria: { id: parseInt(producto.categoria, 10) } // <- clave para que Spring lo acepte
  };

  const formData = new FormData();
  formData.append(
    'producto',
    new Blob([JSON.stringify(productoConCategoria)], { type: 'application/json' })
  );
  formData.append('imagen', imagen);

  try {
    const response = await fetch(`${API_URL}/productos`, {
      method: 'POST',
      body: formData,
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(errorData.message || 'Error al crear el producto');
    }

    // Redirigir al inventario o página de admin
    navigate('/admin');
  } catch (err) {
    console.error('Error al crear producto:', err);
    setError(err.message);
  } finally {
    setLoading(false);
  }
};


  const handleCancel = () => {
    if (window.confirm('¿Estás seguro de cancelar? Se perderán los datos.')) {
      navigate('/admin');
    }
  };

  return (
    <div className="container mt-5">
      <div className="card shadow-lg">
        <div className="card-header bg-primary text-white text-center">
          <h4>Crear Producto</h4>
        </div>

        <div className="card-body">
          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit} className="row g-3" encType="multipart/form-data">
            <div className="col-md-6">
              <label className="form-label fw-bold">Nombre</label>
              <input
                type="text"
                name="nombre"
                className="form-control"
                value={producto.nombre}
                onChange={handleChange}
                required
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-bold">Precio</label>
              <input
                type="number"
                name="precio"
                className="form-control"
                value={producto.precio}
                onChange={handleChange}
                required
                min="0"
              />
            </div>

            <div className="col-md-12">
              <label className="form-label fw-bold">Descripción</label>
              <textarea
                name="descripcion"
                className="form-control"
                rows="3"
                value={producto.descripcion}
                onChange={handleChange}
                required
              ></textarea>
            </div>

            <div className="col-md-6">
              <label className="form-label fw-bold">Stock</label>
              <input
                type="number"
                name="stock"
                className="form-control"
                value={producto.stock}
                onChange={handleChange}
                required
                min="0"
              />
            </div>

            <div className="col-md-6">
              <label className="form-label fw-bold">Categoría</label>
              <select
                name="categoria"
                className="form-select"
                value={producto.categoria}
                onChange={handleChange}
                required
              >
                <option value="">Seleccione una categoría</option>
                {categorias.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.nombre}
                  </option>
                ))}
              </select>
            </div>

            <div className="col-md-12">
              <label className="form-label fw-bold">Imagen del producto</label>
              <input
                type="file"
                name="imagen"
                accept="image/*"
                className="form-control"
                onChange={handleFileChange}
                required
              />
            </div>

            {imagen && (
              <div className="col-12 text-center mt-3">
                <img
                  src={URL.createObjectURL(imagen)}
                  alt="Vista previa"
                  className="img-fluid rounded shadow"
                  style={{ maxWidth: '250px' }}
                />
              </div>
            )}

            <div className="col-12 d-flex justify-content-between mt-4">
              <button type="button" className="btn btn-secondary" onClick={handleCancel}>
                Cancelar
              </button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? 'Guardando...' : 'Crear Producto'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
