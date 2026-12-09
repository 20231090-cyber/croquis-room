# 그림 연습실 (croquis-room)

사진 자료를 찾아 제한 시간 동안 선으로 그리고, 끝나면 원본 위에 내 그림을 겹쳐서 돌아보는 흑백 선화 크로키 연습 웹사이트입니다.

- 유닉스시스템프로그래밍 기말 프로젝트 (2026-2)
- 배포 주소: https://20231090-cyber.github.io/croquis-room/
- 버전: v1.8

## 소개

크로키는 짧은 시간 안에 사람의 동세와 비율을 잡는 연습입니다. 혼자 연습할 때는 자료를 찾고, 크기를 맞추고, 보기 좋게 편집하고, 다 그린 뒤 비교하는 일을 매번 따로 해야 했습니다. 이 과정을 한 페이지에서 순서대로 할 수 있게 만들었습니다.

점수나 정확도 판정은 넣지 않았습니다. 크로키의 목적은 동세·비율·생략이지 사진을 똑같이 따라 그리는 것이 아니기 때문입니다.

## 해결한 문제

직접 크로키를 하면서 불편했던 점과, 이 사이트에서 해결한 방법입니다.

1. 자료 찾기가 번거롭다
   → Openverse 검색으로 사진을 찾고 썸네일을 눌러 최대 20장을 고릅니다. 내 사진은 낱장이나 폴더째로 장수 제한 없이 넣을 수 있습니다.
2. 자료와 캔버스의 크기가 달라 비교하기 어렵다
   → 자료 틀과 그리기 판을 둘 다 600×800(세로 3:4)으로 두고, 자료는 비율을 유지해서 틀에 맞춥니다.
3. 형태를 잘 보려면 흑백·대비를 따로 편집해야 한다
   → 연습 화면에서 흑백 켜기/끄기와 대비 슬라이더로 바로 조절합니다.
4. 자료 배경이 복잡하면 형태가 잘 안 보인다
   → 배경 지우기를 시도했지만 손발이 잘려서 제외했습니다(아래 "검토 후 제외한 것"). 대신 흑백·대비로 형태를 보기 쉽게 했습니다.
5. 다 그린 뒤 원본과 비교하기 어렵다
   → 시간이 끝나면 원본 위에 내 그림을 겹쳐 보여 주고, 위치·크기·회전을 맞춰 보거나 붉은 펜으로 틀린 곳을 표시할 수 있습니다.

## 기능

- 자료 고르기
  - 두 구역: 왼쪽 ONLINE SEARCH(첫 줄 붙은 두 버튼 [Openverse|Unsplash] + 검색창(오른쪽 끝 안쪽 돋보기 아이콘 버튼, 마우스를 올리면 "Search". Enter로도 검색), 둘째 줄 Access Key 입력칸·[Save]·[Remove]는 [Unsplash]를 골랐을 때나 키가 없을 때만 보임) / 가운데 세로 구분선 / 오른쪽 LOCAL FILES([My Photos]·[My Folder]를 위아래로, 사진·폴더 아이콘. 사진을 1장 이상 고르면 그 아래에 [Next]도 보임). 검색 전에는 화면 가운데, 결과가 나오면 위쪽에 두고 그 아래에 결과
  - 처음 들어오면 랜덤 검색어(ballet을 뺀 4개 중 하나)로 한 번 자동 검색해서 바로 사진이 보임 (키가 있으면 Unsplash, 없으면 Openverse). 결과 위에 "추천: dancer"처럼 작게 표시. 실패하면 안내 없이 빈 화면. New Session·Quit으로 돌아올 때는 다시 검색하지 않음
  - 🎲(Random): 검색창 옆. 크로키용 검색어 5개(dancer, ballet, contemporary dance, figure skating, gymnast) 중 하나를 골라 검색창에 넣고 바로 검색 (바로 앞 검색어는 다시 안 고름)
  - Openverse 사진 검색 (세로 사진만, 20장씩, [Load More]로 최대 240장)
  - Unsplash 사진 검색 (세로 사진만, 20장씩, [Load More]). 내 Unsplash Access Key를 넣었을 때만 쓸 수 있고, [Openverse]/[Unsplash]로 출처를 고름 (키가 있으면 Unsplash가 기본)
  - 썸네일 아래 제목·저작자·라이선스 표시, 변경 금지(nd) 라이선스는 "변경 금지" 표시. Unsplash 사진은 "Photo by 이름 on Unsplash · Unsplash License"
  - [My Photos]: 내 사진 올리기 (눌러서 파일 선택, 또는 버튼 위로 끌어다 놓기). 파일은 브라우저 밖으로 보내지 않습니다
  - [My Folder]: 폴더(하위 폴더 포함) 안의 이미지 파일만 골라서 넣음. 순서는 브라우저가 읽은 순서 그대로
  - 검색 자료는 최대 20장, 내 사진은 장수 제한 없음. 고른 순서대로 연습
  - 검색 결과가 나오면 화면을 넓게(최대 1250px) 쓰고, 썸네일은 칸 최소 180px로 화면 폭에 맞춰 열 수가 바뀜
  - 아래 막대에 "Search 3/20 · Mine 57"처럼 표시. [Expand]로 고른 목록을 여러 줄로 펼쳐서 볼 수 있음 (펼쳐도 마지막 결과와 [Load More]가 가리지 않음)
  - Shuffle(🔀, 아래 막대 [Next] 옆): 켜면 연습 순서를 섞음. 고른 목록은 그대로 (기본 꺼짐, 브라우저에 기억)
- 연습
  - 왼쪽 자료 틀, 오른쪽 그리기 판 (둘 다 600×800)
  - 위 막대: 왼쪽 진행 표시(예: 3/20)와 연습 시간 [30s] [1m] [2m] [5m]·Swap(⇄), 가운데 큰 시계, 오른쪽 아이콘 버튼과 [Quit]
    - 시작 전: Start(▶)·Skip(▶|)
    - 그리는 중·일시정지: Pause/Resume(같은 버튼에서 ❚❚ ↔ ▶)·Done(✓)·Restart(↻)
  - 일시정지: Pause를 누르면 남은 시간이 멈추고 그릴 수 없음. Resume으로 이어서
  - Done: 시간이 남아도 바로 끝내고 겹쳐 보기로
  - Restart: 판을 비우고 시계를 고른 시간으로 되돌려 같은 사진의 시작 전 상태로 (확인 창 없음)
  - 시작: 시작 전에도 그릴 수 있고, 첫 획을 긋거나 Start(▶)를 누르면 타이머가 시작됨 (먼저 하는 쪽). 첫 획은 판에 남음
  - 자료 틀 위: [Grayscale] 켜기/끄기, Contrast 100~200%, Flip(좌우반전), Rotate 90°(누를 때마다 시계 방향 90도, 돌려도 사진 전체가 틀 안에 비율대로 들어옴), Grid 아이콘. 흑백·대비·반전·회전은 변경 금지 자료에는 쓸 수 없고 저작자 줄 옆에 안내가 나옴. 장이 바뀌면 원래대로, 겹쳐 보기 원본에도 같이 적용
  - 그리기 판 위 아이콘 버튼 (마우스를 올리면 이름이 보임)
    - 펜 3종 Rough·Line·Red Pen: 같은 연필 아이콘에 실제 선 색(연회색, 검정, 빨강). 굵기 2px
    - Eraser: 고르면 옆에 크기 [S] [M] [L] (10·20·40px, 마지막 선택을 브라우저에 기억)
    - Undo와 그 옆 [Undo] 체크박스: 끄면 Undo 버튼과 Ctrl+Z가 동작하지 않음 (기본 켬, 브라우저에 기억). Clear All은 실수로 누르지 않게 오른쪽 끝에 따로
  - Swap(⇄): 자료 틀과 그리기 판(각 판 위 막대 포함)의 좌우를 바꿈. 다음 장에서도 유지, 브라우저에 기억 (겹쳐 보기는 그대로)
  - 단축키 (연습 화면에서만, 바꿀 수 없음, 버튼 위에 마우스를 올리면 보임): 1 Rough, 2 Line, 3 Red Pen, E Eraser, Ctrl+Z(Mac은 Cmd+Z) Undo, Space Start·Pause·Resume
  - 일시정지 중과 시간이 끝난 뒤에는 그릴 수 없음
  - Skip: Start를 누르기 전에만 보임. 그리기 싫은 자료는 겹쳐 보기 없이 다음 장으로 넘김
  - Grid: 3×4칸 격자(한 칸 200px)를 자료 틀과 그리기 판에 같이 표시. 비율을 맞춰 보기 쉽게 함 (기본 꺼짐)
  - 창 안쪽 높이가 900px보다 작으면 맨 위에 "Ctrl(⌘) + − 로 브라우저를 줄이면 한 화면에 들어와요"가 작게 나옴 (판 크기는 그대로)
- 겹쳐 보기
  - 위 막대: 왼쪽 진행 표시와 기록(예: "2026-12-09 18:50 · 1:24 / 2:00" = 그린 날짜·시각 · 실제로 그린 시간 / 정한 시간), 오른쪽 [Next] (마지막 장은 [Finish])·[Quit]. 양쪽 끝을 틀+패널에 맞춤
    - 실제로 그린 시간은 일시정지한 시간을 빼고, Done으로 일찍 끝내면 그때까지. 기록은 이번 연습 동안만 남음
  - 틀 오른쪽 세로 패널: 도구 줄(Move 아이콘·Red Pen(빨간 연필 아이콘)으로 마우스 역할 전환, 오른쪽 끝에 Clear Red(빨간 휴지통 아이콘)) → 구분선 → Fade Photo·Size(50~150%)·Rotate(−45°~45°) 슬라이더(이름·슬라이더·값 줄 맞춤) → 패널 너비 Reset 아이콘 → Grid 아이콘 (연습 화면과 켜짐/꺼짐이 같음) → 구분선 → [Save PNG]
  - 원본 위에 내 그림을 겹쳐 표시. Fade Photo로 사진만 흐리게, 내 그림은 드래그로 옮김
  - [Save PNG]: 내 그림만 흰 바탕 PNG(600×840)로 저장. 아래 띠에 기록과 "croquis-room"을 작게 새김. 사진과 붉은 펜 표시는 넣지 않음. 파일 이름 예: croquis-2026-12-09-1850-03.png (끝은 장 번호)
- 결과 (마지막 장 Finish나 중간 Quit 때, 그린 장이 있으면)
  - 위 막대: "이번 연습 결과 · 5장 · 총 6:40"과 "새로고침하면 사라져요", 오른쪽 [Save All]·[New Session]
  - 카드 격자 (카드 400px, 1080p에서 3열): 내 그림(240×320) + 원본 사진(120×160, 화면에만 보여 주고 합치지 않음) + "3/5 · 기록" + 저장 버튼(다운로드 아이콘) + 저작자·라이선스
  - 그리다 Quit한 장도 획이 있으면 그때까지 그린 시간으로 카드에 들어가고, 기록 끝에 "(중단)"이 붙음 (PNG 띠에도). Skip한 장은 없음
  - 카드 저장 버튼은 겹쳐 보기 [Save PNG]와 같은 형식
  - [Save All]: 그린 장 모두를 PNG 한 장으로 (croquis-sheet-2026-12-09-1850.png). 맨 위 띠에 "날짜 시각 · N장 · 총 시간"과 "croquis-room", 내 그림만 칸 240×320으로 최대 5열(4장 이하면 장 수만큼), 그림마다 아래에 "3/5 · 1:24 / 2:00"(중단이면 "(중단)"). 흰 바탕, 원본 사진은 넣지 않음. 너비 1296px, 20장이면 약 1296×1500
  - [New Session]: 자료 고르기로 (고른 목록 유지). 결과는 메모리에만 있어 새로고침하거나 새 연습을 시작하면 사라짐

## 사용법

1. 자료 고르기: 처음 들어오면 추천 검색어로 찾은 사진이 바로 보입니다. 다른 사진은 검색어(영어가 결과가 많습니다. 예: dancer, ballet)를 넣거나 🎲를 눌러 찾은 뒤 썸네일을 눌러 고릅니다. Unsplash 키를 저장했다면 검색창 왼쪽에서 [Openverse]나 [Unsplash]를 고를 수 있습니다. 오른쪽 LOCAL FILES의 [My Photos]로 내 사진을 올리거나(버튼 위로 끌어다 놓아도 됩니다) [My Folder]로 폴더째 넣어도 됩니다. 폴더를 고르면 브라우저가 "업로드하시겠습니까?"라고 묻는데, 사진은 서버로 보내지 않고 브라우저 안에서만 씁니다. 아래 막대에서 고른 자료를 확인하고 [Next]를 누릅니다.
2. 연습: 필요하면 자료 틀 위 [Grayscale]·Contrast·Flip·Rotate로 자료를 조절하고, 시간을 고른 뒤 바로 그리기 시작하면 첫 획에서 시간이 시작됩니다. Start(▶)를 눌러 시작해도 됩니다. 시간 안에 그립니다. 단축키(1·2·3·E, Ctrl+Z, Space)를 쓰면 손을 덜 움직입니다. 잠깐 멈출 땐 Pause, 다시 하려면 Restart, 일찍 끝났으면 Done을 누릅니다.
3. 겹쳐 보기: 시간이 끝나거나 Done을 누르면 넘어갑니다. 위 막대에서 그린 시각과 실제로 그린 시간을 볼 수 있습니다. 내 그림을 옮기거나 돌려서 원본과 비교하고, [Red Pen]으로 표시합니다. 남기고 싶으면 [Save PNG]로 내 그림을 내려받습니다.
4. [Next]를 누르면 다음 자료로 2~3을 반복합니다. 연습 화면에서 Start 전에 Skip을 누르면 그 자료는 그리지 않고 다음 장으로 넘어갑니다. 마지막 장에서 [Finish]를 누르거나 중간에 [Quit]을 누르면, 그린 장이 있을 때 결과 화면이 나옵니다. 여기서 [Save All]로 모든 그림을 한 장으로, 카드마다 저장 버튼으로 한 장씩 내려받고, [New Session]으로 자료 고르기 화면에 돌아갑니다. 그린 장이 없으면 바로 자료 고르기 화면으로 갑니다. 고른 목록은 그대로 남아 있습니다.

## 실행 방법

배포 주소에서 바로 쓸 수 있습니다: https://20231090-cyber.github.io/croquis-room/

로컬에서 실행할 때는 다음과 같이 합니다.

1. `git clone https://github.com/20231090-cyber/croquis-room.git`
2. VS Code로 폴더를 열고 `index.html`에서 마우스 오른쪽 버튼 → Open with Live Server
   - 자바스크립트 모듈(`type="module"`)을 쓰기 때문에 파일을 더블클릭해서 열면(file://) 동작하지 않습니다.
3. 자료 검색은 인터넷 연결이 필요합니다.

### Unsplash 검색 쓰기 (선택)

키가 없어도 Openverse로 검색할 수 있습니다. Unsplash 사진도 쓰려면 각자 키를 받아서 넣어야 합니다.

1. https://unsplash.com/developers 에서 가입하고 앱을 만들어 Access Key를 받습니다. (Secret Key는 쓰지 않습니다)
2. 자료 고르기 화면의 "Unsplash Access Key" 칸에 붙여 넣고 [Save]를 누릅니다. "Key saved"가 보이면 됩니다.
3. 키는 이 브라우저의 localStorage에만 저장됩니다. [Remove]를 누르면 지워집니다.

키를 코드나 저장소에 넣지 않은 이유: 이 저장소와 배포 페이지는 누구나 소스를 볼 수 있어서, 키를 넣으면 다른 사람이 내 요청 한도를 쓰거나 키가 차단될 수 있습니다. 그래서 쓰는 사람이 자기 키를 자기 브라우저에만 넣게 했습니다.

처음 받은 키(Demo)는 시간당 요청 50번까지입니다. 검색 한 쪽과, Unsplash 사진을 고를 때 하는 다운로드 집계 한 번이 각각 요청 1번입니다. 한도를 넘으면 안내 문구가 나오고, 그동안 Openverse로 검색하면 됩니다.

## 파일 구성

| 파일 | 하는 일 |
| --- | --- |
| `index.html` | 화면 뼈대 (자료 고르기, 연습, 겹쳐 보기) |
| `css/style.css` | 화면 꾸미기 |
| `js/main.js` | 화면 흐름과 버튼 연결 |
| `js/materials.js` | 자료 고르기: 검색 결과, 내 사진 올리기, 폴더 넣기, 고른 목록 |
| `js/openverse.js` | Openverse 검색 요청 |
| `js/unsplash.js` | Unsplash 검색 요청, 다운로드 집계, 키 저장 (localStorage) |
| `js/adjust.js` | 흑백·대비 (CSS filter), 좌우반전·90도 회전 (CSS transform) |
| `js/drawing.js` | 그리기 판: 펜 3종, 지우개(S·M·L), 되돌리기, 잠금 |
| `js/timer.js` | 연습 시간 타이머 (일시정지·이어하기) |
| `js/record.js` | 장마다 기록: 그린 날짜·시각, 실제로 그린 시간 |
| `js/session.js` | 연속 연습: 자료 순서(섞기)와 진행 표시 |
| `js/overlay.js` | 겹쳐 보기: 이동·크기·회전, 사진 흐리게, 붉은 펜 |
| `js/save.js` | 내 그림 PNG 저장 (아래 띠에 기록) |
| `js/results.js` | 결과 화면: 그린 장 카드, 개별 저장, Save All |
| `js/grid.js` | 그리드: 3×4칸 격자 (SVG) |
| `lib/atrament/` | Atrament 5.1.0 원본 파일과 라이선스 (고치지 않음) |
| `CHANGELOG.md` | 버전별 변경 기록 |
| `CLAUDE.md` | Claude Code 작업 규칙과 정한 값 |

## 레퍼런스와 라이선스

| 레퍼런스 | 쓴 곳 | 라이선스 |
| --- | --- | --- |
| [Atrament](https://github.com/jakubfiala/atrament) 5.1.0 | 그리기 판과 겹쳐 보기의 붉은 펜 (선 그리기, 지우개, 그리기 막기) | MIT (Copyright 2024 Jakub Fiala) |
| [Openverse](https://github.com/WordPress/openverse) API | 자료 사진 검색 `GET https://api.openverse.org/v1/images/` | 코드 MIT (Copyright 2021 Openverse), 이미지는 사진마다 다름 |
| [Unsplash API](https://unsplash.com/documentation) | 자료 사진 검색 `GET https://api.unsplash.com/search/photos` (키는 각자) | [API 이용약관](https://unsplash.com/api-terms) 준수, 사진은 [Unsplash License](https://unsplash.com/license) |
| [Tabler Icons](https://github.com/tabler/tabler-icons) 3.56.0 | 아이콘 버튼 21개: 그리기 도구 (pencil, eraser, arrow-back-up, trash), 자료 고르기 (photo, folder, search), 연습·겹쳐 보기 (player-play, player-pause, refresh, player-skip-forward, check, grid-4x4, arrows-move, restore, arrows-left-right, download, flip-horizontal, rotate-rectangle), 검색·목록 (dice-5, arrows-shuffle) | MIT (Copyright (c) 2020-2026 Paweł Kuna) |
| [SpeedSketch](https://github.com/AvaLovelace1/speed-sketch) | 그리드. `src/lib/components/Gridlines.svelte`의 SVG 격자 방식을 바닐라 JS로 옮김 | MIT (Copyright (c) 2025 Ava Pun) |

- Atrament는 `lib/atrament/`에 원본 `dist/esm/index.js`를 고치지 않고 복사했고, 라이선스 파일을 함께 두었습니다. 코드에서 Atrament를 쓴 부분은 주석에 `[레퍼런스]`로 표시했습니다.
- Tabler Icons는 CDN을 쓰지 않고, 필요한 아이콘 21개의 SVG 경로만 `index.html`에 그대로 넣었습니다. 넣은 곳에 `[레퍼런스]` 주석과 저작권을 적었습니다.
- SpeedSketch는 Svelte로 만든 프로그램이라 파일을 복사하지 않고, 격자를 그리는 방식(칸 수로 잡은 SVG 좌표, 선 굵기 유지)만 `js/grid.js`에 옮겼습니다. 그 부분은 주석에 `[레퍼런스]`와 저작권을 적었습니다.
- Openverse로 찾은 사진은 CC 라이선스나 퍼블릭 도메인이고 사진마다 조건이 다릅니다. 그래서 썸네일과 연습 화면에 제목·저작자·라이선스(링크)를 표시했습니다.
- Unsplash는 [API 가이드라인](https://help.unsplash.com/en/articles/2511245-unsplash-api-guidelines)을 따랐습니다.
  - [핫링크](https://help.unsplash.com/en/articles/2511271-guideline-hotlinking-images): API가 준 사진 주소(`urls.small`, `urls.regular`)를 고치지 않고 그대로 씁니다. 사진을 내려받아 저장하지 않습니다.
  - [다운로드 집계](https://help.unsplash.com/en/articles/2511258-guideline-triggering-a-download): 사진을 연습 자료로 고를 때 `links.download_location`을 한 번 호출합니다.
  - [저작자 표시](https://help.unsplash.com/en/articles/2511315-guideline-attribution): "Photo by 이름 on Unsplash". 이름은 작가 프로필, Unsplash는 unsplash.com으로 연결하고 둘 다 `?utm_source=croquis-room&utm_medium=referral`을 붙였습니다.
  - Unsplash License는 변경을 막지 않아서 흑백·대비를 쓸 수 있습니다.
- 변경 금지(by-nd, by-nc-nd) 사진은 흑백·대비·반전·회전을 막았습니다. 겹쳐 보기는 원본을 바꾸지 않고 위에 층을 얹는 방식이라 모든 사진에 허용했습니다.
- 흑백·대비는 CSS filter, 반전·회전은 CSS transform으로 했습니다. 다른 사이트의 이미지를 캔버스에서 픽셀 단위로 읽으면 CORS 때문에 막힐 수 있기 때문입니다.

## 검토 후 제외한 것

- MediaPipe Image Segmenter (Apache-2.0): 배경 지우기용으로 공식 데모를 실행해 봤습니다. 사람 전신 사진에서 Selfie Segmenter와 DeepLab V3 모두 들어 올린 손·발을 배경으로 처리했습니다. 크로키는 팔다리의 방향을 보는 연습이라 손발이 잘린 자료는 형태를 틀리게 보여 주므로 제외했습니다.
- Openverse 미술관 출처 (Met, Cleveland, Brooklyn, Smithsonian 등): 저작권 걱정이 적은 CC0 자료라 시험해 봤습니다(figure study, standing figure, dancer, sculpture). 결과가 유물·조각상·스케치북 묶음이 대부분이라 크로키 자료로 맞지 않아 제외하고, 검색 조건을 사진+세로로 고정했습니다.
- imgly background-removal-js: 배경 지우기 라이브러리지만 AGPL이라 이 프로젝트 전체를 같은 라이선스로 공개해야 해서 쓰지 않았습니다.

## AI 사용

코드 초안 작성에 Claude Code를 활용했고, 모든 코드는 직접 테스트·수정했다.

## 기술 스택

HTML / CSS / JavaScript, GitHub Pages

버전별 변경 내용은 [CHANGELOG.md](CHANGELOG.md)에 있습니다.
