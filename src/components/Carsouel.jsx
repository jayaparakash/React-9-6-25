export const Carsouel = ()=>{
    return(
        <>
        <div id="carouselExample" className="carousel slide mb-5">
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img height={'250px'} src="https://images.pexels.com/photos/346529/pexels-photo-346529.jpeg" className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item">
      <img height={'250px'} src="https://images.pexels.com/photos/18493622/pexels-photo-18493622.jpeg" className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item">
      <img height={'250px'} src="https://images.pexels.com/photos/32205195/pexels-photo-32205195.jpeg" className="d-block w-100" alt="..."/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
        </>
    )
}