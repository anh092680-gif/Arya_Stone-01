import { useState } from 'react'
import './App.css'

// Import components
import Header from './component/105021041_header'
import Footer from './component/105021041_footer'

// Import pages
import Home from './pages/105021041_home'
import About from './pages/105021041_about'
import Services from './pages/105021041_services'
import Fortfolio from './pages/105021041_fortfolio'
import Testimonial from './pages/105021041_testimonial'
import Resume from './pages/105021041_resume'
import Picing from './pages/105021041_picing'
import Blog from './pages/105021041_blog'
import Contact from './pages/105021041_contact'
import useTemplateScripts from './pages/useTemplateScripts'

function App() {
  const [count, setCount] = useState(0)
  
  // Khởi chạy toàn bộ script JS của template ở đây
  useTemplateScripts();

  return (
    <>
      <div className="site-container">
        {/* ====================================== Header ===================================== */}
        <div className="container" id="mainHeader">
          <Header />
        </div>
        
        {/* ====================================== Side Menu / Home ===================================== */}
        <Home />
        
        {/* ====================================== Section-Two ===================================== */}
        <About />
        
        {/* ====================================== Section-Three ===================================== */}
        <Services />
        
        {/* ====================================== Section-Four ===================================== */}
        <Fortfolio />
        
        {/* ====================================== Section-Five ===================================== */}
        <Testimonial />
        
        {/* ====================================== Section-Six ===================================== */}
        <Resume />
        
        {/* ====================================== Section Seven ===================================== */}
        <Picing />
        
        {/* ====================================== Section Eight ===================================== */}
        <Blog />
        
        {/* ====================================== Section Nine ===================================== */}
        <Contact />
        
        {/* ====================================== Footer ===================================== */}
        <Footer />
      </div>

      {/* ====================================== Bottom To Top Button ===================================== */}
      <button className="bottom-top-button" style={{display: 'none'}}>
        <img src="./public/assets/img/arrow-up.svg" alt="arrow-up" />
      </button>
      {/* ====================================== Bottom To Top Button End ===================================== */}
    </>
  )
}

export default App