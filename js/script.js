// Кнопка "Вверх"
const toTop = document.getElementById("toTop");
window.addEventListener("scroll", () => {
  toTop.style.display = window.scrollY > 240 ? "flex" : "none";
});
toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// Свайпер (сертификаты)
const swiper = new Swiper(".certificates__swiper", {
  loop: true,
  slidesPerView: 3,
  spaceBetween: 40,
  speed: 4500,
  autoplay: { delay: 0, disableOnInteraction: false },
  breakpoints: {
    320: { slidesPerView: 1, spaceBetween: 20 },
    640: { slidesPerView: 2, spaceBetween: 30 },
    1024: { slidesPerView: 3, spaceBetween: 40 },
  },
});
