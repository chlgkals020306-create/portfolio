# hamin.os — Desktop Portfolio (PHASE 1)

macOS 에서 영감을 받은 인터랙티브 데스크톱 포트폴리오.

## 실행
```bash
npm install
npm run dev      # 개발 서버
npm run build    # dist/ 에 배포용 파일 생성
```

## GitHub Pages 배포
**방법 A — 자동 배포 (추천)**
1. 이 폴더 전체(소스)를 저장소에 올립니다. `.github` 폴더도 꼭 포함하세요.
2. 저장소 **Settings → Pages → Build and deployment → Source** 를 **GitHub Actions** 로 바꿉니다.
3. main 브랜치에 push 할 때마다 Actions 탭에서 자동으로 빌드·배포됩니다.

**방법 B — 빌드 결과물 직접 올리기**
`npm run build` 로 생긴 `dist/` 폴더 *안의 파일들*을 저장소 최상단에 올리고,
Settings → Pages 에서 Source 를 **Deploy from a branch** (main / root) 로 둡니다.

> ⚠️ 소스 폴더를 그대로 올리고 "Deploy from a branch" 로 배포하면 흰 화면이 나옵니다.
> 브라우저는 `src/main.jsx` 를 직접 실행할 수 없기 때문입니다.

## 폴더 구조
```
src/
  data/                 ← 콘텐츠는 여기만 고치면 됩니다
    profile.js          이름 · 브랜드 · 소개 · 연락처 · 이력 요약
    desktopItems.js     바탕화면 아이콘 8개 + Dock 항목
    projects.js         프로젝트 목록 (PHASE 3 에서 상세 데이터 추가)
    wallpapers.js       배경화면 (CSS 그라디언트 또는 이미지)
  store/DesktopContext.jsx   전역 상태 (선택 · 아이콘 위치 · 배경 · 열린 항목)
  hooks/                     시계 · 배터리 · 네트워크 · 단축키 · 메뉴 정의
  utils/grid.js              아이콘 그리드 스냅 · 충돌 처리
  components/
    MenuBar/   메뉴바 · 드롭다운 · 상태 팝오버(Wi-Fi/배터리/달력)
    Desktop/   바탕화면 · 아이콘(선택/드래그/러버밴드)
    Dock/      Dock(확대 · 실행 표시 · 바운스)
    QuickLook/ 미리보기 패널 (PHASE 2 에서 창 시스템으로 확장)
    Mobile/    모바일 전용 홈 화면
    Intro/     부팅 인트로 (로고·로딩 → 사용자 로그인 → 바탕화면). 타이밍은 Intro.jsx 의 TIMING
    icons/     폴더/파일 아이콘 · 앱 타일 · 상태 아이콘 (모두 SVG)
```

## 교체 방법
- 이름/이메일/링크: `src/data/profile.js`
- 프로젝트 썸네일: `public/projects/...` 에 이미지를 넣고 `projects.js` 의 `thumbnail` 경로 지정
- 이력서 PDF: `public/resume.pdf` 를 넣고 `profile.resume.file = './resume.pdf'`
- 배경 사진: `public/wallpapers/` 에 넣고 `wallpapers.js` 에 `image: './wallpapers/파일명.jpg'` 추가
- 폴더 색: `components/icons/ItemIcon.jsx` 의 `TINTS`

## PHASE 진행
- [x] PHASE 1 — Desktop UI (메뉴바 · 아이콘 · Dock · 배경 · 모바일)
- [~] PHASE 2 — Window System (여러 창 겹치기 · 드래그 이동 · 포커스 · 최소화/최대화 완료, 크기 조절 예정)
- [~] PHASE 3 — Portfolio System (작품 폴더 · 작품 창 · 라이트박스 완료)
- [ ] PHASE 4 — About / Resume / Contact
- [ ] PHASE 5 — Spotlight · Context Menu · 단축키 확장

## 작품 추가하기
1. `public/projects/<slug>/` 에 이미지를 `01.jpg, 02.jpg …` 순서로 넣고, 표지 축소본 `thumb.jpg` 를 넣습니다.
2. `src/data/projects.js` 의 `folder` 자리 하나를 `work({ ... })` 형식으로 바꿉니다.
