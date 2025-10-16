import { createContext } from "react"
import { Child } from "./Child"

export const contextData = createContext()

export const Parent  =()=>{


    let message = "This is data is related to Black box"


    return(
        <>
       <center>

        <contextData.Provider value={message}>
        <h1 className="text-light bg-danger">This Parent Data Component</h1>
         <Child />
        </contextData.Provider>


       </center>














{/* 

    useContext which is an replace ment of propdrilling 
    which happen global state mangement
    any componet component can access the dat formt the grand parent with out invlovement the parent 
    
    
    createContext 
        which helps to create context Object

    provider 
        which provides/ or supplyies the data to the child components
    value 
       were we can the data / state

    useContext 
    which is used inside the child Component , with the help of useContext child component can cosume the data form the context
    
    
    advantages 
    which is replace of prop driling
    global state managemet happes
    we build using useContext small to medium applications

    dis Adv
    re-reneder happens when data is passed
    -------------------

smallApp => props
smallapp medium apps => useCOntext 
largescale Apps = > Redux








*/}











        </>
    )
}




