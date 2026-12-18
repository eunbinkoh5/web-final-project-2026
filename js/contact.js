/* contact.js */
/* 문의 페이지 전용 기능 */

/* 1. 요소 선택 */

// 필수 입력 요소
const nameInput = document.querySelector('#name');
const emailInput = document.querySelector('#email');
const messageInput = document.querySelector('#message');

// 선택 입력 요소
const serviceInput = document.querySelector('#service');

// 입력 필드 영역
const nameField = document.querySelector('#name-field');
const emailField = document.querySelector('#email-field');
const messageField = document.querySelector('#message-field');

// 문의하기 버튼
const submitBtn = document.querySelector('.submit-btn');

// 성공 모달
const modal = document.querySelector('#success-modal');
const modalClose = document.querySelector('.modal-close');


/* 2. 폼 유효성 검사 */

function validateForm() {
    let isValid = true;

    // 이메일 형식 검사 기준
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    // 이름 검사
    if (nameInput.value.trim() === '') {
        nameField.classList.add('error');
        isValid = false;
    } else {
        nameField.classList.remove('error');
    }

    // 이메일 검사
    if (emailPattern.test(emailInput.value.trim()) === false) {
        emailField.classList.add('error');
        isValid = false;
    } else {
        emailField.classList.remove('error');
    }

    // 문의 내용 검사
    if (messageInput.value.trim() === '') {
        messageField.classList.add('error');
        isValid = false;
    } else {
        messageField.classList.remove('error');
    }

    // 모든 입력값이 유효하면 성공 모달 표시 및 입력값 초기화
    if (isValid === true) {
        openModal();

        nameInput.value = '';
        emailInput.value = '';
        serviceInput.value = '';
        messageInput.value = '';
    }
}


/* 3. 모달 열기 및 닫기 */

function openModal() {
    modal.classList.add('open');
}

function closeModal() {
    modal.classList.remove('open');
}


/* 4. 이벤트 연결 */

submitBtn.addEventListener('click', validateForm);
modalClose.addEventListener('click', closeModal);