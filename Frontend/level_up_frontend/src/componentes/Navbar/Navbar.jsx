import { Link, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import Lupa from '../../assets/img/Lupa.png';

export function Navbar() {
    const [busqueda, setBusqueda] = useState('');
    const navigate = useNavigate();

    const manejarBusqueda = (e) => {
        e.preventDefault();
        if (busqueda.trim() !== '') {
            // Redirige a /productos?q=texto
            navigate(`/productos?q=${encodeURIComponent(busqueda.trim())}`);
            setBusqueda(''); // Limpia el input después
        }
    };

    return (
        <nav className="navbar navbar-expand-lg">
            <div className="container-fluid">
                <button className="navbar-toggler" type="button" data-bs-toggle="collapse"
                    data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent"
                    aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                        <li className="nav-item">
                            <Link className="nav-link active" to="/">Inicio</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link" to="/productos">Productos</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link active" to="/contacto">Contacto</Link>
                        </li>
                        <li className="nav-item">
                            <Link className="nav-link active" to="/quienessomos">Quienes Somos</Link>
                        </li>
                    </ul>

                    <form className="d-flex" onSubmit={manejarBusqueda}>
                        <input
                            className="form-control me-2"
                            type="search"
                            placeholder="Buscar producto"
                            value={busqueda}
                            onChange={(e) => setBusqueda(e.target.value)}
                        />
                        <button
                            className="btn btn-success"
                            type="submit"
                            style={{
                                backgroundColor: '#39ff14',
                                fontFamily: "'Orbitron', sans-serif",
                                fontWeight: 700
                            }}
                        >
                            <img src={Lupa} alt="Buscar" width="30px" />
                        </button>
                    </form>
                </div>
            </div>
        </nav>
    );
}
