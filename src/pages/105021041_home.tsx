import React from "react";
function Home(){
    return (
        <div className="container">
      <div className="row main-row">
        <div className="col-xxl-3 col-xl-3 col-lg-4">
          <div className="side-menu-main">
            <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html" className="side-menu-two-logo">
              <img className="logo" src="./public/assets/img/logo.svg" alt="logo" />
            </a>
            <div className="portfolio-girl-menu-main">
              <img src="./public/assets/img/portfolio-girl-menu.jpg" alt="portfolio-girl-menu" />
            </div>
            <div className="list-menu">
              <p className="side-menu-arya">PHẠM MINH ANH</p>
              <p className="web-arya">THIẾT KẾ WEB &amp; UI</p>
              <div className="media-main">
                <a href="https://www.facebook.com/" className="media-icons">
                  <img src="./public/assets/img/facebook.svg" alt="facebook" />
                </a>
                <a href="https://www.instagram.com/" className="media-icons">
                  <img src="./public/assets/img/insta.svg" alt="insta" />
                </a>
                <a href="https://x.com/" className="media-icons">
                  <img src="./public/assets/img/twitter.svg" alt="twitter" />
                </a>
                <a href="https://www.behance.net/" className="media-icons">
                  <img src="./public/assets/img/behance.svg" alt="behance" />
                </a>
                <a href="https://dribbble.com/" className="media-icons">
                  <img src="./public/assets/img/dribbale.svg" alt="dribbale" />
                </a>
                <a href="https://www.linkedin.com/" className="media-icons">
                  <img src="./public/assets/img/linkdin.svg" alt="linkdin" />
                </a>
              </div>
            </div>
            <div className="list-menu menu-list-main d-xl-none">
              <ul className="side-menu-ul">
                <li>
                  <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#home" className="active">TRANG CHỦ<img src="./public/assets/img/home.svg" alt="home" /></a>
                </li>
                <li>
                  <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#about">GIỚI THIỆU<img src="./public/assets/img/about.svg" alt="about" /></a>
                </li>
                <li>
                  <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#services">DỊCH VỤ<img src="./public/assets/img/services.svg" alt="services" /></a>
                </li>
                <li>
                  <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#portfolio">DỰ ÁN<img src="./public/assets/img/portfolio.svg" alt="portfolio" /></a>
                </li>
                <li>
                  <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#testimonial">ĐÁNH GIÁ<img src="./public/assets/img/testimonial.svg" alt="testimonial" />
                  </a>
                </li>
                <li>
                  <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#resume">HỒ SƠ<img src="./public/assets/img/resume.svg" alt="resume" /></a>
                </li>
                <li>
                  <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#pricingPlan">BẢNG GIÁ<img src="./public/assets/img/pricingPlan.svg" alt="pricingPlan" />
                  </a>
                </li>
                <li>
                  <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#blog">TIN TỨC<img src="./public/assets/img/blog.svg" alt="blog" /></a>
                </li>
                <li>
                  <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#contact">LIÊN HỆ<img src="./public/assets/img/contact.svg" alt="contact" /></a>
                </li>
              </ul>
            </div>
            <div className="list-menu">
              <p className="phone-text">ĐIỆN THOẠI:</p>
              <a href="tel:+(01)5623894336" className="phone-num">
                <p>+(01) 5623 894 336</p>
              </a>
              <p className="phone-text">EMAIL:</p>
              <a href="mailto:hello@aryaStone.com" className="phone-num">
                <p>hello@aryaStone.com</p>
              </a>
              <p className="phone-text">ĐỊA CHỈ:</p>
              <p className="phone-num">New York, Mỹ</p>
              <div className="Hire-Me-side-menu">
                <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/assets/pdf/olivia_resume.pdf" className="aryaBtn">
                  Thuê Tôi! <img className="hireMe-svg-side" src="./public/assets/img/hireMe-svg.svg" alt="download-svg" />
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="col-xxl-9 col-xl-9 col-lg-12" data-bs-spy="scroll">
          {/* ====================================== Section-One ===================================== */}
          <section className="section-one active_menus" id="home">
            <div className="row section-one-row">
              <div className="col-xxl-6 col-xl-6 col-lg-6">
                <p className="hi-there fade_down show">Chào bạn! <span>👋</span></p>
                <h1 className="creative fade_down show">Nhà thiết kế sáng tạo Web &amp; UI.</h1>
                <h2 className="visionary fade_down show">Tôi là một nhà thiết kế sáng tạo đầy tầm nhìn, được biết đến với khả năng 
                  biến các ý tưởng thành những câu chuyện hình ảnh cuốn hút. Niềm đam mê sâu sắc với thế giới thiết kế cho phép tôi tạo ra những trải nghiệm độc đáo qua sự khéo léo nghệ thuật của mình.</h2>
                <div className="download-btn">
                  <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/assets/pdf/olivia_resume.pdf" className="aryaBtn">
                    Tải CV <img src="./public/assets/img/download-svg.svg" alt="download-svg" />
                  </a>
                </div>
              </div>
              <div className="col-xxl-6 col-xl-6 col-lg-6 portfolio-girl-img-col">
                <div className="position-relative zoom_in show">
                  <img className="portfolio-girl-img" src="./public/assets/img/portfolio-girl.jpg" alt="portfolio-girl" />
                  <div className="girl-name">
                    <p className="ityped">TÔI LÀ ARYA St</p><span className="ityped-cursor">|</span>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
    )
}
export default Home;
