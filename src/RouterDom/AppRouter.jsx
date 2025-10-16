import {  Route, Routes } from "react-router-dom"
import { Home } from "../pages/Home"
import { Products } from "../pages/Products"
import { Cart } from "../pages/Cart"
import { UserForm } from "../pages/userForm"
 
import { UserData } from "../pages/userData"
import { SingleProductD } from "../Features/Products/SingleProductD"

export const AppRouter = () => {
    return (
        <>
                <Routes>
                    <Route path="/home" element={<Home />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/products/:id"element={<SingleProductD />} />
                    <Route path="/cart" element={<Cart />} />
                    <Route path="/" element={<UserForm />} />
                    <Route path="/user" element={<UserData />} />
                </Routes>
        </>
    )
}

{/*
        
        React-Router-Dom 


        Which is an routing liabrary , for react application , it navigates between the pages with full reload page

       npm i react-router-dom

            <borwserRouter></browserRouter> => magical sage
                
            which wraps the compnents to enables cilent-side route using html5 api (push state , replacestate)

           <routes><routes> => general commandaer

           which is container that holds all individual route

            <route  path="/home" element={} /> => solder

                which used to define specific route  in application , it render when the path is matched

            Link  => replace of traditional <a> which helps to navigate between the page with full reload the page => horses

<LINK to={/home}>
        
        
        
        */}