import React from 'react'
import logo from '../assets/YCIWFY.png'
const Footer = () => {
  return (
    <footer className=" d-flex align-items-center justify-content-center flex-column px-2 py-4 mt-5" id='footer'>
        {/* <div className="mb-3">
            icon
        </div> */}
        <div className="max-container w-100 text-dark ">
            <div className="row g-5">
                <div className="col-12 col-md-6">
                    <div className="d-flex flex-column">
                        <h1 className='large-text fw-bold main-font'>Your Coffee is Waiting</h1>
                        <span className='text-muted sub-font text-center'>and so are we.</span>
                    </div>
                </div>
                <div className="col-12 col-md-6">
                    <div className="content-center h-100 w-100">
                        <ul className="list-unstyled me-auto w-100 d-flex justify-content-around sub-font ">
                            <li className="nav-item ">
                                <a className="nav-link main-text" href="/">Home</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link main-text" href="/#about">About</a>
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
            </div>
            <div className='content-center sub-font '>
                <i class="fa fa-brands fa-github"></i>
                <span>/wachee2</span>
            </div>
            <div className="content-center mt-2 sub-font">
                <span className='text-muted'>&copy; 2025</span>
            </div>
        </div>
    </footer>
  )
}

export default Footer