
import { CounterApp } from "./customHooks/CounterApp"
import { Toggle } from "./customHooks/Toggle"
import { UseRef } from "./Hooks/useRef"
import { Reducer } from "./Hooks/UserReducer"
import { Layout } from "./mainLayout/Layout"
import { Parent } from "./usseContext/Parent"

export const App = ()=>{
    return(
        <>

        {/* state Lifting  */}


{/*
 lifiting state up is all about moving a peice of state(data)  up to its closest common parent component 

here a muliticomponent can share and use the state



*/}



{/* <Layout /> */}
{/* <Parent /> */}
        {/* <CounterApp /> */}
        {/* <Toggle /> */}
        <Reducer />
        {/* <UseRef />/ */}
        
        </>
    )
}