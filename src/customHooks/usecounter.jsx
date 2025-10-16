import { useState } from "react"

export const usecounter = (intialvalue = 0)=>{

    let [count,setCount] = useState(intialvalue)

    let INC = ()=> setCount(count+1)
    let DEC = ()=> setCount(count-1)
    let Reset = ()=> setCount(intialvalue)

    return{count, INC,DEC ,Reset}
}