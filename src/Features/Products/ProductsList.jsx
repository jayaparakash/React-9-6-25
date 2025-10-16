import axios from "axios"
import {motion, AnimatePresence } from "framer-motion"
import { useEffect, useState } from "react"
import { Link } from "react-router-dom"

const ProductsList = ()=>{
    
    let [products,setProducts] = useState([])

    let [page,setPage] = useState(1)

    let [search,setSearch] = useState("")

    let[category,setCategory] = useState("")

    let[categories,setCategories] = useState([])

    let [totalProducts,setTotalProducts] = useState(0)

    let perPage = 10;


    useEffect(()=>{
        
        async function dataP() {
            let {data} = await axios.get('https://dummyjson.com/products/category-list')
            // console.log(data);
            setCategories(data)
        }
        dataP()
    },[])


    useEffect(()=>{

        async function fectData() {
            let url = ``

            if (category) {
                url = `https://dummyjson.com/products/category/${category}`
                
            } else if(search) {
                url = `https://dummyjson.com/products/search?q=${search}`
            }else{
                url = `https://dummyjson.com/products?limit=100`
            }

            let {data} = await axios.get(url)
            // console.log(data.products);
            
            let allProductsData = data.products || []
            setTotalProducts(allProductsData.length)

            let paginated = allProductsData.slice((page-1)*perPage ,page*perPage)
            setProducts(paginated)

            

        }
        
        fectData()
        

    },[page,search,category])

let totalProductDataView = Math.ceil(totalProducts/perPage)

let cardvarient = {
    hidden :{opacity:0,y:50},
    visible:{opacity:1,y:0}
}


    return(
        <>

<div className="container">

            <div className="row justify-content-between">
                {/* serachBox */}
                <div className="col-4">
                    
                    <input 
                    className="form-control"
                    type="text"
                    value={search}
                    onChange={(e)=>{
                        setPage(1)
                        setSearch(e.target.value)
                        // console.log(e.target.value);
                        setCategory("")
                    }}

                    
                     />
                </div>

            {/* categoryList*/}
                <div className="col-4">

                    <select 
                    className="form-control"
                    onChange={(e)=>{
                        setPage(1)
                        setSearch("")
                        setCategory(e.target.value)
                        // console.log(e.target.value);
                        
                    }}
                    > 
                    <option value="">All categories</option>
                    {
                        categories.map((cat,i)=>(
                            <option value={cat} key={i}>{cat}</option>
                        ))
                    }
                    </select>
                  
                </div>
            </div>



            {/* productsData */}

            <div className="row gx-4 gy-4 mt-5">
                 <AnimatePresence>

                {
                   
                    products.map((item,i) =>(
                  
                            <motion.div 
                            
                            className="col-4 shadow text-center my-2 col-sm-12 col-md-4 col-lg-4" 

                            key={item.id}

                            variants={cardvarient}
                            initial="hidden"
                            animate="visible"
                            exit={{opacity:0,y:-50}}
                            transition={{duration:2,delay:i*0.3}}
                            
                            >
                            
                            <Link to={`/products/${item.id}`} className="nav-link">
                             <img src={item.thumbnail} style={{height:"200px", objectFit:"cover"}} loading="lazy" alt="" />
                            <h3>{item.title}</h3>
                            <p>{item.description.length > 100 ? item.description.slice(0,100)+"..." : item.description}</p>
                        
                       
                            </Link>
                            
                    </motion.div>
                    ))
                 
                }
                   </AnimatePresence>

            </div>


            <div className="row justify-content-center">
                {
                    totalProductDataView > 1 && (
                        Array.from({length : totalProductDataView} , (_,i)=>i+1).map(btn =>(
                            <div className="col-1" key={btn}>
                                <button className="btn btn-primary" onClick={()=>setPage(btn)}>{btn}</button>
                            </div>
                        ))
                    )
                }
            </div>

    
</div>
         
        
        </>
    )
}

export default ProductsList















// import axios from "axios"
// import { useState } from "react"
// import { useEffect } from "react"
// import { Loader } from "../../components/Loader"

// export const ProductsList = () => {


//     let [products, setProducts] = useState([])

//     let [page,setPage] = useState(1)

//     let totalCards = 10;


//     useEffect(() => {

//         async function productsApi() {
//             let { data } = await axios.get('https://dummyjson.com/products?limit=100')
//             console.log(data.products);
//             setProducts(data.products)
//         }

//         productsApi()

//     }, [])

//     let pagination = products.slice((page-1) * totalCards , page*totalCards)


//     return (
//         <>

//             <div className="container">
//                 <div className="row ">

//                     {
//                         pagination.length > 0 ? <>
                        
//                       {  pagination.map(item => (
//                             <div className="col-3 card my-2">
//                                 <img src={item.thumbnail} alt="" height={"200px"} width={'100%'} />
//                                 <div className="card-body">
//                                     <h2 className="card-title">{item.title}</h2>
//                                     <p className="card-text">{item.description}</p>
//                                 </div>
//                             </div>
//                         ))
// }
//                         </> : <><center className="mt-5"><Loader /> </center></>
//                     }


//                 </div>
//                 <div className="row justify-content-center my-5">
//                 {
//                     [1,2,3,4,5,6,7,8,9,10].map(btn =>(
//                         <div className="col-1">
//                             <button className={`btn ${page === btn ? "btn-secondary":"btn-primary"}`} onClick={()=>setPage(btn)}>{btn}</button>
//                         </div>
//                     ))
//                 }
//                 </div>
//             </div>

//         </>
//     )
// }