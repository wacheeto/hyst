import React from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import earth from '../assets/bg-assets/earth.png'
import map from '../assets/map.png'
import {Link} from 'react-router'
import { HashLink } from 'react-router-hash-link';
const Home = () => {
  return (
    <>
      <Navbar></Navbar>
      <div>
          <div className="container-fluid p-4 " id='hero' data-aos="fade">
            <div className="container max-container d-flex flex-column  h-100 " >
              <div className="w-100 justify-content-between align-items-center d-flex">
                <span className='info-text text-muted'>placétne tibi caffea?</span>
                <span className='info-text text-end text-italic fst-italic text-muted'>pocula infinita.
                <br /> fabulae infinitae.</span>
              </div>
              <div className="content-center w-100 h-100 flex-column ">
                <h1 className='large-text text-center main-font'>Your Coffee is Waiting</h1>
                <span className='text-muted sub-font'>and so are we.</span>
              </div>
            </div>
          </div>
          {/* about */}
          <div className="division"></div>
          <div className="container-fluid w-100 justify-content-center d-flex bg-dark my-5" >
            <div className="d-flex justify-content-around max-container w-100 sub-font" data-aos="fade-right" >
              {/* animation here */}
              <div className="info-containers gap-4 px-2">
                <i class="fa fa-solid fa-cubes-stacked"></i>
                <span>Sweetness</span>
              </div>
              <div className="info-containers gap-4 px-2">
                <i class="fa fa-solid fa-kitchen-set"></i>
                <span>Brewed</span>
              </div>
              <div className="info-containers gap-4 px-2">
                <i class="fa fa-solid fa-mug-hot"></i>
                <span>Hot</span>
              </div>
                <div className="info-containers gap-4 px-2">
                <i class="fa fa-solid fa-cubes"></i>
                <span>Iced</span>
              </div>
            </div>
          </div>
          <div className="division"/>
          <section className="container max-container content-center flex-column  py-2 p-2 text-center gap-4" id="about" data-aos="fade-up">
            <div className="py-5">
              <h1 className='main-font'>The table’s set, the chair’s warm</h1>
              <span className='sub-font'>Outside might be busy, cold, or loud — but in here, everything slows down. The steam curls gently from your cup, carrying that familiar, comforting aroma. There’s a seat that’s always yours, a mug that always feels right in your hands, and a coffee made just the way you love it. Settle in — Your Coffee is Waiting.</span>
            </div>
            {/* movment to pag kaya */}
          </section>
          <div className="container max-container content-center mt-5 py-2" >
            <div className="row w-100">
              <div className="col-12 col-md-6 col-test content-center" data-aos="fade-right">
                <img src={earth} alt="" className="w-100 h-100 img-fluid" id='earth-img' />
              </div>
              <div className="col-12 col-md-6 col-test content-center p-0 flex-column" data-aos="fade-left">
                <h3 className='fw-bold main-font'>Inside Our Cozy Corner</h3>
                <span className='py-4 text-center sub-font'>Step inside and take a glimpse into the heart of our space — where every corner is warm, welcoming, and brewed for comfort.</span>
                <div className="row w-100 h-100 sub-font">
                  <div className="col-12 col-md-6 d-flex flex-column p-0 m-0  ">
                    <div className='w-100 h-100 content-center gap-2'>
                      <i class="fa fa-solid fa-wind"></i>
                      <span>Air conditioned</span>
                    </div>
                    <div className='w-100 h-100 content-center gap-2'>
                      <i class="fa fa-solid fa-smile"></i>
                      <span>Friendly Staff</span>
                    </div>
                    <div className='w-100 h-100 content-center gap-2 '>
                      <i class="fa fa-solid fa-chair"></i>
                      <span>Comfy Seating</span>
                    </div>
                  </div>
                  <div className="col-12 col-md-6 d-flex flex-column p-0 m-0 ">
                    <div className='w-100 h-100 content-center gap-2'>
                      <i class="fa fa-solid fa-clover"></i>
                      <span>Eco-Friendly</span>
                    </div>
                    <div className='w-100 h-100 content-center gap-2'>
                      <i class="fa fa-solid fa-spa"></i>
                      <span>Aesthetic</span>
                    </div>
                    <div className='w-100 h-100 content-center gap-2'>
                      <i class="fa-solid fa-bolt-lightning"></i>
                      <span>Fast Service</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* menu */}
          <section className='container max-container content-center flex-column my-5 py-2 p-2 gap-2' id='menu' >
            <span className='fs-1 fw-bold main-font'>What we serve</span>
            <div className="row w-100 ">
              <div className="col-12 col-md-4 p-4">
                <div className="shake-container flex-column px-3" data-aos="fade-down-right">
                  <div className="icon-container">
                    <i className="fa-solid fa-mug-hot"></i>
                  </div>
                  <div className="info-text-container">
                    <span className="fw-bold mb-2 main-font">Coffee</span>
                    <span className='sub-font'>
                      From smooth and mellow to bold and adventurous, our coffee menu is crafted to suit every mood. Each cup begins with carefully selected beans, roasted to perfection, and brewed with love.
                    </span>
                  </div>
                  <HashLink smooth to="/menu/#menu-coffees" className='see-more sub-font'>
                    See more
                  </HashLink>
                </div>
              </div>
              <div className="col-12 col-md-4 p-4">
                <div className="shake-container flex-column px-3" data-aos="fade">
                  <div className="icon-container">
                    <i className="fa fa-solid fa-leaf"></i>
                  </div>
                  <div className="info-text-container">
                    <span className="fw-bold mb-2 main-font">Matcha</span>
                    <span className='sub-font'>
                      Earthy, vibrant, and calming — our matcha is made from finely ground premium green tea leaves, whisked to a smooth, frothy perfection. Naturally rich in antioxidants and gentle energy, it’s the perfect sip for a mindful moment.
                    </span>
                  </div>
                  <HashLink smooth to="/menu/#menu-coffees" className='see-more sub-font'>
                    See more
                  </HashLink>
                </div>
              </div>
              <div className="col-12 col-md-4 p-4" >
                <div className="shake-container flex-column px-3" data-aos="fade-down-left">
                  <div className="icon-container">
                    <i class="fa fa-solid fa-bowl-food"></i>
                  </div>
                  <div className="info-text-container">
                    <span className="fw-bold mb-2 main-font">Snacks</span>
                    <span className='sub-font'>
                      Perfect for pairing with your favorite brew, our snacks are made to satisfy — from flaky, buttery pastries to fresh, savory bites. Whether you’re in the mood for something sweet or something hearty.
                    </span>
                  </div>
                  <HashLink smooth to="/menu/#menu-snacks" className='see-more sub-font'>
                    See more
                  </HashLink>
                </div>
              </div>
            </div>
          </section>
          <section className='container content-center flex-column my-5 py-2' id='contact' data-aos="fade-up" style={{height:"100vh"}}>
            <div className="row w-100 max-container g-5 ">
              <div className="col-12 col-md-6 px-2 ">
                <span className='fw-bold fs-1 main-font'>Your Coffee Awaits Here</span>
                <p className='sub-font' style={{textAlign:"justify"}}>
                  We’re tucked away in a spot that feels like it’s been waiting just for you. Easy to find, hard to leave — our doors are open to anyone looking for a warm seat and a cup brewed with care. Follow the aroma, step inside, and let your next favorite coffee moment begin.
                </p>
                <ul className='list-unstyled sub-font'>
                  <li >
                    <i className="fa fa-solid fa-location-pin"></i>
                    <span className='ms-2'>123 Greenfield Avenue, Downtown Manila, Philippines</span>
                  </li>
                  <li>
                    <i className="fa fa-solid fa-phone"></i>
                    <span className='ms-2'>+63 123 5678 999</span>
                  </li>
                  <li>
                    <i className="fa fa-solid fa-envelope"></i>
                    <span className='ms-2'>yciw.coffee@gmail.com</span>
                  </li>
                  <li>
                    <i className="fa fa-solid fa-envelope"></i>
                    <span className='ms-2'>yciw.support@gmail.com</span>
                  </li>
                </ul>
              </div>
              <div className="col-12 col-md-6 px-2">
                <img src={map} alt="location-image" className='w-100 h-100 img-fluid rounded'id='location-img' />
              </div>
            </div>
          </section>
          <div className="container-fluid content-center" id="last">
            <div className='container max-container flex-column p-0 content-center ' data-aos="fade">
              <span className='w-100 d-flex justify-content-center py-5 fw-bold fs-1 main-font'>What you said</span>
              <div className="row w-100 g-2">
                <div className="col-12 col-md-4 content-center">
                  <div className="reviews-container d-flex flex-column p-4 bg-dark sub-font">
                    <div className="review-container">
                      <span>John Doe</span>
                      <div className="star-container">
                        <i class="fa fa-solid fa-star"></i>
                        <i class="fa fa-solid fa-star"></i>
                        <i class="fa fa-solid fa-star"></i>
                        <i class="fa fa-solid fa-star"></i>
                        <i class="fa fa-solid fa-star"></i>
                      </div>
                      <span>
                        Every bite brought a little moment of happiness to my day. The flavor was so comforting, yet exciting enough to keep me wanting more. I could taste the freshness in every layer, and the texture was spot-on—soft, rich, and satisfying. It’s the kind of snack that makes you pause and just enjoy the moment.
                      </span>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-4 content-center">
                  <div className="reviews-container p-4 bg-dark  ">
                    <div className="review-container">
                      <span>John Doe</span>
                      <div className="star-container">
                        <i class="fa fa-solid fa-star"></i>
                        <i class="fa fa-solid fa-star"></i>
                        <i class="fa fa-solid fa-star"></i>
                        <i class="fa fa-solid fa-star"></i>
                        <i class="fa fa-solid fa-star"></i>
                      </div>
                      <span className='text-wrap' style={{width:"100%"}}>
                        I loved how perfectly balanced the flavors were—comfort in every bite. There was a harmony between sweetness and richness that never felt overpowering. Each mouthful had a sense of care and intention behind it, like it was made for someone to truly enjoy, not just eat.
                      </span>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-md-4 content-center">
                  <div className="reviews-container p-4 bg-dark ">
                    <div className="review-container">
                      <span>John Doe</span>
                      <div className="star-container">
                        <i class="fa fa-solid fa-star"></i>
                        <i class="fa fa-solid fa-star"></i>
                        <i class="fa fa-solid fa-star"></i>
                        <i class="fa fa-solid fa-star"></i>
                        <i class="fa fa-solid fa-star"></i>
                      </div>
                      <span>
                        This delicious treat always hits the spot whenever I need a pick-me-up. It’s light enough not to feel heavy, but still indulgent enough to feel like a treat. The flavor lingers just long enough to keep you thinking about it afterward.
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="division"/>
      </div>
      <Footer></Footer>
    </>
  )
}

export default Home