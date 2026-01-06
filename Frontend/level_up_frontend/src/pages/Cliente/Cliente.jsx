import { useState, useEffect } from "react";
import { useNavigate } from 'react-router-dom';
import { Footer } from "../../componentes/Footer/Footer"
import { Header } from "../../componentes/Header/Header"
import { Navbar } from "../../componentes/Navbar/Navbar"
import SesionCliente from "../../componentes/SesiónCliente/SesionCliente";
import MisCompras from "../../componentes/MisCompras/MisCompras";
import "./Cliente.css";

export function Cliente() {
    const [tabActiva, setTabActiva] = useState('perfil');
    const [nombreUsuario, setNombreUsuario] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        // Verificar sesión al cargar
        let sesion = JSON.parse(localStorage.getItem('sesionCliente') || 'null');
        if (!sesion) sesion = JSON.parse(localStorage.getItem('sesionUsuario') || 'null');
        if (!sesion) sesion = JSON.parse(localStorage.getItem('cliente') || 'null');
        
        if (!sesion || (!sesion.id && !sesion.correoUsuario)) {
            navigate('/login');
            return;
        }
        
        // Obtener nombre del usuario
        if (sesion.nombre) {
            setNombreUsuario(sesion.nombre);
        }
    }, [navigate]);

    return (
        <>
            <div className="container-fluid">
                <Header />
                <Navbar />
                
                <div className="container my-4">
                    {/* Pestañas de navegación */}
                    <ul className="nav nav-tabs nav-tabs-cliente mb-3">
                        <li className="nav-item">
                            <button 
                                className={`nav-link ${tabActiva === 'perfil' ? 'active' : ''}`}
                                onClick={() => setTabActiva('perfil')}
                            >
                                <i className="bi bi-person-circle me-2"></i>
                                Mi Perfil
                            </button>
                        </li>
                        <li className="nav-item">
                            <button 
                                className={`nav-link ${tabActiva === 'compras' ? 'active' : ''}`}
                                onClick={() => setTabActiva('compras')}
                            >
                                <i className="bi bi-bag-check me-2"></i>
                                Mis Compras
                            </button>
                        </li>
                    </ul>

                    {/* Contenido según la pestaña activa */}
                    <div className="tab-content">
                        {tabActiva === 'perfil' && <SesionCliente />}
                        {tabActiva === 'compras' && <MisCompras />}
                    </div>
                </div>

                <Footer />
            </div>
        </>
    );
}

export default Cliente;