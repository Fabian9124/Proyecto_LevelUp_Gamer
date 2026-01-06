import { Footer } from "../../componentes/Footer/Footer"
import { Header } from "../../componentes/Header/Header"
import { Navbar } from "../../componentes/Navbar/Navbar"
import { QuienesSomosBody } from "../../componentes/QuienesSomos/QuienesSomosBody"

export function QuienesSomos() {
    return(
        <>
            <div className="container-fluid">
                <Header/>
                <Navbar/>
                <QuienesSomosBody/>
                <Footer/>
            </div>
        </>
    )
}