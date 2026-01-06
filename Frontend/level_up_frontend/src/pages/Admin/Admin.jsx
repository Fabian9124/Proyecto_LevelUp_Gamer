import { useNavigate } from "react-router-dom";
import { logout } from '../../utils/auth';
import { Inventario } from "../../componentes/Inventario/Inventario";
import { AdministrarClientes } from '../../componentes/AdministrarClientes/AdministrarClientes';
import { AdministrarVentas } from '../../componentes/AdministrarVentas/AdministrarVentas';
import { MostrarMsjContacto } from "../../componentes/MostrarMsjContacto/MostrarMsjContacto";
import './Admin.css';


export function Admin() {
    const navigate = useNavigate();

    return (
        <>
            <div className="admin-layout">
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%' }}>
                    <h1 style={{ textAlign: 'center', margin: 0 }}>Panel de Administración</h1>
                    <div style={{ width: '100%', display: 'flex', justifyContent: 'flex-end', marginTop: 12 }}>
                        <button className="btn btn-primary me-2" onClick={() => navigate('/')}>volver al inicio</button>
                        <button className="btn btn-danger" onClick={() => logout(true)}>Cerrar sesión</button>
                    </div>
                </div>
                <Inventario />
                <AdministrarClientes />
                <AdministrarVentas />
                <MostrarMsjContacto />
            </div>

        </>
    )
}