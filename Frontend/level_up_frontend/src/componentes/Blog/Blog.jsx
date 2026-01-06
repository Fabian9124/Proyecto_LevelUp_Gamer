import img1 from '../../assets/img/img_incio/asus2.jpg';
import img2 from '../../assets/img/img_incio/Descuento2.png';
import img3 from '../../assets/img/img_incio/gta6.webp';
import img4 from '../../assets/img/img_incio/catan.jpg';
import './Blog.css';
// Componente Blog para mostrar entradas informativas en la página de inicio
export function Blog() {
    const textosBlog = [
        {
            titulo: "PC Gamer ASUS ROG Strix: potencia y estilo para gamers!",
            parrafos: [
                "Rendimiento extremo para jugadores exigentes:",
                "La serie ASUS ROG Strix se ha consolidado como una de las favoritas entre los gamers que buscan alto rendimiento y diseño atractivo. Sus placas madre y laptops combinan procesadores de última generación, tarjetas gráficas potentes y sistemas de enfriamiento avanzados, permitiendo jugar títulos AAA con gráficos al máximo sin problemas de temperatura. Además, su estética RGB personalizable y características orientadas a gaming hacen que cada setup luzca espectacular."
            ],
            imagen: img1,
            alt: "Blog Imagen 1",
            posicion: "izquierda"
        },
        {
            titulo: "¡Descuento Exclusivo de por Vida para la Comunidad Duoc!",
            parrafos: [
                "Si eres estudiante, egresado o miembro de la comunidad Duoc UC, ahora puedes disfrutar de un 20% de descuento de por vida en todos nuestros servicios. Solo necesitas registrarte con tu correo institucional de Duoc para acceder automáticamente a este beneficio exclusivo.",
                "Aprovecha esta oportunidad y forma parte de nuestra comunidad con ventajas permanentes."
            ],
            imagen: img2,
            alt: "Blog Imagen 2",
            posicion: "derecha"
        },
        {
            titulo: "GTA 6 promete revolucionar la saga",
            parrafos: [
                "Rockstar Games ha confirmado que GTA VI está en desarrollo, y los fans esperan una experiencia aún más inmersiva que en títulos anteriores.",
                "Se anticipa un mapa enorme y dinámico, con ciudades inspiradas en lugares reales y nuevas mecánicas de juego, incluyendo interacciones más profundas con NPCs y misiones más complejas. Los rumores apuntan a que habrá multijugador integrado desde el lanzamiento, siguiendo la línea del éxito de GTA Online."
            ],
            imagen: img3,
            alt: "Blog Imagen 3",
            posicion: "izquierda"
        },
        {
            titulo: "Catan sigue conquistando a jugadores de todo el mundo",
            parrafos: [
                "Estrategia y diversión en cada partida",
                "Desde su lanzamiento, Catan se ha convertido en uno de los juegos de mesa más populares del mundo. Su mezcla de estrategia, negociación y azar permite que cada partida sea única, manteniendo a los jugadores al borde de la tensión mientras construyen caminos, asentamientos y ciudades. Además, las versiones digitales y aplicaciones móviles han llevado Catan a una audiencia global de gamers, permitiendo partidas en línea con amigos o rivales de cualquier parte del mundo."
            ],
            imagen: img4,
            alt: "Blog Imagen 4",
            posicion: "derecha"
        }
    ];
    // Renderizar el componente Blog con las entradas informativas
    return (
        <div className="container my-5" id="blog-container">
            <h2>¿Sabías que?</h2>

            {textosBlog.map((entrada, index) => (
                <div
                    key={index}
                    className="row align-items-center mb-5"
                >
                    {entrada.posicion === "izquierda" ? (
                        <>
                            <div className="col-md-6 d-flex justify-content-center pe-md-3">
                                <img
                                    src={entrada.imagen}
                                    alt={entrada.alt}
                                    className="blog-img rounded"
                                    style={{ maxHeight: "300px" }}
                                />
                            </div>
                            <div className="col-md-6 ps-md-3 blog-texto">
                                <h2>{entrada.titulo}</h2>
                                {entrada.parrafos.map((p, i) => (
                                    <p key={i}>{p}</p>
                                ))}
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="col-md-6 pe-md-3 blog-texto">
                                <h2>{entrada.titulo}</h2>
                                {entrada.parrafos.map((p, i) => (
                                    <p key={i}>{p}</p>
                                ))}
                            </div>
                            <div className="col-md-6 d-flex justify-content-center ps-md-3">
                                <img
                                    src={entrada.imagen}
                                    alt={entrada.alt}
                                    className="blog-img rounded"
                                    style={{ maxHeight: "300px" }}
                                />
                            </div>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
}