import axios from "axios"
import { useState } from "react"
import { useNavigate } from "react-router-dom"

export const SignUP = () => {

  let navigate = useNavigate()

  let [formData, setFormData] = useState({
    name: '',
    password: '',
    email: '',
    mobile: '',
  })

  

  let [message, setMessage] = useState("")

  let userNamePattren = /^[A-Z][a-z]{5,8}$/
  let passwordpattren = /^[A-Z][a-z0-9]{4,8}$/
  let emailPattren = /^[A-Za-z0-9+-]+@[A-Za-z0-9_%]+\.[A-Za-z]{2,}$/
  let mobilePattren = /^[6-9][0-9]{9}$/


  function handleData(e) {
    let { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }


  async function formSubmit(e) {
    e.preventDefault()
    setMessage("")

    let { name, email, password, mobile } = formData;

    if (!name || !email || !password || !mobile) {
      return setMessage("Kindly Fill the box")
    }

    if (!userNamePattren.test(name)) {
      return setMessage('Invalid UserName')
    }

    if (!emailPattren.test(email)) {
      return setMessage('Invalid Email')
    }

    if (!passwordpattren.test(password)) {
      return setMessage('Invalid password')
    }

    if (!mobilePattren.test(mobile)) {
      return setMessage('Invalid mobileNumber')
    }


    try {

      let dataApi = await axios.post('http://localhost:8080/api/auth/signup', {
        name,
        password,
        email,
        mobile
      })

      setTimeout(() => {
        navigate('/home')
      }, 2000)



    } catch (err) {
      console.log(err);

    }



  }






  return (

    <>
      <form action="https://www.achieversit.com" >
        {/* userName */}

        <h1 className="text-light bg-warning my-5 text-center p-3 rounded">SignUpForm</h1>

        <div data-mdb-input-init className="form-outline mb-4">
          <label className="form-label" for="form3Example3">UserName</label>
          <input type="text" id="form3Example3" className="form-control form-control-lg" name="name" value={(formData.name)} onChange={handleData}
            placeholder="Enter a valid email address" />

        </div>

        {/* <!-- Email input --> */}

        <div data-mdb-input-init className="form-outline mb-4">
          <label className="form-label" for="form3Example3">Email</label>

          <input type="email" id="form3Example3" className="form-control form-control-lg"
            placeholder="Enter a valid email address" name="email" value={(formData.email)} onChange={handleData} />

        </div>

        {/* Password */}

        <div data-mdb-input-init className="form-outline mb-3">
          <label className="form-label" for="form3Example4">Password</label>
          <input type="password" id="form3Example4" className="form-control form-control-lg"
            placeholder="Enter password" name="password" value={(formData.password)} onChange={handleData} />

        </div>


        {/* mobilenumber */}
        <div data-mdb-input-init className="form-outline mb-3">
          <label className="form-label" for="form3Example4">MObileNumber</label>

          <input type="text" id="form3Example4" className="form-control form-control-lg"
            placeholder="Enter password" name="mobile" value={(formData.mobile)} onChange={handleData} />

        </div>



        <div className="d-flex justify-content-center align-items-center">


          <div className="col-5">
            <button className="btn btn-outline-warning" onClick={(e) => formSubmit(e)}>Submit</button>
          </div>



        </div>
        <div className="alert text-light ">
          <h1 className="bg-danger">{message}</h1>
        </div>


      </form>

     
    </>
  )
}