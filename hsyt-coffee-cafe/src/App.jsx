import React, { useEffect } from 'react'
import {Routes,Route} from 'react-router';
import Home from './screens/Home';
import './css/navbar.css'
import './css/home.css'
import './css/footer.css'
import './css/fonts.css'
import './css/menu.css'
import AOS from "aos";
import "aos/dist/aos.css";
import Menu from './screens/Menu';

const App = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      once: false,   
      offset:120,
      disable:'mobile'
    });
  }, []);
  return (
    <div>
      <Routes>
        <Route element={<Home/>} path='/'/>
        <Route element={<Menu/>} path='/menu'/>
      </Routes>
    </div>
  )
}

export default App