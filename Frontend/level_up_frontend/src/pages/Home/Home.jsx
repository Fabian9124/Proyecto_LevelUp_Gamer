import { Footer } from "../../componentes/Footer/Footer"
import { Header } from "../../componentes/Header/Header"
import { Navbar } from "../../componentes/Navbar/Navbar"
import { Carousel } from "../../componentes/Carousel/Carousel"
import { Blog } from "../../componentes/Blog/Blog"
import { MostrarProductoAleatorio } from "../../componentes/MostrarProductoAleatorio/MostrarProductoAleatorio"

export function Home() {
    return (
        <>
            <div className="container-fluid">
                <Header />
                <Navbar />
                <Carousel />
                <MostrarProductoAleatorio />
                <Blog />
                <Footer />
            </div>
        </>
    )
}