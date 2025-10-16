import { useEffect, useRef, useState } from "react"

export const UseRef = ()=>{

    let [count,setCount] = useState(0)

    let previousRef = useRef()

    useEffect(()=>{
        previousRef.current = count

    },[count])


    return(
        <>
      <center>
          <h2>current Value :{count} </h2>
          <h2>previous Value :{previousRef.current} </h2>
          <button className="btn btn-primary" onClick={()=>setCount(count+1)}>Update</button>
        
      </center>
        </>
    )
}

   {/* 
        
            useRef

            which is react built in hook it creates a mutable object refernce 
            it helps to prevent without causing any re-render when the components values changes

            // dom manipulations => foucs,events etc
            // storing mutable values
            // performance optimuzation

           let value =  useRef(number,null, object )
           value.current = {current : value}

                   
        */}