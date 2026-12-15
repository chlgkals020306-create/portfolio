# Hamin Portfolio — GitHub Pages 배포용

## 업로드 방법
1. ZIP 압축을 풉니다.
2. `hamin-desktop` 폴더 **안에 있는 파일과 폴더 전체**를 GitHub 저장소 최상위(root)에 업로드합니다. `hamin-desktop` 폴더 자체를 한 단계 더 넣지 마세요.
3. GitHub 저장소의 Settings → Pages → Build and deployment → Source를 **GitHub Actions**로 설정합니다.
4. `main` 또는 `master` 브랜치에 Push하면 Actions가 자동으로 `npm ci`와 `npm run build`를 실행하고 `dist`를 배포합니다.
5. 저장소의 Actions 탭에서 Deploy Portfolio 작업이 초록색 체크로 끝나면 Pages 주소로 접속합니다.

## 로컬 실행 (선택)
프로젝트 루트에서 `npm ci` 후 `npm run dev`를 실행합니다.
