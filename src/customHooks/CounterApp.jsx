import { usecounter } from "./usecounter"

export const CounterApp = ()=>{

    let {INC,DEC,Reset,count} = usecounter(10)
    return(
        <>

       <center>

         <h2>Count:{count}</h2>

        <button className="btn btn-primary" onClick={()=>INC()}>INC</button>
        <button className="btn btn-danger " onClick={()=>DEC()}>DEC</button>
        <button className="btn btn-warning" onClick={()=>Reset()}>Reset</button>

       </center>
       
        </>
    )
}

 {/* 
        
        hooks

        built-in-Hooks
            
        which is already defined by the react library

        built-in-hook which controls behaviour of the components

        state & lifecyclehook
            =>useState
            =>useEffect
        performacehook
            usememo
            useCallBack
            useRef
        contexthook
            useContext

            
        smallscaleapplication => props
        intermediaryApplciations => useContext
        largeScaleApplications => redux        


        custom-hooks (user defined hooks)
            these are your own hooks => which can be created with one or more built in hooks
        
        its like javascript function were its name starts use which allows reuseble logic across to multiple components
        
        uselocalStorage 
        useformlogin/signUp
        usevalidation
        useToggle           
        
        
        */}
        