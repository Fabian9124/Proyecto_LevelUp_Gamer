import { Link } from 'react-router-dom';
import img1 from '../../assets/img/img_incio/asus1publicidad.png';
import img2 from '../../assets/img/img_incio/descuento1.png';
import img3 from '../../assets/img/img_incio/Publicidad2.png';
import './Carousel.css';
// Componente Carousel para mostrar un carrusel de imágenes en la página de inicio
export function Carousel() {
    return (
        <div className="container my-4">
            <div id="demo" className="carousel slide" data-bs-ride="carousel" style={{ marginTop: '5px' }}>

                {/* Indicadores / Dots */}
                <div className="carousel-indicators">
                    <button type="button" data-bs-target="#demo" data-bs-slide-to="0" className="active"></button>
                    <button type="button" data-bs-target="#demo" data-bs-slide-to="1"></button>
                    <button type="button" data-bs-target="#demo" data-bs-slide-to="2"></button>
                </div>

                {/* Slides */}
                <div className="carousel-inner">

                    <div className="carousel-item active">
                        <Link to="/productos/asus">
                            <img src={img1} alt="Publicidad Asus" className="d-block w-65 rounded imagen-carousel" />
                        </Link>
                    </div>

                    <div className="carousel-item">
                        <Link to="/ofertas">
                            <img src={img2} alt="Descuento" className="d-block w-65 rounded imagen-carousel" />
                        </Link>
                    </div>

                    <div className="carousel-item">
                        <Link to="/promociones">
                            <img src={img3} alt="Publicidad 2" className="d-block w-65 rounded imagen-carousel" />
                        </Link>
                    </div>
                </div>

                {/* Controles izquierda/derecha */}
                <button className="carousel-control-prev" type="button" data-bs-target="#demo" data-bs-slide="prev">
                    <span className="carousel-control-prev-icon"></span>
                </button>
                <button className="carousel-control-next" type="button" data-bs-target="#demo" data-bs-slide="next">
                    <span className="carousel-control-next-icon"></span>
                </button>
            </div>
        </div>
    );
}