   
//    navbar start
   const menuBtn = document.getElementById('menu-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    menuBtn.addEventListener('click', () => {
      mobileMenu.classList.toggle('hidden');
    });
    // navabr end

    // banner start
 const items = document.querySelectorAll("[data-carousel-item]");
  let index = 0;

  function showSlide() {
    items.forEach((el, i) => {
      el.classList.toggle("opacity-100", i === index);
      el.classList.toggle("opacity-0", i !== index);
    });
    index = (index + 1) % items.length;
  }

  showSlide(); // initial
  setInterval(showSlide, 4000); // every 4s

    // banner end

// exclusive start

   const swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 20,
    loop: true,
    autoplay: {
      delay: 3000,
      disableOnInteraction: false,
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
    navigation: {
      nextEl: ".swiper-button-next",
      prevEl: ".swiper-button-prev",
    },
    breakpoints: {
      640: { slidesPerView: 2 },
      1024: { slidesPerView: 3 },
      1280: { slidesPerView: 4 },
    },
  });

//   exclusive end

// youtube

const slider = document.getElementById("slider");
const slides = slider.children.length;
let indexs = 0;

document.getElementById("next").addEventListener("click", () => {
    indexs = (indexs + 1) % slides;
    slider.style.transform = `translateX(-${indexs * 100}%)`;
});

document.getElementById("prev").addEventListener("click", () => {
    indexs = (indexs - 1 + slides) % slides;
    slider.style.transform = `translateX(-${indexs * 100}%)`;
});

// Optional: Auto-slide every 4s
setInterval(() => {
    indexs = (indexs + 1) % slides;
    slider.style.transform = `translateX(-${indexs * 100}%)`;
}, 4000);

