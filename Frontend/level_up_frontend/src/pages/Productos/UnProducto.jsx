import { Footer } from "../../componentes/Footer/Footer"
import { Header } from "../../componentes/Header/Header"
import { ProductoDetalle } from "../../componentes/MostrarProducto/ProductoDetalle"
import { Navbar } from "../../componentes/Navbar/Navbar"


export function UnProducto (){
    return(
        <>
            <div className="container-fluid">
                <Header/>
                <Navbar/>
                <ProductoDetalle/>
                <Footer/>
            </div>
        </>
    )
}