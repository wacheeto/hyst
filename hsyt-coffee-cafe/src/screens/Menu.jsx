import React from 'react'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import coffeePerson from '../assets/coffee-person.png'
import matcha from '../assets/matcha.png'
import group from '../assets/snacks.png'

const Menu = () => {
  return (
    <>
      <Navbar/>
      <div id='menu-bg'>
        <div className="container max-container-menu content-center flex-column py-2 px-3" data-aos="fade-up">
          <div className="coffee-logo-container content-center w-100 " id='menu-coffees'>
            <img src={coffeePerson} alt="coffee - logo" id='img-menu'/>
          </div>
          <div className="d-flex w-100 justify-content-between main-font">
            <span className='fs-4 '>Coffee Classics
              <span className='ms-1' style={{fontSize:"12px"}}>(can be iced or hot)</span>
            </span>
            <span className='fs-4'>M</span>
          </div>
          {/* coffe start */}
          <ul className='my-2 w-100 list-unstyled gap-3 d-flex flex-column fs-5 sub-font'>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                Latte
              </div>
              <div className='w-100 text-end' >
                160
              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                americano
              </div>
              <div className='w-100 text-end' >
                140
              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                spanish latte
              </div>
              <div className='w-100 text-end' >
                170
              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                caramel latte
              </div>
              <div className='w-100 text-end' >
                190
              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                vanilla latte
              </div>
              <div className='w-100 text-end' >
                180
              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                white chocoate mocha
              </div>
              <div className='w-100 text-end' >
                190
              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                mocha
              </div>
              <div className='w-100 text-end' >
                190              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                einspanner
              </div>
              <div className='w-100 text-end' >
                200
              </div>
            </li>
          </ul>
          {/* coffee-end */}
          {/* matcha start */}
          <div className="d-flex w-100 justify-content-between main-font mt-5 "id='menu-matcha' >
            <span className='fs-4'>Matcha Classics</span>
            <span className='fs-4'>M</span>
          </div>
          {/* coffe start */}
          <ul className='my-2 w-100 list-unstyled gap-3 d-flex flex-column fs-5 sub-font'>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                matcha latte
              </div>
              <div className='w-100 text-end' >
                220
              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                iced matcha lemonade
              </div>
              <div className='w-100 text-end' >
                260
              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                matcha smoothie
              </div>
              <div className='w-100 text-end' >
                190
              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                matcha frappe
              </div>
              <div className='w-100 text-end' >
                200
              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                matcha americano
              </div>
              <div className='w-100 text-end' >
                195
              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                matcha coconut cooler
              </div>
              <div className='w-100 text-end' >
                250
              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                matcha chai latte
              </div>
              <div className='w-100 text-end' >
                245
              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                matcha bubble tea
              </div>
              <div className='w-100 text-end' >
                270
              </div>
            </li>
          </ul>
          {/* matcha end */}
          {/* snacks start */}
          <div className="coffee-logo-container content-center w-100 mt-5"  data-aos="fade-up" id='menu-snacks'>
            <img src={group} alt="coffee - logo" id='img-menu'/>
          </div>
          <section className="d-flex w-100 justify-content-between main-font" >
            <span className='fs-4'>SNACKS</span>
          </section>
          {/* coffe start */}
          <ul className='my-2 w-100 list-unstyled gap-3 d-flex flex-column fs-5 sub-font'>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                croissants
              </div>
              <div className='w-100 text-end' >
                120
              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                muffins
              </div>
              <div className='w-100 text-end' >
                80
              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                cookies
              </div>
              <div className='w-100 text-end' >
                95
              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                scones
              </div>
              <div className='w-100 text-end' >
                190
              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                banana bread
              </div>
              <div className='w-100 text-end' >
                120
              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                granola bars
              </div>
              <div className='w-100 text-end' >
                75
              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                quiche slices
              </div>
              <div className='w-100 text-end' >
                120
              </div>
            </li>
            <li className="d-flex w-100 justify-content-between">
              <div className='w-100 text-start'>
                sandwiches
              </div>
              <div className='w-100 text-end' >
                135
              </div>
            </li>
          </ul>
        </div>
      </div>
      <Footer></Footer>
    </>
  )
}

export default Menu