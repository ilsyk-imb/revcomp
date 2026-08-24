# AGENTS.md — Revcomp

이 문서는 Revcomp(FASTA Reverse Complement 웹 도구)를 개발할 때 AI 코딩 에이전트와 개발자가 따라야 할 작업 지침과 디자인 명세를 정의합니다.

## 1. 프로젝트 개요

- **목적**: 사용자가 입력한 FASTA 형식(또는 순수 서열)의 DNA 시퀀스를 받아 Reverse Complement(역상보) 서열을 계산해 출력한다.
- **대상 사용자**: 생물정보학/분자생물학 실험을 수행하는 연구자. 빠르고 신뢰할 수 있는 결과가 최우선이며, 화려한 인터랙션보다 정확성과 가시성이 중요하다.
- **범위(MVP)**: 클라이언트 사이드에서 서열 파싱 및 변환까지 전부 처리하는 단일 페이지 웹앱. 별도 백엔드는 없다.

## 2. 기술 스택 및 구조

- `frontend/`에 Create React App(react-scripts 5.0.1, React 19)이 이미 초기화되어 있음. **이 위에서 개발한다** — 프레임워크 재초기화, CRA → Vite 마이그레이션 등은 하지 않는다.
- 별도 CSS 프레임워크(Tailwind, styled-components 등)는 설치되어 있지 않다. 새 의존성을 추가하기 전에는 먼저 사용자에게 확인한다. 기본값은 **일반 CSS(+ CSS 커스텀 속성으로 디자인 토큰 정의)**.
- 상태 관리는 React 기본 `useState`/`useReducer`로 충분하다. 전역 상태 라이브러리는 불필요하다.
- 명령어
  - `cd frontend && npm start` — 개발 서버 (http://localhost:3000)
  - `npm test` — 테스트
  - `npm run build` — 프로덕션 빌드

## 3. 기능 요구사항

### 3.1 입력 파싱
- 입력은 FASTA 헤더(`>`로 시작)가 있을 수도, 없을 수도 있다. 헤더가 없으면 순수 서열로 취급한다.
- 하나의 입력에 여러 레코드(멀티 FASTA)가 포함될 수 있다. 각 레코드를 개별적으로 변환한다.
- 서열 내 공백, 줄바꿈은 제거하고 이어붙인다.
- 대소문자를 보존한다 (`a` → `t`, `A` → `T`).
- IUPAC 모호 염기 코드도 상보 처리한다:

  | Base | Complement | Base | Complement |
  |------|-----------|------|-----------|
  | A | T | N | N |
  | T | A | R (A/G) | Y |
  | G | C | Y (C/T) | R |
  | C | G | S (G/C) | S |
  | U | A | W (A/T) | W |
  | | | K (G/T) | M |
  | | | M (A/C) | K |
  | | | B/D/H/V | V/H/D/B |

- 매핑에 없는 문자가 있으면 해당 문자는 그대로 두거나(값 보존) 에러로 표시할지 결정이 필요 — **기본 동작: 알 수 없는 문자는 그대로 통과시키고, 입력창 하단에 경고 텍스트로 표시**(요청 없는 한 변환을 막지 않음).

### 3.2 변환 로직
- Reverse: 서열 문자열을 뒤집는다.
- Complement: 3.1의 매핑 테이블로 각 문자를 치환한다.
- 출력 헤더는 원본 헤더가 있으면 `>{원본헤더}_revcomp`, 없으면 `>seq{n}_revcomp` (n은 1부터 순번).
- 출력 서열은 60자 단위 줄바꿈 등 FASTA 표준 포맷을 강제하지 않는다(입력 그대로의 줄 구조를 따르지 않고 단일 라인으로 출력해도 무방) — 다만 이미지 목업처럼 헤더 줄 + 서열 줄 구조는 유지한다.

### 3.3 출력 액션
- **Copy to Clipboard**: 출력 텍스트 전체를 클립보드에 복사. 클릭 시 짧은 성공 피드백(예: 버튼 텍스트 일시 변경 "Copied!") 필요.
- **Download**: 출력 내용을 `.fasta` 텍스트 파일로 다운로드 (파일명 예: `revcomp_output.fasta`).

### 3.4 상태
- **빈 상태**: 입력 전에는 출력 카드에 안내 placeholder만 표시 (버튼은 비활성 또는 숨김).
- **변환 완료**: 출력 표시 + 액션 버튼 활성화.
- **에러 상태**: 입력이 비어있거나 서열 문자가 전혀 없을 때 버튼 비활성화 + 안내 메시지.

## 4. 디자인 명세 (참조 이미지 기반)

> 참조 이미지는 데스크톱 와이어프레임 목업. 아래 값은 이미지에서 추출한 근사치이며, 실제 구현 시 이 토큰을 CSS 커스텀 속성으로 `index.css` 또는 `App.css`에 정의해 재사용한다.

### 4.1 디자인 토큰

```css
:root {
  /* Color */
  --color-navy: #1e3a8a;       /* 헤더 배경 */
  --color-navy-dark: #172a63;  /* 헤더 hover/active */
  --color-green: #3f9142;      /* 주요 액션 버튼(변환) */
  --color-green-hover: #357a38;
  --color-bg: #ffffff;         /* 페이지 배경 */
  --color-card-blue: #dbeafe;  /* 입력 카드 배경 */
  --color-card-gray: #f3f4f6;  /* 출력 카드 배경 */
  --color-border: #d1d5db;     /* 카드/버튼 보더 */
  --color-border-dark: #374151;/* 텍스트 영역 보더 */
  --color-text: #111827;       /* 본문 텍스트 */
  --color-text-muted: #6b7280; /* 보조 텍스트, 헬퍼 텍스트 */
  --color-white: #ffffff;
  --color-footer-bg: #eceef1;

  /* Typography */
  --font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
  --font-mono: 'Courier New', Consolas, monospace; /* 서열 표시용 */
  --font-size-hero: 40px;
  --font-size-subtitle: 24px;
  --font-size-card-title: 18px;
  --font-size-body: 15px;
  --font-size-small: 13px;

  /* Spacing / Radius */
  --radius-card: 12px;
  --radius-control: 8px;
  --spacing-section: 32px;
  --spacing-card-padding: 24px;

  /* Shadow */
  --shadow-card: 0 2px 8px rgba(0, 0, 0, 0.06);
}
```

### 4.2 레이아웃 구조 (상단 → 하단)

1. **헤더(Header)**
   - 전체 폭, `background: var(--color-navy)`, 높이 약 64–72px, 좌우 padding 32px, 그림자(`shadow-card`)로 하단 구분.
   - 좌측: 로고 아이콘(양방향 순환 화살표, DNA 반전을 상징) + "Revcomp" 워드마크. 흰색, bold, 약 20–22px.
   - 우측: 내비게이션 링크 "Revcomp"(현재 페이지, 밑줄로 활성 표시), "About". 흰색 텍스트, 15px, 링크 간 간격 24px.

2. **히어로(Hero) 섹션**
   - 배경: 흰색 바탕 위에 옅은 DNA 이중나선 일러스트가 좌/우 워터마크로 낮은 불투명도(약 8–12%)로 깔림. 콘텐츠 가독성을 해치지 않는 장식 요소이며 `pointer-events: none`, `z-index: 0`으로 콘텐츠 아래에 배치.
   - 타이틀 "Revcomp": `--font-size-hero`, bold, 중앙 정렬, `--color-text`.
   - 서브타이틀 "Revcomp: FASTA Reverse Complement Web Tool": `--font-size-subtitle`, semi-bold, 중앙 정렬.
   - 상하 여백: 섹션 상단 48px, 타이틀-서브타이틀 간격 8px, 서브타이틀-카드 영역 간격 32px.

3. **입력/출력 카드 영역** (2열 그리드, 데스크톱 기준 최대 폭 ~1000px 중앙 정렬, 두 카드 간격 24px)
   - **입력 카드 (좌)**
     - 배경 `--color-card-blue`, `border-radius: var(--radius-card)`, padding `var(--spacing-card-padding)`.
     - 제목 "Input FASTA Sequence": bold, `--font-size-card-title`.
     - `<textarea>`: 흰 배경, `border: 1.5px solid var(--color-border-dark)`, radius 6px, 최소 높이 약 160px, 내부 padding 12px, `font-family: var(--font-mono)`, placeholder에 예시 FASTA 표시 (`>sequence_1` / `ATCGGCTAAGCTAGC...`).
     - 헬퍼 텍스트 "Paste your FASTA sequence below:" — `--font-size-small`, `--color-text`, textarea와 버튼 사이 배치.
     - 버튼 "Convert to Reverse Complement": full-width, 배경 `--color-green`, 텍스트 흰색 bold, radius `var(--radius-control)`, padding 12px, hover 시 `--color-green-hover`. disabled 상태는 옅은 회색조 + cursor not-allowed.
   - **출력 카드 (우)**
     - 배경 `--color-card-gray`, 나머지 카드 스타일은 입력 카드와 동일한 radius/padding 규칙.
     - 제목 "Output Reverse Complement": bold, `--font-size-card-title`.
     - 출력 박스: 흰 배경, `border: 1px solid var(--color-border)`, radius 6px, 최소 높이 입력 textarea와 동일(정렬), `font-family: var(--font-mono)`로 헤더 줄 + 서열 줄 표시.
     - 액션 버튼 "Copy to Clipboard", "Download": 출력 박스 **내부 우측 하단**에 나란히 배치, 흰 배경 + `border: 1px solid var(--color-border)`, radius `var(--radius-control)`, 텍스트 `--color-text`, padding 8px 16px, 작은 크기(`--font-size-small`).
     - 빈 상태에서는 출력 박스에 placeholder 텍스트만 옅게(`--color-text-muted`) 표시하고 액션 버튼은 비활성화.

4. **푸터(Footer)**
   - 배경 `--color-footer-bg`, 전체 폭, 상단 여백으로 본문과 구분, padding 24px.
   - 중앙 정렬 텍스트, `--font-size-small`, `--color-text-muted`: `© {연도} IMBdx Inc. | Revcomp Web Tool | contact@imbdx.com | Terms of Use | Privacy Policy` — 항목 간 `|` 구분자.

### 4.3 반응형 규칙
- 데스크톱(≥ 900px): 입력/출력 카드 2열 그리드.
- 태블릿/모바일(< 900px): 카드를 세로 1열로 스택 (입력 카드 → 출력 카드 순서), 히어로 타이틀/서브타이틀 폰트 크기 축소(예: hero 40px→28px, subtitle 24px→18px), 헤더 내비게이션은 유지하되 좌우 padding을 16px로 축소.
- DNA 워터마크는 모바일에서 생략하거나 더 옅게 처리해 텍스트 대비를 해치지 않도록 한다.

### 4.4 접근성
- 버튼/링크는 키보드 포커스 스타일(outline)을 명확히 유지한다.
- textarea와 출력 박스에는 `aria-label` 부여 (`Input FASTA sequence`, `Reverse complement output`).
- 색상만으로 상태를 구분하지 않는다(에러/비활성 상태는 텍스트로도 표시).

## 5. 컴포넌트 분리 제안

```
src/
  components/
    Header.js
    Hero.js
    InputPanel.js
    OutputPanel.js
    Footer.js
  utils/
    revcomp.js       # 파싱 + reverse complement 순수 함수, 단위 테스트 대상
  App.js              # 레이아웃 조립 + 상태(입력/출력) 관리
```

- `revcomp.js`의 변환 로직은 React와 분리된 순수 함수로 작성하고 `App.test.js` 수준에서 단위 테스트를 추가한다.
- 로고 아이콘은 기존 `logo.svg`를 재사용하지 않고, 이미지의 "순환 화살표" 형태에 맞는 새 SVG를 `src/`에 추가한다(외부 아이콘 라이브러리 설치 없이 인라인 SVG로 처리).

## 6. 작업 시 지침 (에이전트용)

- 새 npm 의존성 추가, CRA 설정 변경(eject 등)은 반드시 사전에 사용자 확인을 받는다.
- 스타일은 CSS 커스텀 속성(디자인 토큰)을 `index.css`에 정의하고 컴포넌트별 CSS 파일에서 재사용한다. 인라인 스타일 남용을 피한다.
- 변환 로직에 대한 단위 테스트를 최소한으로라도 작성한다(정상 서열, 소문자, 모호 염기, 멀티 FASTA 케이스).
- UI 변경 후에는 `npm start`로 실제 동작을 확인하고, 정상 경로(단일 서열 입력→변환→복사/다운로드)와 엣지 케이스(빈 입력, 멀티 FASTA, 잘못된 문자)를 함께 확인한다.
