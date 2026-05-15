import React from "react";
function Fortfolio(){
    return (
<section className="section-four active_menus" id="portfolio">
            <h2 className="creative fade_down">Dự án Nổi bật</h2>
            <h2 className="visionary fade_down">Quy trình làm việc từng bước của tôi đảm bảo một hành trình dự án suôn sẻ, từ lúc tư vấn ban đầu cho đến khi bàn giao cuối cùng. Tôi chăm chút mọi chi tiết, giúp bạn có thể tập trung vào những việc bạn làm tốt nhất.</h2>
            <div className="tab-btn-main fade_down">
              <a href="#one" data-tab="one" className="aryaBtn tab-btn tab-active">Tất cả</a>
              <a href="#two" data-tab="two" className="aryaBtn tab-btn">Nội dung</a>
              <a href="#three" data-tab="three" className="aryaBtn tab-btn">Thư viện Ảnh</a>
              <a href="#four" data-tab="four" className="aryaBtn tab-btn">Video YT</a>
              <a href="#five" data-tab="five" className="aryaBtn tab-btn">Video Vimeo</a>
              <div className="clear" />
            </div>
            <div className="tabContainer">
              <div id="one" className="Tabcondent tab-active">
                <div className="gallery">
                  <div className="gallery-item">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#exampleModal">
                      <img src="./public/assets/img/project-img1.jpg" alt="project-img1" />
                      <div className="overlay">
                        <img src="./public/assets/img/content-svg.svg" alt="content-svg" className="vimeo-icon" />
                        <p className="overlay-text">Space In Lost - Jupiter J2</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Space In Lost - Jupiter J2</h3>
                      <p>Nội dung</p>
                    </div>
                  </div>
                  <div className="gallery-item">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#galleryModal">
                      <img src="./public/assets/img/project-img2.jpg" alt="project-img2.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/img/gallery-svg.svg" alt="gallery-svg" className="vimeo-icon" />
                        <p className="overlay-text">Astronaut Catch Earth</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Astronaut Catch Earth</h3>
                      <p>Thư viện Ảnh</p>
                    </div>
                  </div>
                  <div className="gallery-item gallery-item3">
                    <div className="gallery-item-sub youtube">
                      <img src="./public/assets/img/project-img3.jpg" alt="project-img3.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/img/youtube-svg.svg" alt="youtube-svg" className="vimeo-icon" />
                        <p className="overlay-text">Connect With Future Place</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Connect With Future Place</h3>
                      <p>Video YT</p>
                    </div>
                  </div>
                  <div className="gallery-item">
                    <div className="gallery-item-sub vimeo">
                      <img src="./public/assets/img/project-img4.jpg" alt="project-img4.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/img/vimeo-svg.svg" alt="vimeo-svg" className="vimeo-icon" />
                        <p className="overlay-text">Mind Process Chips</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Mind Process Chips</h3>
                      <p>Video Vimeo</p>
                    </div>
                  </div>
                  <div className="gallery-item">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#exampleModal">
                      <img src="./public/assets/img/project-img5.jpg" alt="project-img5.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/img/content-svg.svg" alt="content-svg" className="vimeo-icon" />
                        <p className="overlay-text">Mind Process Chips</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Pyramids With Illusion</h3>
                      <p>Nội dung</p>
                    </div>
                  </div>
                  <div className="gallery-item">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#galleryModal">
                      <img src="./public/assets/img/project-img6.jpg" alt="project-img6.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/img/gallery-svg.svg" alt="gallery-svg" className="vimeo-icon" />
                        <p className="overlay-text">Mind Process Chips</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Space Shuttle Launch</h3>
                      <p>Thư viện Ảnh</p>
                    </div>
                  </div>
                  <div className="gallery-item gallery-item3 mb-0">
                    <div className="gallery-item-sub youtube">
                      <img src="./public/assets/img/project-img7.jpg" alt="project-img7.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/img/youtube-svg.svg" alt="youtube-svg" className="vimeo-icon" />
                        <p className="overlay-text">Mind Process Chips</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Explore Human Minds</h3>
                      <p>Video YT</p>
                    </div>
                  </div>
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub vimeo">
                      <img src="./public/assets/img/project-img8.jpg" alt="project-img8.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/img/vimeo-svg.svg" alt="vimeo-svg" className="vimeo-icon" />
                        <p className="overlay-text">Mind Process Chips</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Dubai 3D Amazing View</h3>
                      <p>Video Vimeo</p>
                    </div>
                  </div>
                </div>
              </div>
              <div id="two" className="Tabcondent">
                <div className="gallery flex-nowrap">
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#exampleModal">
                      <img src="./public/assets/img/project-img1.jpg" alt="project-img1" />
                      <div className="overlay">
                        <img src="./public/assets/img/content-svg.svg" alt="content-svg" className="vimeo-icon" />
                        <p className="overlay-text">Space In Lost - Jupiter J2</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Space In Lost - Jupiter J2</h3>
                      <p>Nội dung</p>
                    </div>
                  </div>
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#exampleModal">
                      <img src="./public/assets/img/project-img5.jpg" alt="project-img5.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/img/content-svg.svg" alt="content-svg" className="vimeo-icon" />
                        <p className="overlay-text">Mind Process Chips</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Pyramids With Illusion</h3>
                      <p>Nội dung</p>
                    </div>
                  </div>
                </div>
              </div>
              <div id="three" className="Tabcondent">
                <div className="gallery flex-nowrap">
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#galleryModal">
                      <img src="./public/assets/img/project-img2.jpg" alt="project-img2.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/img/gallery-svg.svg" alt="gallery-svg" className="vimeo-icon" />
                        <p className="overlay-text">Astronaut Catch Earth</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Astronaut Catch Earth</h3>
                      <p>Thư viện Ảnh</p>
                    </div>
                  </div>
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub" data-bs-toggle="modal" data-bs-target="#galleryModal">
                      <img src="./public/assets/img/project-img6.jpg" alt="project-img6.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/img/gallery-svg.svg" alt="gallery-svg" className="vimeo-icon" />
                        <p className="overlay-text">Mind Process Chips</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Space Shuttle Launch</h3>
                      <p>Thư viện Ảnh</p>
                    </div>
                  </div>
                </div>
              </div>
              <div id="four" className="Tabcondent">
                <div className="gallery flex-nowrap">
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub youtube">
                      <img src="./public/assets/img/project-img3.jpg" alt="project-img3.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/img/youtube-svg.svg" alt="youtube-svg" className="vimeo-icon" />
                        <p className="overlay-text">Connect With Future Place</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Connect With Future Place</h3>
                      <p>Video YT</p>
                    </div>
                  </div>
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub youtube">
                      <img src="./public/assets/img/project-img7.jpg" alt="project-img7.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/img/youtube-svg.svg" alt="youtube-svg" className="vimeo-icon" />
                        <p className="overlay-text">Mind Process Chips</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Explore Human Minds</h3>
                      <p>Video YT</p>
                    </div>
                  </div>
                </div>
              </div>
              <div id="five" className="Tabcondent">
                <div className="gallery flex-nowrap">
                  <div className="gallery-item">
                    <div className="gallery-item-sub vimeo mb-0">
                      <img src="./public/assets/img/project-img4.jpg" alt="project-img4.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/img/vimeo-svg.svg" alt="vimeo-svg" className="vimeo-icon" />
                        <p className="overlay-text">Mind Process Chips</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Mind Process Chips</h3>
                      <p>Video Vimeo</p>
                    </div>
                  </div>
                  <div className="gallery-item mb-0">
                    <div className="gallery-item-sub vimeo">
                      <img src="./public/assets/img/project-img8.jpg" alt="project-img8.jpg" />
                      <div className="overlay">
                        <img src="./public/assets/img/vimeo-svg.svg" alt="vimeo-svg" className="vimeo-icon" />
                        <p className="overlay-text">Mind Process Chips</p>
                      </div>
                    </div>
                    <div className="gallery-info">
                      <h3>Dubai 3D Amazing View</h3>
                      <p>Video Vimeo</p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Content Modal */}
              <div className="modal fade" id="exampleModal" tabIndex={-1} aria-hidden="true">
                <div className="modal-dialog modal-dialog-scrollable">
                  <div className="modal-content">
                    <div className="modal-header">
                      <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                    </div>
                    <div className="modal-body">
                      <img className="content-img" src="./public/assets/img/content-img.jpg" alt="content-img" />
                      <p className="spce-in-text">Space In Lost - Jupiter J2</p>
                      <p className="spce-in-Content">Nội dung</p>
                      <div className="corporate_main">
                        <div className="cuberto_main">
                          <p className="created_by">Tạo bởi :</p>
                          <p className="cuberto">Cuberto</p>
                        </div>
                        <div className="cuberto_main">
                          <p className="created_by">Ngày :</p>
                          <p className="cuberto">20/12/2024</p>
                        </div>
                        <div className="cuberto_main">
                          <p className="created_by">Khách hàng :</p>
                          <p className="cuberto">Rayan Patrick</p>
                        </div>
                        <div className="cuberto_main">
                          <p className="created_by">Danh mục :</p>
                          <p className="cuberto">Nội dung</p>
                        </div>
                      </div>
                      <p className="ipsum mb-2">Lorem ipsum dolor, sit amet consectetur
                        adipisicing elit. Fuga consequatur delectus porro sapiente
                        molestias, magni quasi sed, enim corporis omnis doloremque
                        soluta inventore dolorum conseqr quo obcaecati rerum sit non.
                        Lorem ipsum dolor, sit amet consectetur adipisicing elit. Fuga
                        consequatur delectus porro sapiente molestias, magni quasi sed,
                        enim corporis omnis doloremque soluta inventore dolorum
                        consequuntur quo obcaecati rerum sit non.
                      </p>
                      <p className="ipsum">Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit. Fuga consequatur delectus porro sapiente molestias, magni
                        quasi sed, enim corporis omnis doloremque soluta inventore
                        dolorum consetur quo obcaecati rerum sit non.
                      </p>
                      <div className="plumbing-grid">
                        <img src="./public/assets/img/project-img1.jpg" alt="single-blog-img3" />
                        <img src="./public/assets/img/project-img4.jpg" alt="single-blog-img4" />
                      </div>
                      <p className="ipsum">Lorem ipsum dolor, sit amet consectetur adipisicing
                        elit. Fuga consequatur delectus porro sapiente molestias, magni
                        quasi sed, enim corporis omnis doloremque soluta inventore
                        dolorum consetur quo obcaecati rerum sit non.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              {/* Gallery Modal */}
              <div className="modal fade" id="galleryModal" tabIndex={-1} aria-hidden="true">
                <div className="modal-dialog modal-dialog-scrollable">
                  <div className="modal-content">
                    <div className="modal-header">
                      <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close" />
                    </div>
                    <div className="modal-body">
                      <p className="spce-in-text text-gallery">Thư viện Ảnh</p>
                      <div className="gallery-main-card">
                        <a href="./public/assets/img/gallery-img1.jpg" data-fancybox="gallery" data-caption="Caption Images 1">
                          <img src="./public/assets/img/gallery-img1.jpg" alt="gallery-img1" />
                        </a>
                        <a href="./public/assets/img/gallery-img2.jpg" data-fancybox="gallery" data-caption="Caption Images 2">
                          <img src="./public/assets/img/gallery-img2.jpg" alt="gallery-img2" />
                        </a>
                        <a href="./public/assets/img/gallery-img3.jpg" data-fancybox="gallery" data-caption="Caption Images 3">
                          <img src="./public/assets/img/gallery-img3.jpg" alt="gallery-img3" />
                        </a>
                        <a href="./public/assets/img/gallery-img4.jpg" data-fancybox="gallery" data-caption="Caption Images 4">
                          <img src="./public/assets/img/gallery-img4.jpg" alt="gallery-img4" />
                        </a>
                        <a href="./public/assets/img/gallery-img5.jpg" data-fancybox="gallery" data-caption="Caption Images 5">
                          <img src="./public/assets/img/gallery-img5.jpg" alt="gallery-img5" />
                        </a>
                        <a href="./public/assets/img/gallery-img6.jpg" data-fancybox="gallery" data-caption="Caption Images 6">
                          <img src="./public/assets/img/gallery-img6.jpg" alt="gallery-img6" />
                        </a>
                        <a href="./public/assets/img/gallery-img7.jpg" data-fancybox="gallery" data-caption="Caption Images 7">
                          <img src="./public/assets/img/gallery-img7.jpg" alt="gallery-img5" />
                        </a>
                        <a href="./public/assets/img/gallery-img8.jpg" data-fancybox="gallery" data-caption="Caption Images 8">
                          <img src="./public/assets/img/gallery-img8.jpg" alt="gallery-img8" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
    )
}
export default Fortfolio;
