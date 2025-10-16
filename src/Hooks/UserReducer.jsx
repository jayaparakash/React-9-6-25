import { useReducer } from "react"

export const Reducer = () => {
    



    let reducer = (previousValue, action) => {
        // console.log(`previousValue : ${previousValue} `);
        switch (action.type) {
          
            
            case "Increment":
                //   console.log(action);
                return previousValue  + action.payload;

            case "decrement":
                // console.log(action);

                return previousValue - action.payload ;
            default:
                break;
        }
    }

            
    let [state, dispatch] = useReducer(reducer, 0)
    return (
        <>

            <center>

                <h1>Count : {state}</h1>

                <button className="btn btn-primary" onClick={() => dispatch({type:"Increment" , payload:10})}>INC</button>

                <button className="btn btn-danger" onClick={() => dispatch({type:"decrement" ,payload:5})}>DEC</button>




            </center>

        </>
    )
}

        // console.log(`action is ${action}`);
        //  console.log(`actionType is ${action.type}`);
        //   console.log(`actionPayload is ${action.payload}`);

        // switch (action) {
        //     case "Increment":
        //         return previousValue + 1 ;

        //     case "Decrment":
        //         return previousValue - 1;


        //     default:
        //         return previousValue

        // }

        // method2




{/* 

Usereducer

which is hook methods it helps to manage a complex logic state in predictable way => it works similar to redux
which is an alternate for useState
it manages the state in multiple value    

it only shars manage the state locally with in its component


let [state, dispatch] = useReducer(reducerFUn , type of data)

reducerFun (currentstate , action => type, payload )

        
        */}