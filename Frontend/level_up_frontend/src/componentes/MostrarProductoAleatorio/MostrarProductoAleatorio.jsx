import React, { useEffect, useState } from 'react';
import './MostrarProductoAleatorio.css';
import { Link } from "react-router-dom";
// Componente para mostrar productos aleatorios en la página de inicio
export function MostrarProductoAleatorio() {
  const [productos, setProductos] = useState([]);
  const [seleccionados, setSeleccionados] = useState([]);
    //
  useEffect(() => {
    cargarProductos();
  }, []);
  //
  async function cargarProductos() {
    try {
      const res = await fetch('http://localhost:8082/api/productos/activos');
      if (!res.ok) throw new Error('Error al cargar productos');
      const data = await res.json();
      setProductos(data || []);
      const sample = getRandomSample(data || [], 3);
      setSeleccionados(sample);
    } catch (err) {
      console.error('MostrarProductoAleatorio - error cargando productos:', err);
      setProductos([]);
      setSeleccionados([]);
    }
  }
  // función para obtener una muestra aleatoria de n elementos de un array
  function getRandomSample(arr, n) {
    if (!Array.isArray(arr) || arr.length === 0) return [];
    const copy = [...arr];
    const res = [];
    const take = Math.min(n, copy.length);
    for (let i = 0; i < take; i++) {
      const idx = Math.floor(Math.random() * copy.length);
      res.push(copy.splice(idx, 1)[0]);
    }
    return res;
  }
  //
  return (
    <div id="productos" className="container my-4 mostrar-aleatorio">
      <h5 className="text-center mb-3" style={{ fontFamily: 'Orbitron, sans-serif' }}>Productos recomendados</h5>
      <div className="row g-4">
        {seleccionados.map(p => (
          <div key={p.id} className="col-12 col-md-4">
            <div className="card h-100 shadow-sm">
              <img src={`http://localhost:8082/imagenes/${p.imagen}`} className="card-img-top" alt={p.nombre} />
              <div className="card-body">
                <h5 className="card-title">{p.nombre}</h5>
                <p className="fw-bold">${p.precio ? p.precio.toLocaleString('es-CL') : ''}</p>
                <p className="text-muted small mb-2">{p.categoria?.nombre}</p>
                <Link to={`/productos/${p.id}`} className="btn btn-primary w-100">
                  Ver más
                </Link>
              </div>
            </div>
          </div>
        ))}
        {seleccionados.length === 0 && (
          <div className="col-12">
            <p className="text-center">No hay productos para mostrar.</p>
          </div>
        )}
      </div>
    </div>
  );
}
//
export default MostrarProductoAleatorio;
