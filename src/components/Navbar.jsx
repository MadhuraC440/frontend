import React from 'react'
import { NavLink } from 'react-router-dom'
import '../assets/css/Navbar.css'

const Navbar = () => {
  return (
    <>
      <nav className='navbar navbar-expand-lg navbar-dark bg-dark'>
        <div className='container-fluid'>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navMenu"
            aria-controls="navMenu"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className='collapse navbar-collapse justify-content-between' id='navMenu'>
            <div className='d-flex'>
              <NavLink className='navbar-brand' to='/'>Home</NavLink>
              <NavLink className='navbar-brand' to='/about'>About</NavLink>
              <NavLink className='navbar-brand' to='/contact'>Contact</NavLink>
              <NavLink className='navbar-brand' to='/services'>Services</NavLink>
            </div>

            <div className="dropdown">
              <button
                className="btn btn-secondary dropdown-toggle"
                type="button"
                id="dropdownMenuButton1"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <i className='bi bi-person-circle fs-3' />
              </button>
              <ul className="dropdown-menu dropdown-menu-end text-center" aria-labelledby="dropdownMenuButton1">
                <li><NavLink className="dropdown-item" to='/sign-in'>Sign-In</NavLink></li>
                <li><hr className='dropdown-divider' /></li>
                <li><NavLink className="dropdown-item" to='/register'>Register</NavLink></li>
              </ul>
            </div>
          </div>
        </div>
      </nav>
    </>
  )
}

export default Navbar