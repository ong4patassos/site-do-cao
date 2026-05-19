document.addEventListener("DOMContentLoaded", () => {

    let slides = document.querySelectorAll(".slide");
    let index = 0;
    let autoSlideInterval;
    let dotsContainer = document.querySelector(".dots");

    slides.forEach((_, i) => {
        let dot = document.createElement("span");
        dot.addEventListener("click", () => {
            showSlide(i);
            resetAutoSlide();
        });
        dotsContainer.appendChild(dot);
    });

    let dots = document.querySelectorAll(".dots span");

    function showSlide(i) {
        slides[index].classList.remove("active");
        dots[index].classList.remove("active");

        index = i;

        slides[index].classList.add("active");
        dots[index].classList.add("active");
    }

    function resetAutoSlide() {
        clearInterval(autoSlideInterval);
        autoSlideInterval = setInterval(() => {
            let i = (index + 1) % slides.length;
            showSlide(i);
        }, 5000);
    }

    document.querySelector(".next").onclick = () => {
        let i = (index + 1) % slides.length;
        showSlide(i);
        resetAutoSlide();
    };

    document.querySelector(".prev").onclick = () => {
        let i = (index - 1 + slides.length) % slides.length;
        showSlide(i);
        resetAutoSlide();
    };

    showSlide(0);
    resetAutoSlide();

    // Pausar auto-slide ao passar o mouse sobre o carrossel
    const hero = document.querySelector(".hero");
    if (hero) {
        hero.addEventListener("mouseenter", () => clearInterval(autoSlideInterval));
        hero.addEventListener("mouseleave", () => resetAutoSlide());
    }

});