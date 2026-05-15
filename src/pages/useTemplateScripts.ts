import { useEffect } from 'react';

export default function useTemplateScripts() {
  useEffect(() => {
    // Định nghĩa biến jQuery từ window (Đảm bảo bạn đã nhúng jQuery ở index.html)
    const $ = (window as any).$;
    if (!$) return;

    // 1. Typing Text Js (iTyped)
    const itypedElement = document.querySelector('.ityped');
    if (itypedElement && !(window as any).itypedInitialized) {
      (window as any).ityped.init(itypedElement, {
        strings: ['CHÀO BẠN!', 'TÔI LÀ ARYA Stone_', 'Thiết Kế Web & UI!'],
        loop: true
      });
      (window as any).itypedInitialized = true;
    }

    // 2. Intersection Observer (Hiệu ứng hiện ra khi cuộn trang)
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(({ isIntersecting, target }) => {
        target.classList.toggle('show', isIntersecting);
      });
    });
    const hiddenElements = document.querySelectorAll('.fade_up, .fade_down, .zoom_in, .zoom_out, .fade_right, .fade_left, .flip_left, .flip_right, .flip_up, .flip_down');
    hiddenElements.forEach((el) => observer.observe(el));

    // 3. Menu Toggle
    const $menuToggle = $('#menu-toggle');
    const $sideMenu = $('.side-menu-main');
    const $hamburger = $('.hamburger');

    $(document).on('click', '.menu-list-main li', function (this: any, e: any) {
      e.preventDefault();
      const $link = $(this).find('a');
      const targetId = $link.attr('href') ? $link.attr('href').substring(1) : null;
      if (targetId && $('#' + targetId).length) {
        $('#' + targetId)[0].scrollIntoView({ behavior: 'smooth' });
      }
      $sideMenu.removeClass('show');
      $hamburger.removeClass('is-active');
    });

    $menuToggle.on('click', function () {
      $sideMenu.toggleClass('show');
      $hamburger.toggleClass('is-active', $sideMenu.hasClass('show'));
    });

    // 4. Scroll counter (Số chạy lên ở trang About)
    let counted = 0;
    $(window).on('scroll', function () {
      const counterEl = $('.counter');
      if (counterEl.length) {
        const oTop = counterEl.offset().top - window.innerHeight;
        if (counted === 0 && $(window).scrollTop() > oTop) {
          $('.count').each(function (this: any) {
            const $this = $(this);
            const countTo = $this.attr('data-count');
            $({ countNum: $this.text() }).animate({ countNum: countTo }, {
              duration: 800,
              easing: 'swing',
              step: function (this: any) { $this.text(Math.floor(this.countNum)); },
              complete: function (this: any) { $this.text(this.countNum); }
            });
          });
          counted = 1;
        }
      }
    });

    // 5. Tabs (Trang Portfolio)
    $(document).on('click', '.tab-btn-main a', function (this: any, e: any) {
      e.preventDefault();
      const tabId = $(this).data('tab');
      $('.tab-btn-main a, .Tabcondent').removeClass('tab-active');
      $(this).addClass('tab-active');
      $('#' + tabId).addClass('tab-active');
    });

    // 6. Pop Videos
    if ($.fn.magnificPopup) {
      $('.vimeo').magnificPopup({ items: { src: 'https://vimeo.com/259411563' }, type: 'iframe' });
      $('.youtube').magnificPopup({ items: { src: 'https://www.youtube.com/watch?v=PavYAOpVpJI' }, type: 'iframe' });
    }

    // 7. Testimonial Slider
    if ($.fn.slick && !$('.testimonial').hasClass('slick-initialized')) {
      $('.testimonial').slick({
        infinite: true,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplay: true,
        arrows: false,
        dots: true,
        speed: 1000,
      });
    }

    // 8. Infinite Marquee
    document.querySelectorAll('.logos').forEach(function (logosContainer) {
      if (logosContainer.querySelectorAll('.logos-slide').length < 2) {
        const copy = logosContainer.querySelector('.logos-slide').cloneNode(true);
        logosContainer.appendChild(copy);
      }
    });

    // 9. Bottom To Top Button & Header Scroll
    const button = document.querySelector('.bottom-top-button') as HTMLElement;
    const header = document.querySelector('header');
    
    const handleScroll = () => {
      if (button) button.style.display = window.pageYOffset > 100 ? 'block' : 'none';
      if (header) {
        if (window.scrollY > 50) header.classList.add('scrolled');
        else header.classList.remove('scrolled');
      }
    };
    window.addEventListener('scroll', handleScroll);
    
    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
    if (button) button.addEventListener('click', scrollToTop);

    // 10. Menu active button (Đổi màu menu khi cuộn)
    const li = document.querySelectorAll(".menu-btn");
    const sec = document.querySelectorAll(".active_menus");
    const activeMenu = () => {
      let len = sec.length;
      while (len--) {
        if (window.scrollY + 97 >= (sec[len] as HTMLElement).offsetTop) {
          li.forEach(ltx => ltx.classList.remove("active"));
          li[len]?.classList.add("active");
          break;
        }
      }
    };
    window.addEventListener("scroll", activeMenu);
    
    // Dọn dẹp (Cleanup) khi đổi trang để tránh lỗi rò rỉ bộ nhớ
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('scroll', activeMenu);
      if (button) button.removeEventListener('click', scrollToTop);
      $(window).off('scroll');
      $(document).off('click', '.tab-btn-main a');
      $(document).off('click', '.menu-list-main li');
    };
  }, []); // [] đảm bảo logic chỉ chạy 1 lần sau khi render giao diện
}