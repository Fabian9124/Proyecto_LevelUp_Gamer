import { Footer } from "../../componentes/Footer/Footer"
import { Header } from "../../componentes/Header/Header"
import { MostrarProducto } from "../../componentes/MostrarProducto/MostrarProducto"
import { Navbar } from "../../componentes/Navbar/Navbar"


export function Productos (){
    return(
        <>
            <div className="container-fluid">
                <Header/>
                <Navbar/>
                <MostrarProducto/>
                <Footer/>
            </div>
        </>
    )
}