import React from "react";
function About(){
    return (
<section className="section-two overflow-hidden active_menus" id="about">
            <div className="row">
              <div className="col-xxl-5 col-xl-5 col-lg-5 about-col">
                <h2 className="arya-stack-about fade_down show"><span>Tôi là</span> PHẠM MINH ANH</h2>
                <p className="WebExperts fade_down show">Chuyên gia Web của bạn</p>
                <div className="yer-exp-box-main">
                  <div className="yer-exp-box counter fade_down">
                    <p className="degit count" data-count={7}>1</p>
                    <div>
                      <p>+</p>
                      <p>Năm kinh nghiệm</p>
                    </div>
                  </div>
                  <div className="yer-exp-box counter fade_down">
                    <p className="degit count" data-count={26}>26</p>
                    <div>
                      <p>k+</p>
                      <p>Giờ làm việc</p>
                    </div>
                  </div>
                  <div className="yer-exp-box counter fade_down">
                    <p className="degit count" data-count={148}>148</p>
                    <div>
                      <p>+</p>
                      <p>Dự án hoàn thành</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="col-xxl-7 col-xl-7 col-lg-7 self-taught-col">
                <h2 className="self-taught">Xin chào! <span>Tôi là MINH ANH</span> sinh viên IT &amp;
                  đạt nhiều giải thưởng <span>Thiết kế Web &amp; UI</span> với gần <span>1 năm
                    kinh nghiệm làm việc.</span> Bắt đầu đam mê từ căn phòng thuở bé và trở nên chuyên nghiệp tại các
                  công ty <span>Ren Tech</span> nổi tiếng.
                </h2>
                <h2 className="visionary">Tôi chuyển đổi các ý tưởng thành những trải nghiệm kỹ thuật số mang lại tác động lớn, cung cấp các giải pháp đổi mới giúp nâng tầm thương hiệu và thu hút người dùng trên toàn thế giới.
                </h2>
                <div className="about-deatils-head fade_down">
                  <div className="about-detail-main">
                    <p className="about-detail">Họ tên</p>
                    <p className="about-detail-info">Phạm Minh Anh</p>
                  </div>
                  <div className="about-detail-main">
                    <p className="about-detail">Quốc tịch</p>
                    <p className="about-detail-info">Việt Nam</p>
                  </div>
                  <div className="about-detail-main">
                    <p className="about-detail">Điện thoại</p>
                    <p className="about-detail-info">+(01) 5623 894 336</p>
                  </div>
                  <div className="about-detail-main">
                    <p className="about-detail">Email</p>
                    <p className="about-detail-info">hello@biogi.com</p>
                  </div>
                  <div className="about-detail-main">
                    <p className="about-detail">Kinh nghiệm</p>
                    <p className="about-detail-info">Gần 1 năm</p>
                  </div>
                  <div className="about-detail-main">
                    <p className="about-detail">Làm tự do</p>
                    <p className="about-detail-info">Sẵn sàng</p>
                  </div>
                  <div className="about-detail-main">
                    <p className="about-detail">Skype</p>
                    <p className="about-detail-info">hello.Minh Anh</p>
                  </div>
                  <div className="about-detail-main">
                    <p className="about-detail">Ngôn ngữ</p>
                    <p className="about-detail-info">Tiếng Anh, Tiếng Pháp</p>
                  </div>
                </div>
              </div>
            </div>
          </section>       
    )
}
export default About;
