import { uselocalstorage } from "./uselocalstorage"

export const Toggle = ()=>{

    let [theme , setTheme] = uselocalstorage('theme','light')

    function toggleBtn() {
        setTheme(theme === 'light' ? "dark" : "light")
    }

    let bgToggle = theme === 'light' ? "bg-light text-dark" : "bg-dark text-light"

    return(
        <>

        <div className={`${bgToggle} vh-100`}>
<center>
            <button className="btn btn-primary"  onClick={()=>toggleBtn()}>

                {
                    theme === 'light' ? (<i class="fa-solid fa-sun"></i>) : (<i class="fa-solid fa-moon"></i>)
                }    

         </button>
         </center>
        {/* </div> */}


        </div>


        </>
    )
}