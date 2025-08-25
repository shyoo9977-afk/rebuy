$(function () {
    var swiper = new Swiper(".mainVisual", {
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
    });

    var swiper = new Swiper(".benefit", {
        pagination: {
            el: ".swiper-pagination",
            type: "progressbar",
        }
    });
})
