# hamin.os — Desktop Portfolio

이 폴더의 **내용 전체**를 GitHub 저장소 최상단에 그대로 넣으면 바로 웹사이트로 열립니다.

## GitHub Desktop 으로 올리기
1. GitHub Desktop 에서 저장소를 열고 **Show in Finder / Show in Explorer** 로 저장소 폴더를 엽니다.
2. 저장소 폴더 안의 기존 파일을 지우고(.git 폴더는 그대로), 이 폴더 안의 모든 파일을 복사해 넣습니다.
   `index.html` 이 저장소 폴더 바로 아래에 있어야 합니다.
3. GitHub Desktop 에서 **Commit to main → Push origin**.
4. github.com 의 저장소 **Settings → Pages** 에서
   Source: **Deploy from a branch** / Branch: **main** · **/(root)** → Save.
5. 1~2분 뒤 `https://<아이디>.github.io/<저장소이름>/` 에서 확인합니다.

## 폴더 안내
- `index.html`, `assets/`, `projects/`, `profile*.jpg` — 실제 웹사이트(빌드 결과물). 직접 수정하지 마세요.
- `source/` — 수정용 원본 React 프로젝트.
- `.nojekyll` — GitHub Pages 가 파일을 그대로 쓰도록 하는 설정 파일 (지우지 마세요).

## 내용을 수정한 뒤 다시 올리려면
```bash
cd source
npm install        # 처음 한 번
npm run build      # source/dist 에 새 결과물이 생김
```
`source/dist` 안의 파일들로 저장소 최상단의 `index.html`, `assets/`, `projects/`, `profile*.jpg` 를 교체한 뒤 Commit → Push 하세요.
