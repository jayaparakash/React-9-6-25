import axios from "axios"
import { pre } from "framer-motion/client"
import { useCallback, useEffect, useMemo, useState } from "react"

export const UserList = ()=>{

    let [users,setUsers] = useState([])
    let [searchBox,setSearchBox] = useState("")

    useEffect(()=>{
        async function fetchuser() {
            let {data} = await axios.get('https://dummyjson.com/users')
            console.log(data.users);
            setUsers(data.users)
        }
        fetchuser()
    },[])


    // filter with useMemo 
    let fillterData = useMemo((e)=>{
        return users.filter(userD => userD.firstName.toLowerCase().includes(searchBox.toLowerCase()) )
    },[users,searchBox])


    // callBack
    let handleData = useCallback((e)=>{
        setSearchBox(e.target.value)
    },[])


    // useMemo sort
    let sortData = useMemo(()=>{
        return [...fillterData].sort((a,b)=> a.firstName.toLowerCase() > b.firstName.toLowerCase() ? 1 :-1)
    },[fillterData])

    // useCallBack with Delete
    let deleteData = useCallback(async(person)=>{
        await axios.delete(`https://dummyjson.com/users/${person.id}`)

        setUsers(pre => pre.filter(personD => personD.id !== person.id))
    },[])


    // editData

    let [name,setName] = useState("")
    let [email,setEMail] = useState("")
    let [LastName,setLastName] = useState("")

    let editD = useCallback((person)=>{
        setName(person.firstName)
        setEMail(person.email)
        setLastName(person.lastName)
    },[])










   
    // function fillterData(e) {
    //     searchBox = e.target.value
    //     let tempData = userdata.filter(person => person.firstName.toLowerCase().includes(searchBox))
    //     setUsers([...tempData])
    // }

    // function sortData() {
    //     let tempData = userdata.sort((a,b)=>{
    //         if (a.firstName.toLowerCase() > b.firstName.toLowerCase()) {
    //             return 1
    //         } else {
    //             return -1
    //         }
    //     })

    //     setUsers([...tempData])
    // }


    return(
        <>

        <div className="container">

        <div className="col-5 my-5">
            <input type="search" className="form-control"  onChange={(e)=>handleData(e)} />
        </div>

            <div className="row">
                <div className="col-8">
                <table className="table table-light table-striped table-hover">
                    <thead>
                        <tr>
                            <th>S.No</th>
                            <th>FirstName</th>
                            <th>Email</th>
                            <th>lastName</th>
                            <th>gender</th>
                             <th>Delete</th>
                            <th>Edit</th>
                        </tr>
                    </thead>

                    <tbody>
                        {
                            sortData.map(person =>(
                            <tr key={person.id}>
                                <td>{person.id}</td>
                                <td>{person.firstName}</td>
                                <td>{person.email}</td>
                                <td>{person.lastName}</td>
                                <td>{person.gender}</td>
                                <td><button className="btn btn-danger" onClick={()=>deleteData(person)} >Delete</button></td>
                                <td><button className="btn btn-warning"  onClick={()=>editD(person)}>Edit</button></td>
                            </tr>
                            ))
                        }
                    </tbody>
                </table>
                </div>

                <div className="col-4 ">

                    <div className="card p-5">
                           <div className="">
                            <label htmlFor="" className="form-label">Name</label>
                            <input type="text" className="form-control"  value={name}/>
                        </div>

                         <div>
                            <label htmlFor="" className="form-label">email</label>
                            <input type="text" className="form-control" value={email}/>
                        </div>

                         <div>
                            <label htmlFor="" className="form-label">lastName</label>
                            <input type="text" className="form-control" value={LastName} />
                        </div>

                        <div>
                          <button className="btn btn-warning mt-4">Update</button>
                        </div>
                    </div>
                     
                </div>
            </div>
        </div>
        




{/* 
    useMemo and useCallBack

    which are performance optimizaion hooks
    which helps to aviod the recalcualtion and re function creation when the component get re-render 

    usememo
     usememo which memiozes (remember) the result of the calculation , and react will not recompute every time when component render 
     untill and unless dependencie changes 

     useCallBack 
     which rembers the funtion defintion it will aviod function recreation unless dependencie changes 

*/}








        </>
    )
}

