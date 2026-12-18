/* main.js */
/* 두 페이지 공통 기능 */

/* 1. 모바일 GNB */

// 요소 선택
const menuBtn = document.querySelector('.menu-btn');
const gnb = document.querySelector('.gnb');
const menuLinks = document.querySelectorAll('.gnb a');

// 메뉴 닫기
function closeMenu() {
    gnb.classList.remove('open');
    menuBtn.textContent = '☰';
}

// 메뉴 열기 및 닫기
function toggleMenu() {
    if (gnb.classList.contains('open')) {
        closeMenu();
    } else {
        gnb.classList.add('open');
        menuBtn.textContent = '×';
    }
}

// 햄버거 버튼 클릭
menuBtn.addEventListener('click', toggleMenu);

// 메뉴 링크 클릭 시 메뉴 닫기
menuLinks.forEach(function (link) {
    link.addEventListener('click', closeMenu);
});


/* 2. 다크모드 */

// 요소 선택
const themeBtn = document.querySelector('.theme-btn');
const body = document.querySelector('body');

// 테마 전환
function toggleTheme() {
    body.classList.toggle('dark');

    if (body.classList.contains('dark')) {
        themeBtn.textContent = '라이트모드';
    } else {
        themeBtn.textContent = '다크모드';
    }
}

// 테마 버튼 클릭
themeBtn.addEventListener('click', toggleTheme);