import React from "react";
function Contact(){
    return (
<section className="section-nine active_menus" id="contact">
            <h3 className="creative brand fade_down">Hãy Trò Chuyện <span> Cùng Chúng Tôi</span></h3>
            <h3 className="visionary fade_down">Chúng tôi là đối tác sáng tạo hàng đầu. Cung cấp đầy đủ các dịch vụ giúp cải thiện thứ hạng tìm kiếm và thúc đẩy lưu lượng truy cập vào trang web của bạn.</h3>
            <div className="contact-box-grid">
              <div className="contact-sec-box zoom_in">
                <p className="call-us-contact">
                  <img className="call-us-contact-img" src="/assets/img/call.svg" alt="call" /> Call
                  Gọi Chúng Tôi
                </p>
                <p className="day-time">Thứ Hai đến Thứ Sáu 8:30 - 17:00</p>
                <a href="tel:(+1)5623894336" className="call-num">
                  <p>(+1) 5623 894 336</p>
                </a>
              </div>
              <div className="contact-sec-box zoom_in">
                <p className="call-us-contact">
                  <img className="call-us-contact-img" src="/assets/img/email.svg" alt="call" /> Trò
                  Chuyện
                </p>
                <p className="day-time">Đội ngũ thân thiện luôn sẵn sàng hỗ trợ.</p>
                <a href="mailto:hello@aryaStone.com" className="call-num">
                  <p>hello@aryaStone.com</p>
                </a>
              </div>
              <div className="contact-sec-box zoom_in">
                <p className="call-us-contact">
                  <img className="call-us-contact-img" src="/assets/img/loaction.svg" alt="loaction" />Ghé Thăm
                </p>
                <p className="day-time">Hãy đến chào hỏi tại trụ sở văn phòng.</p>
                <p className="call-num">180 East 45th Street 17, New York, NY 10065</p>
              </div>
            </div>
            <iframe className="map-iframe" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11661.278162829134!2d-76.16113884753138!3d43.0557465765357!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89d9f3add89232d3%3A0x516c4febad79a023!2sNear%20Northeast%2C%20Syracuse%2C%20NY%2013203%2C%20USA!5e0!3m2!1sen!2sin!4v1704092010021!5m2!1sen!2sin" allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade">
            </iframe>
            <h3 className="creative brand got">Có Ý Tưởng? <span> Chúng tôi có kỹ năng</span></h3>
            <h3 className="visionary">Chúng tôi là đối tác sáng tạo hàng đầu. Cung cấp đầy đủ các dịch vụ giúp cải thiện thứ hạng tìm kiếm và thúc đẩy lưu lượng truy cập vào trang web của bạn.</h3>
            <form onSubmit={(e) => {
              e.preventDefault();
              alert("Cảm ơn bạn! Tin nhắn đã được gửi.");
            }}>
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
              <div className="input-main">
                <div className="labal-input">
                  <p className="labal">TIÊU ĐỀ*</p>
                  <input type="text" placeholder="Tiêu đề tin nhắn" name="subject" autoComplete="off" />
                </div>
              </div>
              <div className="input-main">
                <div className="labal-input">
                  <p className="labal">TIN NHẮN*</p>
                  <input type="text" placeholder="Viết tin nhắn của bạn..." name="message" autoComplete="off" />
                </div>
              </div>
              <div className="download-btn">
                <button type="submit" className="aryaBtn" style={{ background: 'transparent', cursor: 'pointer' }}>
                  Gửi Tin Nhắn <img src="/assets/img/right-arrow.svg" alt="right-arrow" />
                </button>
              </div>
            </form>
          </section>
    )
}
export default Contact;
