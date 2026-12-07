"use strict";

// СР по теме 8: один скрипт переключает изображения и карточки товаров.
for (const carousel of document.querySelectorAll("[data-carousel]")) {
    const slideList = carousel.querySelector(".carousel-inner");
    const slides = Array.from(slideList.children);
    if (slides.length < 2) {
        continue;
    }

    const controls = carousel.querySelector("[data-carousel-controls]");
    const indicators = controls.querySelectorAll("[data-carousel-slide]");
    const playButton = controls.querySelector("[data-carousel-play]");
    const interval = Number(carousel.dataset.interval);
    let activeIndex = 0;
    let timer;
    let autoplay = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function showSlide(index) {
        slides[activeIndex].classList.remove("active");
        indicators[activeIndex].removeAttribute("aria-current");
        activeIndex = (index + slides.length) % slides.length;
        slides[activeIndex].classList.add("active");
        indicators[activeIndex].setAttribute("aria-current", "true");
    }

    function updateTimer() {
        window.clearInterval(timer);
        const interacting = carousel.matches(":hover, :focus-within");
        if (autoplay && !interacting && !document.hidden) {
            timer = window.setInterval(() => showSlide(activeIndex + 1), interval);
        }
        slideList.setAttribute("aria-live", autoplay ? "off" : "polite");
        playButton.textContent = autoplay ? "Пауза" : "Автопоказ";
    }

    for (const button of controls.querySelectorAll("[data-carousel-step]")) {
        button.addEventListener("click", () => showSlide(activeIndex + Number(button.dataset.carouselStep)));
    }
    for (const indicator of indicators) {
        indicator.addEventListener("click", () => showSlide(Number(indicator.dataset.carouselSlide)));
    }
    playButton.addEventListener("click", () => {
        autoplay = !autoplay;
        updateTimer();
    });

    carousel.addEventListener("mouseenter", updateTimer);
    carousel.addEventListener("mouseleave", updateTimer);
    carousel.addEventListener("focusin", updateTimer);
    carousel.addEventListener("focusout", () => window.setTimeout(updateTimer, 0));
    document.addEventListener("visibilitychange", updateTimer);

    controls.hidden = false;
    updateTimer();
}
