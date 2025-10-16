import { SubChild } from "./subChild"
export const Child  =()=>{
    return(
        <>
        <h2 className="text-light bg-warning p-4 ">This Child Data Component  <b className="text-light bg-dark">{}</b> </h2>
        <SubChild  />
        </>
    )
}

