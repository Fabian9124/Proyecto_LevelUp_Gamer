import { Footer } from "../../componentes/Footer/Footer"
import { Header } from "../../componentes/Header/Header"
import { Navbar } from "../../componentes/Navbar/Navbar"
import { LoginBody } from "../../componentes/Login/LoginBody"


export function Login() {
    return(
        <>
            <div className="container-fluid">
                <Header/>
                <Navbar/>
                <LoginBody/>
                <Footer/>
            </div>
        </>
    )
}