# 마주한칸

크리에이터를 위한 촬영·녹음 공간 대여 및 맞춤 세트 제작 서비스

> 기초웹개발론 기말 프로젝트 · 반응형 브랜드 웹사이트

[메인 페이지](https://eunbinkoh5.github.io/web-final-project-2026/) | [문의하기 페이지](https://eunbinkoh5.github.io/web-final-project-2026/contact.html)

학습 목적으로 제작한 가상 브랜드 사이트이며 실제 예약·결제 및 문의 전송 기능은 제공하지 않는다.

## 기획서

### 1. 주제 · 브랜드명 · 타깃

**주제:** 기업·서비스 소개 웹사이트  
**브랜드명:** 마주한칸

마주한칸은 영상, 인터뷰, 팟캐스트를 제작하는 개인 크리에이터와 소규모 팀을 위한 가상의 스튜디오 대여 서비스다. 콘텐츠 제작에 필요한 촬영·녹음 공간을 대여해 주고 세트 스타일링 및 맞춤 세트 제작 서비스를 제공하는 것이 주요 서비스이다. 사용자가 공간별 특징과 촬영 구도를 비교하고 '문의하기' 폼을 통해 원하는 공간이나 서비스에 대해 문의할 수 있도록 설계했다.

| 타깃 | 주요 요구사항 |
| --- | --- |
| 1인 크리에이터 | 개인 방송, 영상 촬영 및 녹음 공간 |
| 소규모 콘텐츠 제작팀 | 인터뷰·팟캐스트 촬영 환경 |
| 소규모 브랜드 | 브랜드 콘셉트에 맞는 촬영 공간 및 세트 |

### 2. 페이지 구성

#### 메인 페이지 (`index.html`)

공간의 시각적 경험을 중심으로 브랜드의 정체성과 서비스의 특징을 전달하는 반응형 웹사이트를 제작했다.
히어로를 포함한 콘텐츠 섹션 7개와 공통 GNB 및 푸터로 구성했다.

| 영역 | 구성 및 내용 |
| --- | --- |
| Hero | 브랜드 로고, 슬로건, 서비스 소개 문구 및 이미지 슬라이더 |
| GNB | 스크롤 시 상단에 고정되는 내비게이션, 테마 전환 버튼 |
| Studio Collection | 대표 공간 3개의 미리보기 및 상세 영역 링크 |
| Studio Showcase 01 | Solo Room — 개인 촬영·녹음 공간 |
| Studio Showcase 02 | Talk Room — 인터뷰·팟캐스트 공간 |
| Studio Showcase 03 | Creative Room — 브랜드 콘텐츠 및 자유로운 연출 공간 |
| Custom Set Design | 세트 스타일링 및 맞춤 세트 제작 소개 |
| Contact CTA | 문의하기 페이지로 이동하는 버튼 |
| Footer | 브랜드 로고, 슬로건, 연락처 및 저작권 정보 |

공간 중심의 이미지와 절제된 색상을 사용하고, 상세 소개 영역의 이미지와 텍스트를 교차 배치하여 반복감을 줄였다.

#### 문의하기 페이지 (`contact.html`)

- 공통 헤더 및 푸터
- 필수 입력 항목 3개(이름, 이메일, 문의 내용) 및 서비스 선택 항목
- 입력값 및 이메일 형식 검증, 오류 메시지 표시
- 검증 성공 시 성공 모달 표시 및 입력값 초기화, 모달 닫기 기능

### 3. 사용할 라이브러리와 이유

Swiper 11을 사용하여 히어로 1개와 공간 상세 소개 3개에 슬라이더를 구현했다. 이전·다음 버튼, 페이지네이션, 터치 슬라이드 및 순환 탐색 기능을 통해 여러 공간 이미지와 촬영 구도를 편리하게 확인할 수 있도록 했다.

초기에 검토한 GSAP ScrollTrigger는 최종 구현에서 사용하지 않았다.

### 4. 필수 요건 배치 계획 및 구현 결과

| 필수 요건 | 구현 내용 |
| --- | --- |
| 반응형 웹 | Flexbox와 미디어 쿼리로 PC·태블릿·모바일 레이아웃 구성, 모바일 햄버거 메뉴 적용 |
| 다크모드 | 두 페이지의 GNB 버튼으로 `body`의 `dark` 클래스 전환 및 CSS 변수 변경 |
| 모달 | 문의 폼 검증 성공 시 성공 모달 표시 및 닫기 |
| 폼 에러 확인 | 필수 입력 항목 3개와 이메일 형식 검사, 오류 메시지 및 테두리 표시 |
| 외부 라이브러리 | Swiper 슬라이더 총 4개 구현 |

추가로 Sticky GNB, 섹션 간 앵커 링크, 태블릿·모바일 공간 목록의 가로 스크롤 및 Peek Layout을 적용했다.

## 기술 스택 및 프로젝트 구조

- **Frontend:** HTML5, CSS3, Vanilla JavaScript
- **Library:** Swiper 11 (CDN)
- **Design:** Figma
- **Version Control / Deployment:** Git, GitHub, GitHub Pages

```text
web-final-project-2026/
├── .gitignore
├── README.md
├── index.html
├── contact.html
├── css/
│   ├── reset.css
│   ├── style.css
│   └── contact.css
├── js/
│   ├── main.js
│   ├── contact.js
│   └── slider.js
├── images/
│   ├── brand/
│   ├── hero/
│   ├── thumbnails/
│   └── studios/
└── docs/
    ├── references.md
    ├── brand-guide.md
    ├── wireframe.md
    ├── screenshots/
    └── wireframes/
```

### 설계 문서

- [브랜드 디자인 가이드](./docs/brand-guide.md)
- [반응형 와이어프레임](./docs/wireframe.md)
- [레퍼런스 분석](./docs/references.md)
- [Figma 디자인 원본](https://www.figma.com/design/Qmw7THqnv9M3b4d00LfosF)

설계 문서는 초기 기획 과정의 기록이며, 최종 구현은 README와 소스 코드를 기준으로 한다.

## 개발 및 검수

시맨틱 태그, 메타 태그, 이미지 `alt`, 입력 요소와 `label` 연결을 적용했다. CSS와 JavaScript를 외부 파일로 분리하고 Reset CSS, CSS 변수 및 공통 스타일을 활용하여 중복을 줄였다.

검수 항목은 HTML 유효성, 반응형 레이아웃, 다크모드, 모바일 GNB, 슬라이더, 폼 검증, 모달 및 배포 페이지의 링크와 리소스 동작이다.

## 버전 관리 및 제출

`main` 브랜치에서 기획서를 작성하고, `dev` 브랜치에서 페이지·기능별로 개발 및 문서 작업을 진행했다. GitHub Issues를 활용하여 작업과 커밋을 관리했다.

| 항목 | 일정 및 방법 |
| --- | --- |
| 최종 제출 | 2026년 12월 16일 23:59까지 `dev` 브랜치에 최종 푸시 |
| 배포 | GitHub Pages, `dev` 브랜치의 `/(root)` |
| 코드 리뷰 | 2026년 12월 18일 수업 시작 시 `dev → main` PR 생성 및 코드 리뷰 코멘트 3개 이상 작성 |

## 코드 설명

### 문항 1. JavaScript: 다크모드 토글 흐름

**1) 이벤트 연결**

`index.html`과 `contact.html`의 공통 헤더에 있는 `.theme-btn` 버튼에 `js/main.js`에서 클릭 이벤트를 연결한다. 두 페이지 모두 `main.js`를 `defer`로 연결하므로 HTML 파싱 이후 DOM 요소를 선택한다.

```html
<button type="button" class="theme-btn">다크모드</button>
```

`js/main.js`의 다크모드 관련 코드는 다음과 같다.

```javascript
const themeBtn = document.querySelector('.theme-btn');
const body = document.querySelector('body');

function toggleTheme() {
    body.classList.toggle('dark');

    if (body.classList.contains('dark')) {
        themeBtn.textContent = '라이트모드';
    } else {
        themeBtn.textContent = '다크모드';
    }
}

themeBtn.addEventListener('click', toggleTheme);
```

**2) 함수 실행 및 클래스 변화**

버튼을 클릭하면 `toggleTheme()`이 실행된다. `body.classList.toggle('dark')`는 `dark` 클래스가 없으면 추가하고, 있으면 제거한다. 이후 `contains('dark')`로 현재 상태를 확인하고 `textContent`를 변경하여 버튼에 전환할 모드를 표시한다.

**3) CSS 색상 전환**

`css/style.css`의 `:root`는 기본 색상을 정의하고, `body.dark`는 다크모드 색상을 재정의한다. 다음은 관련 속성만 발췌한 코드다.

```css
:root {
    --bg: #FAF9F6;
    --text: #30352E;
}

body.dark {
    --bg: #191D1A;
    --text: #F2F1EB;
}

body {
    background-color: var(--bg);
    color: var(--text);
}
```

`dark` 클래스가 추가되면 `body.dark`의 변수값이 적용되며, 하위 요소에도 상속되어 헤더·푸터·버튼 등의 색상이 함께 변경된다. 클래스가 제거되면 기본 색상으로 돌아간다. 로고 표시도 `dark` 클래스에 따라 변경되며, `css/contact.css`에서는 같은 방식으로 오류 색상 `--error`를 관리한다.

즉, JavaScript는 상태 클래스와 버튼 문구를 제어하고 CSS는 화면의 색상과 스타일을 담당한다. 테마 상태는 별도로 저장하지 않는다.

### 문항 2. HTML + CSS: 반응형 영역 설명

**선정 영역:** 메인 페이지의 공간 미리보기(Studio Collection)

**1) HTML 구조**

`index.html`의 `<section class="collection" id="spaces">` 내부에 `.container`, 제목 `h2`, `<ul class="studio-list">`가 있다. 각 `<li class="studio-card">`에는 상세 영역으로 이동하는 `a` 태그가 있으며, 그 내부에 이미지(`img.studio-thumb`), 공간 이름(`span.studio-name`)이 포함된다. 세 공간은 동일한 구조를 사용한다.

**2) CSS 속성 및 화면 변화**

`css/style.css`는 PC 기본 스타일을 먼저 작성하는 Desktop First 방식으로 구성했다. 공간 목록과 관련된 주요 코드는 다음과 같다(관련 선언 발췌).

```css
.studio-list {
    display: flex;
    gap: var(--gap);
}

.studio-card {
    flex: 1;
    min-width: 0;
}

@media (max-width: 1439px) {
    .studio-list {
        overflow-x: auto;
    }

    .studio-card {
        flex: 0 0 44.5%;
    }
}

@media (max-width: 767px) {
    .studio-card {
        flex-basis: 86%;
    }
}
```

| 속성 | PC (1440px 이상) | 태블릿 (768~1439px) | 모바일 (767px 이하) |
| --- | --- | --- | --- |
| 카드 크기 | `flex: 1` | `flex: 0 0 44.5%` | `flex-basis: 86%` |
| 목록 `overflow-x` | 별도 지정 없음 | `auto` | `auto` 유지 |
| 카드 간격 `--gap` | 24px | 24px | 16px |
| 좌우 여백 `--gutter` | 80px | 40px | 20px |
| `.collection .container` 최대 너비 | 1000px | 1280px | 1280px |
| 섹션 상하 `padding` | 40px | 80px | 60px |
| 카드 이름 글자 크기 | 22px | 22px | 20px |

- **PC:** `display: flex`와 `flex: 1`로 세 카드에 남은 공간을 균등하게 분배한다. `min-width: 0`으로 콘텐츠의 최소 너비에 따른 레이아웃 문제를 방지한다.
- **태블릿:** `flex: 0 0 44.5%`는 카드의 확대·축소를 막고 목록 너비의 44.5%를 기본 크기로 지정한다. `overflow-x: auto`로 넘치는 카드를 가로 스크롤하여 탐색한다.
- **모바일:** 두 미디어 쿼리가 모두 적용되므로 확대·축소 제한과 가로 스크롤은 유지하고 `flex-basis`만 86%로 변경한다. 카드 간격과 좌우 여백도 줄여 한 카드와 다음 카드 일부를 중심으로 탐색하도록 구성했다.

화면이 좁아질 때 세 카드를 무리하게 축소하지 않고 카드 크기를 확보하여 이미지의 가독성을 유지한다. HTML 구조를 바꾸거나 JavaScript를 사용하지 않고 CSS 속성만으로 레이아웃을 전환했다.