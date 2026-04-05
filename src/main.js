const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav_link');

hamburger.addEventListener('click', () => navMenu.classList.toggle('hidden'));
navClose.addEventListener('click', () => navMenu.classList.add('hidden'));

navLinks.forEach(link => {
  link.addEventListener('click', () => navMenu.classList.add('hidden'));
});

AOS.init({
  duration: 800,
  once: true
});

window.addEventListener('load', () => {
  const swiper = new Swiper('.demo-carousel', {
    loop: true,
    spaceBetween: 20,
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
    },
    autoplay: {
      delay: 2500,
      disableOnInteraction: false,
    },
  });
});

const productSwiper = new Swiper('.product-carousel', {
      slidesPerView: 1,
      spaceBetween: 20,
      breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
      },
      navigation: {
        nextEl: '#nextProduct',
        prevEl: '#prevProduct',
      },
    });

const reviewSwiper = new Swiper('.reviewSwiper', {
      slidesPerView: 1,
      spaceBetween: 20,
      loop: true,
      autoplay: { delay: 4000 },
      breakpoints: {
        768: { slidesPerView: 2 },
        1024: { slidesPerView: 3 }
      },
      pagination: { el: '.swiper-pagination', clickable: true }
    });

const buttons = document.querySelectorAll('.send-btn');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const input = button.parentElement.querySelector('.email-input');
    const email = input.value.trim();

    if (email === '') {
      alert('Email wajib diisi!');
    } else {
      alert('Terima kasih! Email berhasil dikirim.');
      input.value = '';
    }
  });
});