import { useState } from "react"
import { ChildA } from "./ChildA"
import { ChildB } from "./ChildB"

export const Parent = ()=>{

    let [coins,setCoins] = useState(0)
    return(
        <>

  <center>
      <div className="container bg-light mt-5 p-5">
        <h1>REACT -KINGDOM </h1>
        
       <b> Conis in KingDom </b>

       <ChildA coins={coins} setCoins={setCoins} />
       <ChildB coins={coins}  />

    </div>
  </center>

        
        </>
    )
}