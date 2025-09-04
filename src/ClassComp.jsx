import { Component } from "react";

class ClasComp extends Component{

    constructor(){
        super()

        this.state ={
            count:0
        }
    }

    INC(){
        this.setState({count:this.state.count+1})
    }

    
    DEC(){
        this.setState({count:this.state.count-1})
    }

    render(){
        return(
            <>
            <h1>garuda</h1>

            
        <button className="btn btn-primary" onClick={()=> this.INC()}>Inc</button>
{this.state.count}
        <button className="btn btn-danger" onClick={()=>this.DEC()}>Decc</button>

            </>
        )
    }
}

export default ClasComp;