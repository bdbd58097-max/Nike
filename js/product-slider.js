export const productSlider = () => {
  const sliderEl = document.querySelector(".product__slider");
  if (!sliderEl) return;

  const swiper = new Swiper(sliderEl, {
    slidesPerView: "auto",
    centeredSlides: true,
    loop: true,
    speed: 400, // быстрее сам переход
    autoplay: {
      delay: 1500, // пауза 1.5 сек (было 3000)
      disableOnInteraction: false,
      pauseOnMouseEnter: true,
    },
    mousewheel: {
      forceToAxis: true,
    },
    navigation: {
      prevEl: ".product__slider-button--prev",
      nextEl: ".product__slider-button--next",
    },
  });

  swiper.autoplay.stop();

  const observer = new IntersectionObserver(
    ([entry]) =>
      entry.isIntersecting ? swiper.autoplay.start() : swiper.autoplay.stop(),
    { threshold: 0.4 },
  );

  observer.observe(sliderEl);
  return swiper;
};
