
import { useLocation } from "react-router-dom"
import { Footer } from "../components/Footer"
import { Header } from "../components/Header"

import { AppRouter } from "../RouterDom/AppRouter"


export const Layout = () => {
let location = useLocation()
let hideComponent = ['/']
let showComponent = hideComponent.includes(location.pathname.toLowerCase())
    return (
        <>
            {!showComponent && <Header />}
            <AppRouter />
            {!showComponent && <Footer />}
        </>
    )
}
// UseLocation 