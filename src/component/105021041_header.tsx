import React from "react";
function Header(){
    return (
        <header>
        <a href="#home" className="main-header-logo">
          <img className="logo" src="./public/assets/img/logo.svg" alt="logo" />
        </a>
        <div className="aryaBtn-toggle-main mt-0">
          <ul className="side-menu-ul" id="menu-list-header">
            <li className="menu-btn active">
              <a href="#home">TRANG CHỦ</a>
            </li>
            <li className="menu-btn">
              <a href="#about">GIỚI THIỆU</a>
            </li>
            <li className="menu-btn">
              <a href="#services">DỊCH VỤ</a>
            </li>
            <li className="menu-btn">
              <a href="#portfolio">DỰ ÁN</a>
            </li>
            <li className="menu-btn">
              <a href="#testimonial">ĐÁNH GIÁ</a>
            </li>
            <li className="menu-btn">
              <a href="#resume">HỒ SƠ</a>
            </li>
            <li className="menu-btn">
              <a href="#pricingPlan">BẢNG GIÁ</a>
            </li>
            <li className="menu-btn">
              <a href="#blog">TIN TỨC</a>
            </li>
            <li className="menu-btn">
              <a href="#contact">LIÊN HỆ</a>
            </li>
          </ul>
          <button id="menu-toggle" className="menu-toggle-button">
            <span className="hamburger" id="hamburger-1">
              <span className="line" />
              <span className="line" />
              <span className="line" />
            </span>
          </button>
        </div>
      </header>
    )
}
export default Header;
