import { useEffect, useState } from 'react';
import { Link, useLocation } from "react-router-dom";
import './MostrarProducto.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

export function MostrarProducto() {
  const [productos, setProductos] = useState([]);
  const [categorias, setCategorias] = useState([]);
  const [categoriaSeleccionada, setCategoriaSeleccionada] = useState('Todos los productos');
  const location = useLocation();

  // Cargar productos
  const cargarProductos = async () => {
    try {
      const response = await fetch('http://localhost:8082/api/productos/activos');
      if (!response.ok) throw new Error('Error en la respuesta del servidor');
      const data = await response.json();
      setProductos(data);
    } catch (error) {
      console.error('Error al cargar los productos:', error);
    }
  };

  // Cargar categorías
  const cargarCategorias = async () => {
    try {
      const response = await fetch('http://localhost:8082/api/categorias');
      if (!response.ok) throw new Error('Error al cargar categorías');
      const data = await response.json();
      const categoriasUnicas = Array.from(new Set(data.map(c => c.nombre)));
      setCategorias(['Todos los productos', ...categoriasUnicas]);
    } catch (error) {
      console.error('Error al cargar categorías:', error);
    }
  };

  useEffect(() => {
    cargarProductos();
    cargarCategorias();

    // Leer parámetro ?categoria= desde la URL
    const params = new URLSearchParams(location.search);
    const categoriaURL = params.get("categoria");

    if (categoriaURL) {
      setCategoriaSeleccionada(categoriaURL);
    } else {
      setCategoriaSeleccionada('Todos los productos');
    }
  }, [location]);

  // Leer parámetros de la URL (categoría + búsqueda)
  const params = new URLSearchParams(location.search);
  const query = params.get("q");

  // Filtrar productos según categoría y búsqueda
  let productosFiltrados =
    categoriaSeleccionada === 'Todos los productos'
      ? productos
      : productos.filter(
          p => p.categoria && p.categoria.nombre === categoriaSeleccionada
        );

  if (query) {
    productosFiltrados = productosFiltrados.filter(p =>
      p.nombre.toLowerCase().includes(query.toLowerCase())
    );
  }

  return (
    <div className="container my-5">
      <h2 className="mb-4 text-center" style={{ fontFamily: 'Orbitron, sans-serif' }}>
        Nuestros Productos
      </h2>

      <div className="mb-4">
        <div className="dropdown">
          <button
            className="btn btn-secondary dropdown-toggle"
            type="button"
            id="dropdownCategorias"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            {categoriaSeleccionada}
          </button>
          <ul className="dropdown-menu" aria-labelledby="dropdownCategorias">
            {categorias.map(cat => (
              <li key={cat}>
                <button
                  className="dropdown-item"
                  onClick={() => setCategoriaSeleccionada(cat)}
                >
                  {cat}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="row g-4">
        {productosFiltrados.length > 0 ? (
          productosFiltrados.map(prod => (
            <div key={prod.id} className="col-md-4">
              <div className="card h-100 shadow-sm">
                <img
                  src={`http://localhost:8082/imagenes/${prod.imagen}`}
                  className="card-img-top"
                  alt={prod.nombre}
                />
                <div className="card-body">
                  <h5 className="card-title">{prod.nombre}</h5>
                  <p className="fw-bold">${prod.precio.toLocaleString('es-CL')}</p>
                  <Link to={`/productos/${prod.id}`} className="btn btn-primary w-100">
                    Ver más
                  </Link>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center my-5">
            <p className="text-white fs-5">No se encontraron productos.</p>
          </div>
        )}
      </div>
    </div>
  );
}
