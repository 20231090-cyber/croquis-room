# 그림 연습실 (croquis-room)

사진을 고르고, 시간 안에 선으로 그리고, 원본과 겹쳐 보는 흑백 선화 크로키 연습 웹사이트.

## 1. 프로젝트 개요

- 크로키 자료 찾기 → 시간 재며 그리기 → 원본과 비교하기를 한 페이지에서 순서대로 하도록 만듦
- 점수·정확도 판정은 넣지 않음 (크로키는 동세·비율·생략을 보는 연습이라서)
- 배포 주소: https://20231090-cyber.github.io/croquis-room/ (유닉스시스템프로그래밍 기말 프로젝트, 2026-2)

## 2. 주요 기능

**1) 자료 고르기**
- Openverse·Unsplash에서 세로 사진 검색. 처음 열면 추천 검색어로 한 번 자동 검색, 🎲로 랜덤 검색어
- 썸네일 아래 제목·저작자·라이선스 표시, 변경 금지(nd) 자료는 "변경 금지" 배지
- Openverse 결과는 제목·태그에 금지어(sexy, nude, bikini 등 24개)가 있으면 빼고 보여 줌
- [My Photos]·[My Folder]로 내 사진을 낱장이나 폴더째 추가 (서버로 보내지 않음)
- 검색 자료는 최대 20장, 내 사진은 제한 없음. Shuffle을 켜면 연습 순서를 섞음

**2) 연습**
- 왼쪽 자료 틀, 오른쪽 그리기 판 (둘 다 600×800, 자료는 비율 유지)
- 30초·1분·2분·5분. 첫 획이나 ▶로 시작, 일시정지·Done·Restart·Skip
- 펜 3종(러프·선화·붉은 펜), 지우개 S·M·L, Undo(켜기/끄기), 단축키 1·2·3·E·Ctrl+Z·Space
- 자료 흑백·대비·좌우반전·90도 회전, 3×4 격자, 자료와 판 좌우 바꾸기(Swap)

**3) 겹쳐 보기**
- 시간이 끝나거나 Done을 누르면 원본 위에 내 그림을 겹쳐 보여 줌
- 사진 흐리게, 내 그림 이동·크기·회전, 붉은 펜으로 틀린 곳 표시
- 그린 날짜·시각과 실제로 그린 시간 표시, [Save PNG]로 내 그림 저장

**4) 결과**
- 마지막 장 [Finish]나 중간 [Quit] 때, 그린 장을 카드로 모아 보여 줌 (원본 작게 같이)
- 카드마다 저장, [Save All]은 모든 그림을 PNG 한 장으로
- 기록은 메모리에만 있어서 새로고침하면 사라짐

**5) 튜토리얼**
- 각 화면에 처음 들어가면 설명할 버튼만 밝게 남기고 번호·짧은 설명·화살표로 사용법을 보여 줌. 화면마다 [?]로 다시 보기
- 자료 고르기 튜토리얼 아래에 주의사항 3가지, [?]로 연 튜토리얼에서 주의사항 전체 보기. 창 폭이 900px보다 좁으면 PC 이용 안내 띠

## 3. 프로젝트 구조

- `index.html` — 화면 뼈대 (자료 고르기, 연습, 겹쳐 보기, 결과)
- `css/style.css` — 화면 꾸미기
- `js/main.js` — 화면 흐름, 버튼·단축키 연결
- `js/materials.js` — 검색 결과, 내 사진·폴더, 고른 목록, 랜덤 검색어
- `js/openverse.js` — Openverse 검색 요청
- `js/unsplash.js` — Unsplash 검색 요청, 다운로드 집계, 키 저장
- `js/adjust.js` — 흑백·대비(CSS filter), 반전·회전(CSS transform)
- `js/drawing.js` — 그리기 판: 펜, 지우개, 되돌리기, 잠금
- `js/timer.js` — 타이머 (일시정지·이어하기)
- `js/session.js` — 연속 연습 순서와 진행 표시
- `js/record.js` — 장마다 기록 (그린 시각, 그린 시간)
- `js/overlay.js` — 겹쳐 보기: 이동·크기·회전, 사진 흐리게, 붉은 펜
- `js/results.js` — 결과 화면 카드
- `js/save.js` — PNG 저장 (한 장, 모아 찍기)
- `js/grid.js` — 3×4 격자 (SVG)
- `js/tutorial.js` — 튜토리얼 (반투명 레이어에 구멍, 라이브러리 없이)
- `lib/atrament/` — Atrament 원본 파일과 라이선스 (수정하지 않음)
- `assets/` — 로고, 파비콘
- `CHANGELOG.md` — 버전별 변경 내역 / `CLAUDE.md` — Claude Code 작업 규칙

## 4. 실행 방법

- 배포 주소에서 바로 사용: https://20231090-cyber.github.io/croquis-room/
- 로컬: `git clone https://github.com/20231090-cyber/croquis-room.git` → VS Code에서 `index.html`을 Live Server로 열기
- Unsplash(선택): [unsplash.com/developers](https://unsplash.com/developers)에서 Access Key를 받아 자료 고르기 화면에 넣고 [Save] (받는 법은 입력칸 옆 [?]). 키는 내 브라우저 localStorage에만 저장 (공개 저장소라 코드에 넣지 않음). 키가 없으면 Openverse만 사용

## 5. 참고 오픈소스와 개선점

**[참고]**
- [Atrament](https://github.com/jakubfiala/atrament) 5.1.0 — 그리기 판, 붉은 펜
- [Openverse API](https://github.com/WordPress/openverse) — 사진 검색
- [Unsplash API](https://unsplash.com/documentation) — 사진 검색 ([가이드라인](https://help.unsplash.com/en/articles/2511245-unsplash-api-guidelines)에 맞춰 핫링크·다운로드 집계·저작자 표시)
- [SpeedSketch](https://github.com/AvaLovelace1/speed-sketch) — 격자 그리는 방식 (`Gridlines.svelte`)
- [Tabler Icons](https://github.com/tabler/tabler-icons) 3.56.0 — 아이콘 22개 (SVG 경로만 `index.html`에 넣음)

**[개선점]**
- Atrament에 러프 펜(옅게 겹쳐 그리는 연필), 지우개 크기, 일시정지 중 그리기 잠금을 더함
- 검색 API 두 개를 한 검색창에서 쓰고, 라이선스 표시와 변경 금지 자료 보호를 넣음
- SpeedSketch의 Svelte 격자를 바닐라 JS로 옮겨 자료 틀·판·겹쳐 보기 세 곳에 같은 격자로 씀
- 그리고 끝나는 데서 그치지 않고, 원본 겹쳐 보기와 그린 시간 기록, 결과 모아 보기·저장까지 이어지게 함
- 내 사진·폴더를 서버 없이 브라우저 안에서만 쓰고, 흑백·대비·회전은 CSS로 처리해 CORS 문제를 피함

## 6. 트러블슈팅

- 파일을 더블클릭해 열면(file://) 동작 안 함: ES 모듈이라 Live Server 같은 서버로 열어야 함
- 연습 화면 아래가 잘림: 창 높이가 900px보다 작으면 Ctrl(⌘) + − 로 브라우저를 줄이면 한 화면에 들어옴
- [My Folder]에서 "업로드하시겠습니까?" 창이 뜸: 브라우저 기본 확인 창이고, 실제로는 서버로 보내지 않음

## 7. 주의사항

1. 사진은 공개 이미지 검색 결과입니다. 거르기를 하고 있지만 의도하지 않은 사진이나 보기 불편할 수 있는 사진(벌레 등)이 섞일 수 있습니다.
2. 사진의 저작권은 각 저작자에게 있으며 연습 참고용으로만 씁니다. 저장 PNG에는 내 그림만 들어가며, 사진을 따로 쓰려면 표시된 라이선스를 확인하십시오.
3. 내 사진과 폴더는 서버로 보내지 않고 브라우저 안에서만 씁니다. 폴더를 고를 때 나오는 "업로드" 창은 브라우저 문구일 뿐입니다.
4. 연습 결과와 기록은 새로고침하면 사라집니다. 남기려면 Save로 저장하십시오.
5. Unsplash 키는 이 브라우저에만 저장됩니다. 공용 PC에서는 Remove를 누르십시오. 시간당 요청 한도가 있습니다.
6. 검색어는 Openverse·Unsplash 서버로 전송되며, 서비스 상태에 따라 검색이 되지 않을 수 있습니다.
7. PC 화면(1080p 이상) 기준입니다. 화면이 작으면 Ctrl(⌘) + − 로 줄이십시오. 휴대폰은 지원하지 않습니다.

## 8. 라이선스·AI 사용

- Atrament: MIT (Copyright 2024 Jakub Fiala)
- Openverse: 코드 MIT, 사진은 사진마다 CC 라이선스·퍼블릭 도메인 (화면에 저작자·라이선스 표시)
- Unsplash: [API 이용약관](https://unsplash.com/api-terms) 준수, 사진은 [Unsplash License](https://unsplash.com/license)
- Tabler Icons: MIT (Copyright (c) 2020-2026 Paweł Kuna)
- SpeedSketch: MIT (Copyright (c) 2025 Ava Pun)
- 로고는 직접 그림
- AI 사용: 코드 초안 작성과 로고의 이진화·벡터(SVG) 변환에 Claude(Claude Code)를 사용했고, 코드는 직접 테스트·수정함

자세한 변경 내역은 [CHANGELOG.md](CHANGELOG.md) 참고.
