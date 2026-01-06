import { Link } from 'react-router-dom';

export function Footer() {
    return (
        <>
            <footer className="bg-dark text-light mt-5 py-4">
            <div className="container">
                <div className="row">
                    <div className="col-md-3 mb-3 futer_columna">
                        <h5 className="fw-bold">Sobre Nosotros</h5>
                        <p style={{ fontSize: 14 }}>
                            Level-Up Gamer es una tienda online en Chile que ofrece productos de alta calidad para
                            gamers, con envíos a todo el país, enfocándose en una experiencia de compra única,
                            atención al cliente y un programa de fidelización innovador.
                        </p>
                    </div>
                    <div className="col-md-3 mb-3 futer_columna">
                        <h5 className="fw-bold">Enlaces</h5>
                        <ul className="list-unstyled">
                            <li><Link to="/" className="text-light text-decoration-none">Inicio</Link></li>
                            <li><Link to="/productos" className="text-light text-decoration-none">Productos</Link></li>
                            <li><Link to="/contacto" className="text-light text-decoration-none">Contacto</Link></li>
                            <li><Link to="/quienessomos" className="text-light text-decoration-none">Quienes Somos</Link></li>
                        </ul>
                    </div>

                    <div className="col-md-3 mb-3 futer_columna">
                        <h5 className="fw-bold">Productos</h5>
                        <ul className="list-unstyled">
                            <li><Link to="/productos?categoria=Juegos%20de%20Mesa"
                                    className="text-light text-decoration-none">Juegos de Mesa</Link></li>
                            <li><Link to="/productos?categoria=Accesorios"
                                    className="text-light text-decoration-none">Accesorios</Link></li>
                            <li><Link to="/productos?categoria=Consolas"
                                    className="text-light text-decoration-none">Consolas</Link></li>
                            <li><Link to="/productos?categoria=Computadores%20Gamers"
                                    className="text-light text-decoration-none">Computadores Gamers</Link></li>
                            <li><Link to="/productos?categoria=Sillas%20Gamers"
                                    className="text-light text-decoration-none">Sillas Gamers</Link></li>
                            <li><Link to="/productos?categoria=Mouse"
                                    className="text-light text-decoration-none">Mouse</Link></li>
                            <li><Link to="/productos?categoria=Mousepad"
                                    className="text-light text-decoration-none">Mousepad</Link></li>
                            <li><Link to="/productos?categoria=Poleras%20Personalizadas"
                                    className="text-light text-decoration-none">Poleras Personalizadas</Link></li>
                        </ul>
                    </div>

                    <div className="col-md-3 mb-3 futer_columna">
                        <h5 className="fw-bold">Contacto</h5>
                        <p style={{ fontSize: 14, marginBottom: 5 }}>📧 contacto@levelupgamer.cl</p>
                        <p style={{ fontSize: 14, marginBottom: 5 }}>📱 +56 9 9999 9999</p>
                        <p style={{ fontSize: 14 }}>📍 Envíos a todo Chile</p>
                    </div>
                </div>
            </div>
        </footer>
        <footer className="bg-dark text-white py-0">
            <div className="container text-center">
                <p>&copy; 2025 Level-Up Gamer. Todos los derechos reservados.</p>
            </div>
        </footer>
        </>
    )

}