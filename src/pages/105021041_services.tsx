import React from "react";
function Services(){
    return (
<section className="section-three active_menus" id="services">
            <h3 className="creative brand fade_down">Giúp các Thương hiệu <span>đạt được sự thành thạo kỹ thuật số qua</span>
              Đổi mới Sáng tạo <span>và</span> Hoạch định Chiến lược.
            </h3>
            <h3 className="visionary fade_down">Chuyển đổi ý tưởng thành hiện thực kỹ thuật số bằng cách kết hợp sự thấu hiểu chiến lược với thiết kế sáng tạo, giúp các thương hiệu phát triển mạnh mẽ trong bối cảnh kỹ thuật số biến đổi không ngừng.</h3>
            <div className="services-box fade_down" id="services-box">
              <div>
                <img className="services-icon" src="./public/assets/img/web.svg" alt="web" />
                <p className="web-dev-text">Thiết kế &amp; Phát triển Web</p>
              </div>
              <p className="visionary">Chúng tôi tạo ra các trang web với thiết kế hiện đại, tốc độ tải trang nhanh và tối ưu hóa SEO để mang lại trải nghiệm tốt nhất.</p>
            </div>
            <div className="services-box fade_down">
              <div>
                <img className="services-icon" src="./public/assets/img/UI-design.svg" alt="UI-design" />
                <p className="web-dev-text">Thiết kế UI &amp; Trải nghiệm</p>
              </div>
              <p className="visionary">Thiết kế giao diện người dùng thân thiện, trực quan và tối ưu hóa trải nghiệm tương tác của người dùng trên mọi thiết bị.</p>
            </div>
            <div className="services-box fade_down">
              <div>
                <img className="services-icon" src="./public/assets/img/digital.svg" alt="web" />
                <p className="web-dev-text">Giải pháp Kỹ thuật số Web &amp; MXH</p>
              </div>
              <p className="visionary">Cung cấp các giải pháp kỹ thuật số toàn diện trên nền tảng web và mạng xã hội giúp bạn tiếp cận và gắn kết với khách hàng mục tiêu.</p>
            </div>
            <div className="services-box fade_down">
              <div>
                <img className="services-icon" src="./public/assets/img/branding.svg" alt="branding" />
                <p className="web-dev-text">Thương hiệu &amp; Chiến lược</p>
              </div>
              <p className="visionary">Xây dựng bản sắc thương hiệu độc đáo và chiến lược dài hạn giúp doanh nghiệp của bạn nổi bật và dẫn đầu trong thị trường.</p>
            </div>
            <div className="services-box mb-0 fade_down">
              <div>
                <img className="services-icon" src="./public/assets/img/video.svg" alt="video" />
                <p className="web-dev-text">Video &amp; Nhiếp ảnh</p>
              </div>
              <p className="visionary">Sản xuất video và hình ảnh chất lượng cao, truyền tải thông điệp thương hiệu một cách sinh động và chuyên nghiệp nhất.</p>
            </div>
          </section>
    )
}
export default Services;
