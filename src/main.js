const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('nav-menu');
const navClose = document.getElementById('nav-close');
const navLinks = document.querySelectorAll('.nav_link');

if (hamburger && navMenu) {
  hamburger.addEventListener('click', () => navMenu.classList.toggle('hidden'));
}

if (navClose && navMenu) {
  navClose.addEventListener('click', () => navMenu.classList.add('hidden'));
}

navLinks.forEach(link => {
  link.addEventListener('click', () => navMenu.classList.add('hidden'));
});



AOS.init({
  duration: 800,
  once: true
});

window.addEventListener('load', () => {
  if (document.querySelector('.demo-carousel')) {
    new Swiper('.demo-carousel', {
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
  }
});

if (document.querySelector('.product-carousel')) {
  new Swiper('.product-carousel', {
    loop: true,
    spaceBetween: 16,
    grabCursor: true,

    slidesPerView: 2,

    breakpoints: {
      640: {
        slidesPerView: 2
      },
      768: {
        slidesPerView: 3
      },
      1024: {
        slidesPerView: 4
      }
    },

    navigation: {
      nextEl: '#nextProduct',
      prevEl: '#prevProduct',
    },
  });
}

if (document.querySelector('.reviewSwiper')) {
  new Swiper('.reviewSwiper', {
    loop: true,
    spaceBetween: 20,
    autoplay: { delay: 4000 },
    slidesPerView: 1,
    breakpoints: {
      768: { slidesPerView: 2 },
      1024: { slidesPerView: 3 }
    },
    pagination: {
      el: '.swiper-pagination',
      clickable: true
    }
  });
}

document.querySelectorAll('[data-hover]').forEach(img => {
  const original = img.src;
  const hover = img.getAttribute('data-hover');

  img.addEventListener('mouseenter', () => {
    img.src = hover;
  });

  img.addEventListener('mouseleave', () => {
    img.src = original;
  });
});

const buttons = document.querySelectorAll('.send-btn');

buttons.forEach(button => {
  button.addEventListener('click', () => {
    const input = button.parentElement.querySelector('.email-input');
    const email = input.value.trim();

    if (email === '') {
      alert('Email is required!');
    } else {
      alert('Thanks, we will chat you later!');
      input.value = '';
    }
  });
});