import { Footer } from "../../componentes/Footer/Footer"
import { Header } from "../../componentes/Header/Header"
import { Navbar } from "../../componentes/Navbar/Navbar"
import { FormularioRegistro } from "../../componentes/Registro/FormularioRegistro"


export function Registro() {
    return(
        <>
            <div className="container-fluid">
                <Header/>
                <Navbar/>
                <FormularioRegistro />
                <Footer/>
            </div>
        </>
    )
}