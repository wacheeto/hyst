import React from 'react'
import logo from '../assets/YCIWFY.png'
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg " id="navbar-header" data-aos="fade">
        <div className="container-fluid px-3 py-2 max-container">
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" 
                data-bs-target="#navbarNav" aria-controls="navbarNav" 
                aria-expanded="false" aria-label="Toggle navigation">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse  " id="navbarNav">
                <ul className="navbar-nav  mx-auto w-100 d-flex justify-content-around ">
                    <li className="nav-item ">
                        <a className="nav-link main-text" href="/">Home</a>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link main-text" href="/#about">About</a>
                    </li>
                    <li className="nav-item ">
                        <div className="logo-container " >
                            <img src={logo} alt="" className='logo'/>
                        </div>
                    </li>
                    <li className="nav-item">
                        <a className="nav-link   text-dark" href="/#menu">Menu</a>     
                    </li>
                    <li className="nav-item">
                        <a className="nav-link main-text" href="/#contact">Contact</a>
                    </li>
                </ul>
            </div>
        </div>
    </nav>
  )
}

export default Navbar