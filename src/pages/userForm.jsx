import { Login } from "../Features/authentication/Login"
import { SignUP } from "../Features/authentication/SignUp"

export const UserForm =()=>{
    return(
        <>
  
<section className="vh-100 mt-5 bg-light p-5" >
  <div className="container-fluid h-custom">
    <div className="row d-flex justify-content-center align-items-center h-100">
      <div className="col-md-9 col-lg-6 col-xl-5">
        <img src="https://mdbcdn.b-cdn.net/img/Photos/new-templates/bootstrap-login-form/draw2.webp"
          className="img-fluid" alt="Sample image"/>
      </div>

      <div className="col-md-8 col-lg-6 col-xl-4 offset-xl-1">
        
      <div className="div">
           <button className="btn btn-outline-primary mx-3 ">SIGNUP</button>
        <button className="btn btn-outline-primary mx-3 ">LOGIN</button>
     
      </div>
         {/* <Login /> */}
         <SignUP />
      </div>
    </div>
  </div>
 
    <div className="text-white">
      Copyright © 2020. All rights reserved.
    </div>
 
 

</section>

        </>
    )
}





    {/*
 
 Conditional Rendering

 Based on the conditional the UI will update or render in the viewPort
 
 1)ifelse {}
 2)elementVariable 
 4)ternaryOperator ( ) ? t : f 
 4)switchCase     
 5)shortcircuit &&
 
 */}