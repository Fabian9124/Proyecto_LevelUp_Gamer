import { Footer } from "../../componentes/Footer/Footer";
import { Header } from "../../componentes/Header/Header";
import { Navbar } from "../../componentes/Navbar/Navbar";
import { ContactoForm } from "../../componentes/ContactoForm/ContactoForm";


export function Contacto(){
    return(
        <>
            <div className="container-fluid">
                <Header/>
                <Navbar/>
                <ContactoForm/>
                <Footer/>
            </div>
        </>
    )

}