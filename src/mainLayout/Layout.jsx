 
import { Carsouel } from "../components/Carsouel"
import { Footer } from "../components/Footer"
import { Header } from "../components/Header"
import { Home } from "../pages/Home"

export const Layout = ()=>{
    return(
        <>
        <Header />
        <Carsouel />
        <Home />
        <Footer />
        </>
    )
}