import { Link } from 'react-router-dom';
import logo from '../../assets/img/Logo.png';
import './QuienesSomos.css';

// Componente QuienesSomosBody que muestra la misión y visión de la empresa
export function QuienesSomosBody() {
    return (
        <section>
            <div className="d-flex flex-column align-items-center justify-content-center py-2">

                <div>
                    <Link to="/"><img src={logo} alt="Logo" width="150" /></Link>
                </div>
                <h2>QUIENES SOMOS?</h2>
            </div>
            
            <div id="quienes-somos" className="text-center py-5 container">
                <div className="row justify-content-center">
                    <div className="col-12 col-md-8">
                        <h2>Misión</h2>
                        <p className="texto-quiensomos">
                            Proporcionar productos de alta calidad para gamers en todo Chile,
                            ofreciendo una experiencia de compra única y personalizada, con un
                            enfoque en la satisfacción del cliente y el crecimiento de la
                            comunidad gamer.
                        </p>
                    </div>
                </div>

                <div className="row justify-content-center mt-5">
                    <div className="col-12 col-md-8">
                        <h2>Visión</h2>
                        <p className="texto-quiensomos">
                            Ser la tienda online líder en productos para gamers en Chile,
                            reconocida por su innovación, servicio al cliente excepcional, y
                            un programa de fidelización basado en gamificación que recompense
                            a nuestros clientes más fieles.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}