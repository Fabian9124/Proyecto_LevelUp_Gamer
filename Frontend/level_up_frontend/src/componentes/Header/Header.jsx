import { Link } from 'react-router-dom';
import { useCarrito } from '../../context/CarritoContext';
import logo from '../../assets/img/Logo.png';
import usuario from '../../assets/img/Usuario.png';
import carro from '../../assets/img/Carro.png';
import { getToken, isTokenValid } from '../../utils/auth';


export function Header() {
    const token = getToken();
    const { cantidadTotal } = useCarrito();
    let target = '/login';
    let displayName = null;
    try {
        if (token && isTokenValid(token)) {
            const s = localStorage.getItem('sesionUsuario') || localStorage.getItem('sesionCliente') || localStorage.getItem('sesion') || localStorage.getItem('usuario');
            if (s) {
                try {
                    const obj = JSON.parse(s);
                    const role = (obj.rol || obj.role || '').toString().toLowerCase();
                    if (role.includes('admin')) target = '/admin';
                    else target = '/cliente';
                    // muestar el nombre y apellido si es un cliente que esta con su sesion 
                    if (role.includes('cliente')) {
                        const nombre = (obj.nombre || '').toString().trim();
                        const apellido = (obj.apellido || '').toString().trim();
                        const full = `${nombre} ${apellido}`.trim();
                        if (full) displayName = full;
                    }
                } catch (e) {
                    target = '/cliente';
                }
            } else {
                target = '/cliente';
            }
        }
    } catch (e) {}

    return (
        <>
            <header className="d-flex justify-content-between align-items-center py-3">
                <div>
                    <Link to="/"><img src={logo} alt="Logo" width="70" /></Link>
                </div>
                <h1>Bienvenido a Level-Up Gamer!</h1>
                <div className="d-flex gap-3 align-items-center">
                    {displayName && <span className="me-2 text-white" style={{fontWeight:700}}>{displayName}</span>}
                    <Link to={target}><img src={usuario} alt="Usuario" width="40" /></Link>
                    <Link to="/carrito" className="position-relative" style={{ display: 'inline-block', marginRight: '15px' }}>
                        <img src={carro} alt="Carrito de Compras" width="40" />
                        {cantidadTotal > 0 && (
                            <span 
                                className="position-absolute badge rounded-pill"
                                style={{ 
                                    backgroundColor: '#39ff14',
                                    color: '#000',
                                    fontWeight: 'bold',
                                    fontSize: '0.7rem',
                                    padding: '0.25em 0.5em',
                                    top: '-5px',
                                    right: '-10px',
                                    minWidth: '20px',
                                    textAlign: 'center'
                                }}
                            >
                                {cantidadTotal}
                            </span>
                        )}
                    </Link>
                   
                </div>
            </header>
        </>
    )

}

export default Header;