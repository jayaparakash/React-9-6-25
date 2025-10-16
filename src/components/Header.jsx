import { Link } from "react-router-dom"

export const Header = ()=>{
    return(
        <>
<nav className="navbar navbar-expand-lg bg-body-tertiary mb-5">
  <div className="container-fluid">
    <a className="navbar-brand" href="#">Navbar</a>
    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
      <span className="navbar-toggler-icon"></span>
    </button>
    <div className="collapse navbar-collapse" id="navbarSupportedContent">
      <ul className="navbar-nav me-auto mb-2 mb-lg-0">

{/* HOME PAGE   '/' => indexPage */}
        <li className="nav-item">
          <Link className="nav-link" to="/home" >Home</Link>  
        </li>

      {/* PRoducts */}
        <li className="nav-item">
          <Link className="nav-link" to="/products">Products</Link>
        </li>
        
      {/* Cart */}
        <li className="nav-item">
          <Link className="nav-link " to="/cart">Cart</Link>
        </li>
{/* userForm */}
        <li className="nav-item">
          <a className="nav-link " href="/">UserForm</a>
        </li>

{/* userList */}
        <li className="nav-item">
          <Link className="nav-link " to="/user">userList</Link>
        </li>

      </ul>
      <form className="d-flex" role="search">
        <input className="form-control me-2" type="search" placeholder="Search" aria-label="Search"/>
        <button className="btn btn-outline-success" type="submit">Search</button>
      </form>
    </div>
  </div>
</nav>

        </>
    )
}