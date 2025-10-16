import { useContext } from "react"
import { contextData } from "./Parent"

export const SubChild  =()=>{
    let message = useContext(contextData)
    return(
        <>
        <h3 className="text-light bg-primary p-4">This SubChild Data Component  <b className="text-light bg-dark">{message}</b></h3>
        </>
    )
}

