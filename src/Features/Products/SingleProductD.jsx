import axios from "axios"
import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

export const SingleProductD = () => {

    let [detail, setDetail] = useState({})

    let { id } = useParams()
    console.log(id);

    useEffect(() => {
        async function singleP() {
            let { data } = await axios(`https://dummyjson.com/products/${id}`)
            console.log(data);
            setDetail(data)
        }
        singleP()
    }, [])


    return (
        <>

            <div className="container p-5">

                <div className="row p-5 shadow justify-content-between">
                    <div className="col-8 ">
                        <img src={detail.thumbnail} className="" width={'100%'} height={'300px'} alt="" />
                    </div>

                    <div class="card-body col-4 p-2 mt-4">
                        <h2 class="card-title">{detail.title}</h2>
                        <p class="card-text">{detail.description}</p>
                        <mark>{detail.price}</mark>
                        <span>{detail.rating}</span>
                        <br />
                        <button className="btn btn-outline-warning m-4 ">Add to Cart</button>
                        <button className="btn btn-outline-danger  m-4 ">Remove</button>
                    </div>
                </div>
            </div>
        </>
    )
}



/*
       

       useParam()

       which allows dynamic routing parameters (value) 

      http://localhost:5173/products/${1}
       
       
       */