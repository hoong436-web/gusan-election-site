# 구산시 선거관리위원회 2026 가상 홈페이지
- `index.html`: 메인
- `candidates.html`, `candidate-*.html`: 후보자 및 개별 프로필
- `parties.html`: 정당별 강령·정책
- `news.html`, `article-*.html`: 뉴스 목록과 개별 기사
- `election.html`: 선거 일정·투표 안내
- `board.html`: 익명게시판(읽기 및 하트 반응)
- `archive.html`: 버튼으로 펼쳐보는 세계관 기록 열람실
- `assets/`: 기존 제작 이미지와 로고

GitHub Pages: 저장소 루트에 HTML 파일과 assets 폴더를 그대로 올리고 Settings → Pages에서 main 브랜치의 /(root)를 배포 대상으로 지정합니다.

기능상 주의:
- 익명게시판 하트는 브라우저 localStorage에 저장되는 데모 반응이며 방문자 전체에 공유되는 서버 집계가 아닙니다.
- 기록 열람실 버튼은 서사 연출입니다. 정적 GitHub Pages에서는 실질적인 비밀번호 기반 접근통제가 제공되지 않습니다.
- 도시·후보자·정당·뉴스·문서는 모두 창작 세계관이며 실제 선거·기관·인물·보도와 무관합니다.
- 페이지는 모바일 화면을 고려해 반응형으로 구성했습니다.
