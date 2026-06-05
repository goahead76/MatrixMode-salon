document.addEventListener("DOMContentLoaded", () => {

    const reviews = document.querySelectorAll(".review");
    const leftBtn = document.querySelector(".left");
    const rightBtn = document.querySelector(".right");

    if (!reviews.length) return;

    let currentReview = 0;
    let autoSlide;

    function showReview(index) {

        reviews.forEach(review => {
            review.classList.remove("active");
        });

        reviews[index].classList.add("active");
    }

    function nextReview() {

        currentReview++;

        if (currentReview >= reviews.length) {
            currentReview = 0;
        }

        showReview(currentReview);
    }

    function prevReview() {

        currentReview--;

        if (currentReview < 0) {
            currentReview = reviews.length - 1;
        }

        showReview(currentReview);
    }

    function startAutoSlide() {

        clearInterval(autoSlide);

        autoSlide = setInterval(() => {
            nextReview();
        }, 5000);
    }

    showReview(0);
    startAutoSlide();

    if (rightBtn) {
        rightBtn.addEventListener("click", () => {

            nextReview();
            startAutoSlide();

        });
    }

    if (leftBtn) {
        leftBtn.addEventListener("click", () => {

            prevReview();
            startAutoSlide();

        });
    }

});
// ==================FOR HEADER SCROLL EFFECT==================
window.addEventListener("scroll",()=>{

    const header =
    document.querySelector("header");

    const hero =
    document.querySelector(".hero");

    if(window.scrollY > hero.offsetHeight - 100){

        header.classList.add("scrolled");

    }else{

        header.classList.remove("scrolled");

    }

});