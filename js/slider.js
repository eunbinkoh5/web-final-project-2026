/* slider.js */
/* 메인 페이지 슬라이드 기능 */

/* 1. 슬라이더 요소 선택 */

const sliders = document.querySelectorAll('.swiper');


/* 2. Swiper 초기화 */

sliders.forEach(function (slider) {
    new Swiper(slider, {
        loop: true,

        pagination: {
            el: '.swiper-pagination',
            clickable: true,
        },

        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
    });
});