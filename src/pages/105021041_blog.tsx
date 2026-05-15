import React from "react";
function Blog(){
    return (
    <div>
<section className="section-eight active_menus" id="blog">
            <h3 className="creative brand fade_down">Tin tức <span>Mới nhất</span></h3>
            <h3 className="visionary fade_down">Cập nhật những thông tin, bài viết mới nhất về công nghệ, thiết kế web và những xu hướng đang thịnh hành.</h3>
            <div className="row blog-row">
              <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                <div className="blog-box" data-bs-toggle="modal" data-bs-target="#BlogModal">
                  <p className="date-blog">March 31, 2025</p>
                  <h3 className="blog-title">7 Ngôn Ngữ Phát Triển Web Tuyệt Vời Nên Học Trong Năm Nay</h3>
                  <p className="Integer-blog">Khám phá ngay những bí quyết và kiến thức hữu ích để cải thiện kỹ năng cũng như chất lượng dự án của bạn.</p>
                  <img className="blog-img" src="./public/assets/img/blog-img1.jpg" alt="blog-img1" />
                </div>
              </div>
              <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                <div className="blog-box" data-bs-toggle="modal" data-bs-target="#BlogModal">
                  <p className="date-blog">March 25, 2025</p>
                  <h3 className="blog-title">Cách Tối Ưu Hóa Trang Web Để Có Hiệu Suất Tốt Hơn</h3>
                  <p className="Integer-blog">Khám phá ngay những bí quyết và kiến thức hữu ích để cải thiện kỹ năng cũng như chất lượng dự án của bạn.</p>
                  <img className="blog-img" src="./public/assets/img/blog-img2.jpg" alt="blog-img2" />
                </div>
              </div>
              <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                <div className="blog-box" data-bs-toggle="modal" data-bs-target="#BlogModal">
                  <p className="date-blog">March 20, 2025</p>
                  <h3 className="blog-title">8 Mẹo Nâng Cao Kỹ Năng Phát Triển Web Của Bạn Trong Năm 2025</h3>
                  <p className="Integer-blog">Khám phá ngay những bí quyết và kiến thức hữu ích để cải thiện kỹ năng cũng như chất lượng dự án của bạn.</p>
                  <img className="blog-img" src="./public/assets/img/blog-img3.jpg" alt="blog-img3" />
                </div>
              </div>
              <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                <div className="blog-box" data-bs-toggle="modal" data-bs-target="#BlogModal">
                  <p className="date-blog">March 15, 2025</p>
                  <h3 className="blog-title">5 Framework Phát Triển Web Tuyệt Vời Nên Học Trong Năm 2025</h3>
                  <p className="Integer-blog">Khám phá ngay những bí quyết và kiến thức hữu ích để cải thiện kỹ năng cũng như chất lượng dự án của bạn.</p>
                  <img className="blog-img" src="./public/assets/img/blog-img4.jpg" alt="blog-img4" />
                </div>
              </div>
              <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                <div className="blog-box" data-bs-toggle="modal" data-bs-target="#BlogModal">
                  <p className="date-blog">March 10, 2025</p>
                  <h3 className="blog-title">Hướng Dẫn Để Trở Thành Lập Trình Viên Full-Stack</h3>
                  <p className="Integer-blog">Khám phá ngay những bí quyết và kiến thức hữu ích để cải thiện kỹ năng cũng như chất lượng dự án của bạn.</p>
                  <img className="blog-img" src="./public/assets/img/blog-img5.jpg" alt="blog-img5" />
                </div>
              </div>
              <div className="col-xxl-6 col-xl-6 col-lg-6 col-md-6">
                <div className="blog-box" data-bs-toggle="modal" data-bs-target="#BlogModal">
                  <p className="date-blog">March 01, 2025</p>
                  <h3 className="blog-title">Cách Xây Dựng Ứng Dụng Desktop Với HTML, CSS Và JavaScript</h3>
                  <p className="Integer-blog">Khám phá ngay những bí quyết và kiến thức hữu ích để cải thiện kỹ năng cũng như chất lượng dự án của bạn.</p>
                  <img className="blog-img" src="./public/assets/img/blog-img6.jpg" alt="blog-img6" />
                </div>
              </div>
            </div>
            <div className="load-more-btn">
              <a href="#blog" className="aryaBtn">
                Xem thêm <img src="./public/assets/img/load-more.svg" alt="load-more" />
              </a>
            </div>
          </section>
          {/* Blog Modal */}
          <div className="modal fade" id="BlogModal" tabIndex={-1} aria-hidden="true">
            <div className="modal-dialog modal-dialog-scrollable">
              <div className="modal-content">
                <div className="modal-header">
                  <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                </div>
                <div className="modal-body">
                  <div className="date-tag-eye-main">
                    <p className="date-blog">
                      <img src="./public/assets/img/calendar-clock.svg" alt="calendar-clock" /> March
                      01, 2025
                    </p>
                    <p className="date-blog"><img src="./public/assets/img/tag.svg" alt="tag" />SEO</p>
                    <p className="date-blog"><img src="./public/assets/img/eye.svg" alt="eye" />1.2k</p>
                  </div>
                  <h2 className="simple-steps">Cách Tối Ưu Hóa Trang Web Để Có Hiệu Suất Tốt Hơn</h2>
                  <img className="single-blog" src="./public/assets/img/single-blog.jpg" alt="single-blog" />
                  <p className="fusc mt-0">In pharetra lectus porttitor eros massa sit mattis quis.
                    Ultricies sed cras arcu integer nisi aliquam. Nibh consequat dignissim iaculis
                    auctor tortor aliquam. Condimentum orci consectetur risus vel vitae sit ipsum eu
                    amet. Elit risus scelerisque sit semper. Eu faucibus at diam pellentesque tortor
                    bibendum nec ullamcorper. Morbi sem quis porttitor suspendisse hendrerit quis
                    rhoncus porttitor in. Sed eros amet bibendum odio lacus eu. Elit volutpat vitae
                    massa id.
                  </p>
                  <div className="qoute-box">
                    <h2>Giữa những ồn ào của cuộc sống, hãy để kỹ năng của bạn tỏa sáng như ngọn lửa đam mê, tạo nên những giá trị bền vững và mang đầy tính nghệ thuật.</h2>
                    <p className="Michel">Michel Clarck</p>
                  </div>
                  <p className="fusc">Pretium orci quam volutpat tortor dignissim fames tellus. Pulvinar
                    pellentesque ut massa adipiscing neque risus tempor. Egestas molestie nibh amet
                    sodales aliquam. Feugiat at interdum nibh enim ornare. Accumsan sodales
                    adipiscing fringilla eget nulla. Eget nunc consequat non praesent pharetra nibh
                    arcu vulputate arcu. Auctor venenatis elementum sed tincidunt duis pretium
                    ultrices. Nibh pharetra ut sed ipsum.
                  </p>
                  <div className="plan-body">
                    <ul>
                      <li>In pharetra lectus porttitor eros massa sit mattis quis.</li>
                      <li>Ultricies sed cras arcu integer nisi aliquam.</li>
                      <li>Nibh consequat dignissim iaculis auctor tortor aliquam.</li>
                      <li>Condimentum orci consectetur risus vel vitae sit ipsum eu amet.</li>
                      <li>Eu faucibus at diam pellentesque tortor bibendum nec ullamcorper.</li>
                    </ul>
                  </div>
                  <div className="media-main single-blog-media">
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
              </div>
            </div>
          </div>
        </div>
    )
}
export default Blog;
