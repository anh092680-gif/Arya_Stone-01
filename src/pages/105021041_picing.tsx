import React from "react";
function Picing(){
    return (
<section className="section-Seven active_menus" id="pricingPlan">
            <h2 className="creative brand pb-0 fade_down">Bảng <span>Giá</span></h2>
            <div className="pricing-section-main zoom_in">
              <div className="basic-plain-box-main">
                <div className="basic-plain-box">
                  <img src="./public/assets/img/basic-plain.svg" alt="basic-plain" />
                  <p className="basic-plain-text">Gói Cơ Bản</p>
                </div>
                <div className="basic-plain-box-sub">
                  <p className="mon">25<sup>$</sup><span>/tháng</span></p>
                </div>
              </div>
              <div className="development-box">
                <div>
                  <h3 className="pricing-plaines-name">Phát triển Web</h3>
                  <h3 className="pricing-plaines-name">Phát triển Ứng dụng Di động</h3>
                  <h3 className="pricing-plaines-name">Quảng cáo</h3>
                  <h3 className="pricing-plaines-name">Thiết kế Đồ họa</h3>
                  <h3 className="pricing-plaines-name mb-0">Quản lý Dự án</h3>
                </div>
                <div className="choose-plain-btn-main">
                  <div className="aryaBtn-toggle-main">
                    <a href="#PricingModal" className="aryaBtn choose-plan" data-bs-toggle="modal" data-bs-target="#PricingModal">
                      Chọn Gói Này <img src="./public/assets/img/right-arrow.svg" alt="right-arrow" />
                    </a>
                  </div>
                  <p className="taxes">Thuế 10% sẽ được tính thêm khi thanh toán</p>
                </div>
              </div>
            </div>
            <div className="pricing-section-main zoom_in">
              <div className="basic-plain-box-main">
                <div className="basic-plain-box basic-plain-box2">
                  <img src="./public/assets/img/strandard-plan.svg" alt="strandard-plan" />
                  <p className="basic-plain-text">Gói Tiêu Chuẩn</p>
                </div>
                <div className="basic-plain-box-sub">
                  <p className="mon">75<sup>$</sup><span>/tháng</span></p>
                </div>
              </div>
              <div className="development-box">
                <div>
                  <h3 className="pricing-plaines-name">Phát triển Web</h3>
                  <h3 className="pricing-plaines-name">Phát triển Ứng dụng Di động</h3>
                  <h3 className="pricing-plaines-name">Quảng cáo</h3>
                  <h3 className="pricing-plaines-name">Thiết kế Đồ họa</h3>
                  <h3 className="pricing-plaines-name mb-0">Quản lý Dự án</h3>
                </div>
                <div className="choose-plain-btn-main">
                  <div className="aryaBtn-toggle-main">
                    <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#" className="aryaBtn choose-plan" data-bs-toggle="modal" data-bs-target="#PricingModal">
                      Chọn Gói Này <img src="./public/assets/img/right-arrow.svg" alt="right-arrow" />
                    </a>
                  </div>
                  <p className="taxes">Thuế 10% sẽ được tính thêm khi thanh toán</p>
                </div>
              </div>
            </div>
            <div className="pricing-section-main mb-0 zoom_in">
              <div className="basic-plain-box-main">
                <div className="basic-plain-box basic-plain-box3">
                  <img src="./public/assets/img/gold-plan.svg" alt="gold-plan" />
                  <p className="basic-plain-text">Gói Cao Cấp</p>
                </div>
                <div className="basic-plain-box-sub">
                  <p className="mon">125<sup>$</sup><span>/tháng</span></p>
                </div>
              </div>
              <div className="development-box">
                <div>
                  <h3 className="pricing-plaines-name">Phát triển Web</h3>
                  <h3 className="pricing-plaines-name">Phát triển Ứng dụng Di động</h3>
                  <h3 className="pricing-plaines-name">Quảng cáo</h3>
                  <h3 className="pricing-plaines-name">Thiết kế Đồ họa</h3>
                  <h3 className="pricing-plaines-name mb-0">Quản lý Dự án</h3>
                </div>
                <div className="choose-plain-btn-main">
                  <div className="aryaBtn-toggle-main">
                    <a href="https://html-demo-orcin.vercel.app/portfolio/arya-stone/index.html#" className="aryaBtn choose-plan" data-bs-toggle="modal" data-bs-target="#PricingModal">
                      Chọn Gói Này <img src="./public/assets/img/right-arrow.svg" alt="right-arrow" />
                    </a>
                  </div>
                  <p className="taxes">Thuế 10% sẽ được tính thêm khi thanh toán</p>
                </div>
              </div>
            </div>
            {/* Blog Modal */}
            <div className="modal fade" id="PricingModal" tabIndex={-1} aria-hidden="true">
              <div className="modal-dialog modal-dialog-centered modal-dialog-scrollable">
                <div className="modal-content">
                  <div className="modal-header">
                    <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                  </div>
                  <div className="modal-body">
                    <p className="spce-in-text text-gallery">Chọn Gói Cước</p>
                    <form id="select-plan">
                      <div className="input-main">
                        <div className="labal-input">
                          <p className="labal">HỌ TÊN*</p>
                          <input type="text" placeholder="Họ và tên của bạn" name="YourName" autoComplete="off" />
                        </div>
                        <div className="labal-input">
                          <p className="labal">EMAIL*</p>
                          <input type="text" placeholder="Địa chỉ email của bạn" name="EmailID" autoComplete="off" />
                        </div>
                      </div>
                      <div className="input-main m-0">
                        <div className="input-main mt-0 mb-0">
                          <div className="labal-input">
                            <p className="labal">Điện thoại*</p>
                            <input type="text" placeholder="Số điện thoại" name="subject" autoComplete="off" />
                          </div>
                        </div>
                        <div className="input-main mt-0 mb-0">
                          <div className="labal-input">
                            <p className="labal">Chọn Gói*</p>
                            <div className="wrapper">
                              <div className="formDropDown">Chọn Gói Cước
                                <img className="arrow-icon-form" src="./public/assets/img/down-arrow.svg" alt="arrow-icon-form" />
                              </div>
                              <div className="position-relative">
                                <ul className="formDropDown-ul-list">
                                  <li>
                                    <a href="#!">Gói Cơ Bản -
                                      $25/tháng</a>
                                  </li>
                                  <li>
                                    <a href="#!">Gói Tiêu Chuẩn -
                                      $75/tháng
                                    </a>
                                  </li>
                                  <li><a href="#!">Gói Cao Cấp -
                                      $125/tháng</a></li>
                                </ul>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="submit-btn-main">
                        <a href="#submit" className="aryaBtn">Gửi thông tin
                          <img src="./public/assets/img/right-arrow.svg" alt="right-arrow" />
                        </a>
                      </div>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </section>
    )
}
export default Picing;
