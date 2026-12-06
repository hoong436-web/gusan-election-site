# 구산시 선거관리위원회 가상 홈페이지

2026년 가상 도시 구산시를 배경으로 한 정적 멀티페이지 웹사이트입니다. 실제 선거관리기관·정당·후보자·선거와 무관한 창작 세계관 자료입니다.

## 배포
GitHub 저장소 루트에 이 폴더의 파일 전체를 업로드하고 Settings → Pages → Deploy from a branch → `main` / `/ (root)`를 선택합니다.

## 주요 페이지
- `index.html`: 메인
- `candidates.html`, `candidate-jeong.html`, `candidate-yoon.html`, `candidate-kang.html`: 후보자 및 공약
- `parties.html`: 정당별 강령·연혁
- `news.html`, `article-*.html`: 기사 목록·기사 전문
- `election.html`: 선거 개요·일정·투표 안내
- `board.html`: 읽기 전용 익명 게시판 및 브라우저별 하트 반응
- `archive.html`: 정이경 및 10년 전 사건 관련 비공개 기록 연출

하트 반응은 브라우저 localStorage에만 저장되며 전체 방문자 간 공유되지는 않습니다. 게시판 글쓰기·댓글 및 서버 데이터베이스는 포함하지 않습니다.
