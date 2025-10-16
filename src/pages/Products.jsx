
import React, { Suspense } from "react"
import { Loader } from "../components/Loader"

 const ProductsList = React.lazy(()=>import('../Features/Products/ProductsList'))


export const Products =()=>{
    return(
        <>
<div className="container">
    <h1 className="text-center text-light bg-dark">🛒ProductsData</h1>
    
       <Suspense fallback={<center><Loader /></center>} >
<ProductsList />
       </Suspense>

     
</div>












            
{/* 

Lazy-loading

in react Lazy-loading is loading a react Component or Data only when its need insttead of laoding entire Ui 


reactLazy
suspence ,=> fallBack 

framer-motion
AnimatedPresence
varinets
initial
animate
exit
tranisition
motion.div

*/}


{/* 
        LIFECYCLECOMPOENETS?METHODS IN REACT

        CLassComponent
            MountingPhase   => created or instilising component State  DOM
     
           => constructor() intialise the state
           => staticGetStateDrivedFromProps()  
           => renderMethod() 
           =>ComponentDidMount() => prevent sideEffect for the page

            updatePhase     => which update the  component state  DOM            
           => constructor() intialise the state
           => staticGetStateDrivedFromProps()  
           =>shouldComponentUpdate()
           =>getSnapShotBeforeComponentUpdate()
           =>ComponentDidUpdate() 
           => renderMethod() 
            unMountingPhase =>  destroy / clear the component data DOM
            componentDidUnmount()

        FunctionComponent

        LifeCycleMethodsIn Function COmpoents
        useState() 
        UseEffect() => 
            
            Which controls / handle the  side  effects for the page => dependence

            sideeffect => code that affects something outside of the react render cycle
            (api,eventlisteners,callbacks etc)

            two arguements in useEffect 
                =>CallBack
                =>dependince
                 whcih is list variables passed inthe array 

                 => which helps how time it would be re-run in the react

                []  => which runs at once => on mount
                [state]  => which run when the page changes => panigination
                [state,setState] => it run pages and when reize the page
                withOut dependence = > it causes infiteLoop




            useEffect(()=>{
                } , [])








        axios / fetch
        APIS
        asyncAwait()
        destructuring
*/}



        </>
    )
}


// class className extends Component{
// render(){
//     return(
//         <>
//         </>
//     )
// }
// }