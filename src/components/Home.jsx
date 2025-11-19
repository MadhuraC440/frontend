import React from 'react'
import  Navbar from './Navbar'
import image1 from '../assets/images/image1.jpg'
import image2 from '../assets/images/image2.jpg'
import image3 from '../assets/images/image3.jpg'
import image4 from '../assets/images/image4.webp'
import logo2 from '../assets/images/logo2.png'
import '../assets/css/Home.css'
import logo from './logo.js'
import { NavLink } from 'react-router-dom'
const Home = () => {
  return <>
    <Navbar/><br/>
   <div id="carouselExampleIndicators" className="carousel slide carousel-dark carousel-fade" data-bs-ride="carousel" data-bs-interval='3000'>
  <div className="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" className="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="3" aria-label="Slide 4"></button>
    </div>
  <div className="carousel-inner">
    <div className="carousel-item active">
      <img src={image1} className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src={image2} className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src={image3} className="d-block w-100" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src={image4} className="d-block w-100" alt="..."/>
    </div>
  </div>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
<br/>
<div className="d-flex flex-row flex-wrap gap-4">
  {logo.map((x, index) => (
    <div key={index} className="card">
      <img src={x} className="card-img-top" alt={`logo-${index}`} />
      <div className="card-body">
        <NavLink to="/about" className="btn btn-outline-dark">
  Explore?
</NavLink></div>
    </div>
  ))}
</div>
  </>
}

export default Home