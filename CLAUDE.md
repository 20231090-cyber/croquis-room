# 그림 연습실 (croquis-room) — Claude Code 작업 규칙

유닉스시스템프로그래밍 기말 프로젝트. 흑백 선화 크로키 연습 웹사이트 (HTML/CSS/JavaScript, GitHub Pages).
제출: 2026-12-10(목) 오후 2시, LMS에 보고서 + 시연 동영상.

## 진행 규칙
- 아래 "개발 단계" 순서대로 한 번에 한 단계만 진행하고, 끝나면 멈춰서 사용자 확인을 받는다.
- 이 문서에 없는 기능이나 숫자는 넣지 말고 먼저 물어본다.
- 사용자가 보고서에서 직접 설명할 수 있도록 짧고 단순한 코드를 우선한다.
- 단계가 끝나면 "무엇을, 왜 이렇게 만들었는지" 설명 메모를 준다 (보고서용).
- 코드 주석은 한국어. 레퍼런스를 쓴 부분은 주석에 `[레퍼런스]`로 표시한다.
- 주석은 짧고 간단한 말로 쓴다.
- 테스트로 오류가 없음을 확인한 뒤에만 커밋한다.
- 커밋은 사용자가 직접 한다. 커밋 메시지에 Co-Authored-By 줄을 넣지 않는다.
- push는 사용자가 하라고 할 때만 한다.
- 단계마다 CHANGELOG.md에 바뀐 점을 적는다.

## Git 규칙
- 버전마다 브랜치: `git switch -c v0.X-이름` → 작업·테스트·커밋 → `git switch main` → `git merge` → `git branch -d`
- 커밋하지 않은 변경이 있을 때 이미 있는 다른 브랜치로 옮기지 않는다 (git switch -c로 새 브랜치를 만들 때는 변경이 그대로 따라오므로 괜찮다)
- push한 커밋에 `--amend` 금지.
- GitHub: https://github.com/20231090-cyber/croquis-room (main 브랜치를 GitHub Pages로 배포 예정)

## 레퍼런스 (이것만 쓴다)
- Atrament 5.1.0 (MIT): 그리기 판. `lib/atrament/`에 원본 `dist/esm/index.js`를 고치지 않고 복사해 둠. 수정 금지
- Openverse API (코드 MIT, 이미지는 각각 CC·퍼블릭 도메인): `GET https://api.openverse.org/v1/images/?q=검색어`
  - 키 없이 요청. 한 번에 최대 20장, 검색어당 최대 240장. 한도 분당 100번·하루 1000번. CORS 허용
  - 결과마다 title, url, thumbnail, creator, license, license_url, attribution 있음 → 화면에 저작자·라이선스 표시
- SpeedSketch (MIT, Copyright (c) 2025 Ava Pun, https://github.com/AvaLovelace1/speed-sketch): 격자. 12/9 추가
  - `src/lib/components/Gridlines.svelte`의 SVG 격자 방식만 `js/grid.js`에 바닐라 JS로 옮김 (파일 복사 아님). 원본 클론: `C:\Unix_Project\references\speed-sketch`
- Unsplash API (https://unsplash.com/documentation, API 이용약관 https://unsplash.com/api-terms, 사진은 Unsplash License): 자료 검색. v1.3 추가
  - `GET https://api.unsplash.com/search/photos?query=검색어&orientation=portrait&per_page=20&page=N`, 헤더 `Authorization: Client-ID 키`. CORS 허용
  - 가이드라인 https://help.unsplash.com/en/articles/2511245-unsplash-api-guidelines 를 지킨다: 핫링크(urls 그대로, ixid 등 유지, 다운로드·저장 안 함), 고를 때 links.download_location 한 번 호출, "Photo by 이름 on Unsplash"(둘 다 링크, `?utm_source=croquis-room&utm_medium=referral`)
  - API 키는 코드·저장소에 절대 넣지 않는다 (공개 저장소·배포 페이지는 누구나 소스를 볼 수 있어서 남이 한도를 쓰거나 키가 차단될 수 있음). 쓰는 사람이 화면에서 넣고 localStorage에만 저장
- Tabler Icons 3.56.0 (MIT, Copyright (c) 2020-2026 Paweł Kuna, https://github.com/tabler/tabler-icons): 아이콘 버튼. v1.4 추가, v1.6에 8개, v1.7에 2개, v1.8에 4개, v1.9에 1개, v1.9.1에 1개 더
  - 그리기 판 위, 연습 위 막대(Start·Skip·Pause/Resume·Done·Restart·Swap), 자료 틀 위·겹쳐 보기 패널(Flip, Rotate 90°, Grid, Move, Reset, Red Pen·Clear Red, Save PNG), 겹쳐 보기 위 막대 Redraw, 자료 고르기([My Photos]·[My Folder]·검색·Random 버튼, 아래 막대 Shuffle), 세 화면의 [?](Help)·Unsplash 키 입력칸 옆 [?](Key Help)에 씀. outline 아이콘 pencil, eraser, arrow-back-up, trash, photo, folder, search, player-play, player-pause, refresh, player-skip-forward, check, grid-4x4, arrows-move, restore, arrows-left-right, download, dice-5, arrows-shuffle, flip-horizontal, rotate-rectangle, help-circle, repeat 23개의 SVG 경로만 `index.html`에 `<symbol>`로 직접 넣음 (CDN 안 씀). 원본: `C:\Unix_Project\references\tabler-icons`
- 제외: MediaPipe(전신 사진에서 손발이 잘림, 12/3 결정), imgly 배경 제거(AGPL), intro.js(AGPL, 튜토리얼은 직접 만듦), DoodleNet·ml5.js, Excalidraw

## 정해진 값
- 판(캔버스)과 자료 틀: 600×800 (세로형 3:4). 자료는 비율을 유지해 같은 틀에 맞춘다
- 펜 3종, 굵기 모두 2px (Atrament 기본값, 필압·속도 굵기 변화 켬)
  - 러프: 검정 10% 진하기 (rough 판에 검정으로 그리고 획이 끝나면 main 판에 globalAlpha 0.1로 옮김. 값은 `js/drawing.js`의 `ROUGH_ALPHA` 한 곳에서 정함, 12/7에 0.5→0.1)
  - 선화: `#000000` / 붉은 펜(제스처·오답 표시): `#FF0000`
- 지우개 S·M·L 10·20·40px (v1.7), 되돌리기, 전체 지우기
- 연습 시간: 30초 / 1분 / 2분 / 5분. 일시정지 중·시간 종료 후 그리기 잠금 (시작 전에는 그릴 수 있음, 첫 획에 시작)
- 연속 연습: 검색 자료는 최대 20장, 내 사진(낱장·폴더)은 장수 제한 없음 (12/9 결정, v1.2). 한 장이 끝나면 [Next]로 넘어가고, [Quit]으로 언제든 끝냄. 진행 표시(예: 3/20)
- 자료 라이선스 (12/7 결정)
  - Openverse 결과는 nd(by-nd, by-nc-nd)도 모두 받는다
  - nd 이미지는 썸네일에 "변경 금지" 표시를 붙여 고르기 전에 알리고, 흑백 전환·대비·좌우반전·회전을 쓸 수 없게 한다 (반전·회전은 v1.8)
  - 내 사진은 항상 허용 (흑백·대비·반전·회전 모두 사용 가능)
  - 겹쳐 보기는 모든 이미지에 허용
- 검색 조건 (12/7 결정): 항상 `category=photograph&aspect_ratio=tall` (사진+세로). 자료 종류 선택 없음
  - 미술관 출처를 시험했지만(figure study, standing figure, dancer, sculpture) 유물·조각상·스케치 묶음이 대부분이라 제외, 검색 조건은 사진+세로로 고정
  - Openverse 금지어 거르기 (v1.9, 사용자 피드백: 선정적인 사진): mature·unstable__include_sensitive_results는 보내지 않음(기본값 false = 민감한 결과 제외). `js/openverse.js`의 `BLOCKED_WORDS` 24개(sexy, lingerie, nude, naked, nudity, bikini, boudoir, fetish, pinup, pin-up, glamour, swimsuit, swimwear, underwear, panties, erotic, sensual, seductive, leggy, topless, busty, cleavage, thong, stripper)가 제목·태그 이름(소문자, 단어 일부 포함)에 있으면 그 결과는 보여 주지 않음. 신체 부위(legs, feet 등)·평범한 말 안에 숨는 말(bra, strip, bare)·burlesque는 넣지 않음. 걸러진 만큼 결과가 줄어도 됨. Unsplash는 거르지 않음. 사진 자체는 판별 못 함
- 썸네일을 불러오지 못한 카드는 검색 결과 목록에서 뺀다
- 흑백·대비 방법: CSS filter (12/7 결정, 다른 사이트 이미지의 픽셀 읽기가 CORS로 막힐 수 있어서)
- 흑백·대비 위치: 다듬기 화면 대신 연습 화면에 넣음 (12/9 결정). v1.4부터 자료 틀 바로 위 작은 막대
  - [Grayscale] 켜기/끄기 버튼, 기본 켜짐
  - Contrast 슬라이더 100%~200%, 기본 100%, 단계 10% (12/9: 대비를 낮출 일은 없어서 50%~200%에서 바꿈)
  - nd 자료면 흑백·대비·반전·회전을 모두 막고 "변경 금지 자료라 흑백·대비·반전·회전을 쓸 수 없습니다"를 저작자 줄 옆에 표시 (v1.8에 문장 바꿈)
- 좌우반전·90도 회전 (v1.8, 피드백 14·15)
  - 자료 틀 위 막대 오른쪽 [Flip](flip-horizontal)·[Rotate 90°](rotate-rectangle), 그 뒤 [Grid]. 켜지면 눌린 모양(회전은 0°가 아닐 때)
  - 사진 `<img>`에만 CSS transform (`scaleX(-1) rotate(N deg)`, 반전은 화면 기준 좌우). 누를 때마다 시계 방향 90°
  - 90°·270°는 이미지 상자를 798×598로 바꿔(`.sideways`, left −100·top 100) 틀 안쪽 598×798 가운데에서 돌림 → 비율 유지, 틀 안에 딱 맞음. 상하반전으로 대신하지 않음
  - 겹쳐 보기 원본도 같은 상태 (`applyView()` 같이 씀). 장이 바뀌면 원래대로, Restart는 그대로. 결과 카드 원본은 원본 그대로
  - Tabler `flip-vertical`은 위아래 뒤집기 그림이라 좌우반전에는 `flip-horizontal`을 씀
- 화면 배치·라벨 (v1.4 결정)
  - 버튼·짧은 라벨은 영어, 안내·오류·튜토리얼 문장과 저작자 표시, "변경 금지" 배지는 한국어. 문장은 "~습니다/~니다"(명령은 "~하십시오"), 버튼 이름·짧은 명사형 설명은 그대로 (v1.9)
  - 아이콘 버튼 (v1.6, Tabler Icons, title·aria-label에 영어 이름): Start=player-play, Pause/Resume=player-pause↔player-play(한 버튼에서 아이콘·이름만 바뀜), Done=check, Restart=refresh, Skip=player-skip-forward, Grid(두 곳)=grid-4x4, Move=arrows-move, Reset=restore, Swap=arrows-left-right(v1.7), Save PNG=download+글자(v1.7), Random=dice-5·Shuffle=arrows-shuffle·Flip=flip-horizontal·Rotate 90°=rotate-rectangle(v1.8), Redraw=repeat+글자(v1.9.1). 글자로 남김: Next/Finish, Quit, 시간 버튼, Grayscale, 출처 버튼, My Photos/My Folder, Save/Remove, Expand, 슬라이더 이름
  - 연습: 위 막대(왼쪽 진행·30s/1m/2m/5m·Swap, 가운데 큰 시계 32px 굵게, 오른쪽 상태별 버튼(시작 전 [Start]·[Skip], 그리는 중·일시정지 [Pause/Resume]·[Done]·[Restart]) + [Quit] 맨 오른쪽, 위 막대 버튼 높이 35px, 양쪽 끝을 두 틀 바깥 끝에 맞춤) + 자료 틀 위([Grayscale], Contrast, 오른쪽에 [Flip]·[Rotate 90°]·[Grid]) + 그리기 판 위(아이콘 버튼). 두 작은 막대 높이 32px로 같게 해서 두 틀 위쪽을 맞춤. 1080p(북마크 막대 있음, 안쪽 913px)에서 틀 아래·저작자 줄까지 스크롤 없이 보이게 위 막대 위아래 여백 4px, 틀과 막대·저작자 줄 사이 4px
  - 그리기 판 위 아이콘 버튼: Rough·Line·Red Pen(같은 pencil 아이콘에 선 색: 연회색 #aaa, 검정, 빨강), Eraser, Undo는 왼쪽, Clear All은 오른쪽 끝에 따로 (v1.5). v1.7: Eraser 뒤에 [S][M][L](지우개일 때만 보이고 자리는 늘 비워 둠), Undo 뒤에 [Undo] 체크박스. 버튼 높이 30px로 통일. title·aria-label에 영어 이름. 고른 도구는 밝은 바탕 + 검은 테두리
  - 겹쳐 보기: 위 막대(왼쪽 진행, 오른쪽 [Redraw](v1.9.1)·[Next]/[Finish]·[Quit], 양쪽 끝을 틀+패널 924px에 맞춤) + 틀 오른쪽 세로 패널 300px(위쪽을 틀 위쪽과 맞춤, 틀+패널은 화면 가운데). 패널 순서: 도구 줄(Move·Red Pen 왼쪽, Clear Red 오른쪽 끝, 높이 32px) → 구분선 → Fade Photo, Size, Rotate 한 줄에 하나씩(이름 90px·슬라이더·값 오른쪽 정렬) → 패널 너비 Reset → Grid (v1.5) → 구분선 → 패널 너비 [Save PNG] (v1.7). Red Pen·Clear Red는 빨간 pencil·trash 아이콘, Move·Reset·Grid도 아이콘 (v1.6). 위 막대 왼쪽 진행 표시 옆에 기록(회색 13px)
  - 자료 고르기: 두 구역. 왼쪽 "ONLINE SEARCH" 첫 줄 붙은 두 버튼 [Openverse|Unsplash](고른 쪽 표시) + 검색창("검색어 입력 (예: dancer, pose)", 오른쪽 끝 안쪽에 테두리 없는 돋보기 아이콘 버튼, title·aria-label "Search", 테두리는 검색창과 한 덩어리. Enter로도 검색) + 검색창 오른쪽 [Random](dice-5, v1.8), 둘째 줄 Access Key 입력칸 + [?](help-circle, title "Key Help", v1.9) + [Save]/[Remove]·"Key saved"([Unsplash]를 골랐을 때나 키가 없어 [Unsplash]가 막혔을 때만 보임). 가운데 세로 구분선. 오른쪽 "LOCAL FILES" [My Photos](title로 끌어다 놓기 안내)·[My Folder]를 위아래로, 점선 테두리, 앞에 photo·folder 아이콘. 그 아래 [Next](id go-top, 사진을 1장 이상 골랐을 때만 보임, 아래 막대 [Next]와 같은 함수 startPractice, v1.5). 검색 결과가 없으면 두 구역 묶음이 화면 가운데, 있으면 위쪽 (CSS `:has()`). 결과 위 "추천: 검색어"(회색 13px, 자동 검색 때만, v1.8). [Load More], 막대 "Search 3/20 · Mine 57", [Expand]/[Collapse], [Shuffle](v1.8), [Next]
- 연속 연습 흐름 (12/9 결정)
  - 진행 표시는 "현재/고른 장수" (5장이면 1/5). 시작할 때 고른 목록을 복사해서 씀
  - 시간이 끝나면 바로 겹쳐 보기로. [Next]를 누르면 다음 장, 타이머는 [Start]를 누르거나 첫 획을 그으면 시작 (먼저 하는 쪽)
  - 마지막 장에서는 [Next]가 [Finish]. [Quit]·[Finish] → 그린 장이 있으면 결과 화면, 없으면 자료 고르기 화면 (고른 목록 유지, v1.7). 중단 확인 창 없음
  - 연습 시간과 흑백·대비는 장마다 바꿀 수 있음 (새 장마다 흑백·대비는 기본값)
  - [Skip] (v1.2): [Start] 옆, 시작 전에만 보임. 겹쳐 보기 없이 다음 장, 마지막 장이면 끝내기와 같음. 건너뛴 사진은 목록에서 빼지 않음
  - [Redraw] (v1.9.1): 겹쳐 보기 위 막대 [Next] 왼쪽 (repeat 아이콘 + 글자, title "Redraw (R)"), 단축키 R(겹쳐 보기에서만, 입력칸·창·Ctrl/Alt 조합·꾹 누름 무시)
    - 같은 사진으로 연습 화면 시작 전 상태로: 판·되돌리기 기록 비움, 시계는 그 장에서 고른 시간. 흑백·대비·반전·회전·격자·Swap·진행 표시 그대로
    - 앞 회차 그림은 기록에 남음(`cancelRecord()`는 지금 장 표시만 지움) → 결과 화면·Save All에 시도 순서대로. 기록에 `attempt`(회차)
    - 2회차부터 표시: 기록 문장 "2026-12-10 14:05 · 1장 · 2회차 · 0:58 / 1:00", Save All 칸 아래 "1/2 · 2회차 · 0:58 / 1:00", 파일 이름 끝 "-01-2"
    - 장수는 사진 장수로 셈(`countText()`): 다시 그린 그림이 있으면 "1장 · 그림 2개", 없으면 "N장" (결과 화면 제목, Save All 띠)
- 연습 흐름 (v1.6 결정, 피드백2)
  - 상태 3개: 시작 전 / 그리는 중 / 일시정지. 시간 버튼은 시작 전에만 바꿀 수 있음
  - [Pause]: 남은 시간 멈춤 + 그리기 잠금(그리던 러프 획은 판에 옮김), 안내 "일시정지". [Resume]: 남은 시간부터 이어서
  - [Done]: 그리는 중·일시정지 중에 보임. 시간이 남아도 끝난 것처럼 잠그고 겹쳐 보기로
  - [Restart]: 그리는 중·일시정지 중에 보임. 판·되돌리기 기록·그 장의 기록을 비우고 시계를 고른 시간으로, 시작 전 상태로 (같은 사진, 흑백·대비 그대로). 확인 창 없음
  - 그으면 시작 (켜기/끄기 버튼 없이 늘 켜짐, v1.6 중 Auto start 버튼·localStorage `autoStart`를 지움): 시작 전에도 그릴 수 있고, 첫 획(펜·지우개 모두)의 strokestart 또는 [Start] 중 먼저 하는 쪽으로 타이머 시작. 첫 획이면 판은 비우지 않음. 안내 "그리거나 ▶를 누르면 시작됩니다"
  - 기록(`js/record.js`): 장마다 { 시작 시각, 그린 초, 정한 초 }. 시작 시각 = 타이머가 시작된 때([Start] 또는 첫 획). 그린 초 = 정한 초 − 멈춘 순간 화면 시계의 남은 초(일시정지 시간 빠짐, Done이면 누른 때까지, 시간 끝이면 정한 초). [Skip]한 장은 기록 없음
  - 기록은 이번 연습 동안 메모리에만 (새로고침·새 연습이면 지워짐). 표시 형식 "2026-12-09 18:50 · 1:24 / 2:00". 함수 startRecord·endRecord·cancelRecord·currentRecord·getRecords·formatRecord·recordFileName으로 꺼내 씀
- 도구 (v1.7 결정, 피드백2)
  - Swap: 연습 화면만 자료 틀·그리기 판(각 판 위 막대 포함) 좌우를 바꿈 (CSS row-reverse). 켜지면 버튼 눌린 모양. localStorage `swap`(on/off), 다음 장에서도 유지. 겹쳐 보기는 그대로
  - 고정 단축키 (바꾸기 없음, 연습 화면에서만): 1 Rough, 2 Line, 3 Red Pen, E Eraser, Ctrl+Z·Cmd+Z Undo, Space Start/Pause/Resume. `e.code`로 봄(한글 입력 상태에서도). 글자 입력칸·Ctrl/Alt 조합은 무시, Space는 기본 동작 막고 꾹 누름 무시. title에 "Rough (1)", "Undo (Ctrl+Z)", "Start (Space)" 식으로 표시, aria-label은 이름만
  - Undo 켜기/끄기: Undo 옆 체크박스 "Undo", 기본 켬, localStorage `undoOn`(on/off). 끄면 Undo 버튼 막힘 + Ctrl/Cmd+Z 무시. 그리는 중에도 바꿀 수 있고, 꺼져 있어도 되돌리기 기록은 계속 저장. Clear All은 그대로
  - 지우개 크기: S 10 / M 20 / L 40px 버튼, 기본 S, localStorage `eraserSize`(S/M/L). 값은 `js/drawing.js`의 `ERASER_SIZES` 한 곳에서 정함
  - Save PNG (`js/save.js`): 겹쳐 보기 패널 맨 아래. 600×840 = 흰 바탕 + 내 그림 600×800 + 아래 띠 40px(위 연한 선 #ddd, 회색 #666 13px 글자, 왼쪽 기록 문장, 오른쪽 "croquis-room"). 사진·붉은 펜은 넣지 않음 (CORS로 저장이 막힐 수 있고, nd 사진은 합성하면 안 됨). 파일 이름 `croquis-YYYY-MM-DD-HHMM-NN.png` (기록 시작 시각 + 장 번호 두 자리)
- 결과 화면 (v1.7, 테스트 중 발견: 저장 전에 Finish를 눌러 그림을 잃음)
  - 장이 끝날 때(시간 종료·Done) 기록에 내 그림(main 판 dataURL, 판을 잠근 뒤)·장 번호·원본 주소·자료 정보를 같이 저장. 메모리에만 (새로고침·새 연습이면 사라짐). Skip한 장은 없음
  - 그리는 중·일시정지 중 [Quit]: 그 장에 획이 있으면(지우개 획 포함, `hasDrawn()`) 그때까지 그린 시간으로 기록, 문장 끝에 " (중단)" (결과 카드·PNG 띠 모두). 획이 없으면 기록 안 함
  - 마지막 장 [Finish]·중간 [Quit]·마지막 장 Skip → 그린 장 1개 이상이면 결과, 0개면 자료 고르기
  - 위 막대: "이번 연습 결과 · N장 · 총 m:ss" + "새로고침하면 사라집니다"(회색 13px), 오른쪽 [Save All]·[New Session](자료 고르기로, 고른 목록 유지, 확인 창 없음). 양쪽 끝을 카드 격자 1232px에 맞춤
  - 카드 400px, 간격 16px, 1080p 3열(`auto-fill`이라 좁으면 줄어듦): 내 그림 240×320 + 원본 120×160(`<img>`만, 캔버스에 합치지 않음, 흑백·대비 없이 원본 그대로) + "3/5 · 기록 문장" + 저장 버튼(download 아이콘, title "Save PNG") + 저작자·라이선스 11px
  - 카드 저장 PNG는 겹쳐 보기 Save PNG와 같은 형식. ZIP 라이브러리 안 씀
  - [Save All] (v1.8, 피드백 17): 여러 파일 대신 PNG 한 장 (`saveSheet`, `js/save.js`). 300ms 간격 저장은 지움
    - 맨 위 띠 40px: 왼쪽 "2026-12-09 18:50 · 5장 · 총 6:40"(첫 장 시작 시각), 오른쪽 "croquis-room", 아래 연한 선 #ddd, 글 #666 13px
    - 내 그림만 칸 240×320(연한 테두리 #ddd) + 아래 24px 글 "3/5 · 1:24 / 2:00"(중단이면 " (중단)"), 여백·간격 16px, 흰 바탕
    - 최대 5열, 4장 이하면 장 수만큼. 너비 = 16 + 열 × 256 (5열 1296px), 높이 = 40 + 16 + 줄 × 360
    - 원본 사진은 넣지 않음 (v1.7과 같은 이유: CORS, nd 합성 금지)
    - 파일 이름 `croquis-sheet-YYYY-MM-DD-HHMM.png` (첫 장 시작 시각)
  - 겹쳐 보기 Save PNG와 카드별 저장은 그대로
  - PNG 띠 줄바꿈 (v1.9.1, `layoutBand()`): 한 장 PNG·Save All 모두. measureText로 왼쪽 글과 로고·이름 사이가 16px 이상이면 한 줄(40px, 위 모양 그대로). 아니면 로고·이름을 아래 줄 오른쪽으로 내리고, 왼쪽 글도 폭을 넘으면 " · " 마디에서 여러 줄(글자 크기 그대로). 띠 높이 = (줄 수 + 1) × 20 + 20, 늘어난 만큼 한 장 PNG는 캔버스가 길어지고 Save All은 격자를 내림
- 랜덤 검색어·처음 자동 검색 (v1.8, 피드백 12)
  - 목록 5개: dancer, ballet, contemporary dance, figure skating, gymnast (`js/materials.js`의 `RANDOM_TERMS`). Openverse 사진+세로 조건으로 결과 수 200 이상·첫 20장이 대부분 사람·동작인 것만 (hip hop dance 83개, acrobat은 사람이 작아 제외)
  - [Random]: 바로 앞 검색어는 빼고 하나 골라 검색창에 넣고 지금 출처로 바로 검색
  - 처음 열 때 한 번만 자동 검색, 검색어는 ballet을 뺀 4개 중에서 (`FIRST_TERMS`, ballet은 Unsplash에서도 그림·신발 사진이 섞임) (출처는 기본 규칙: 키 있으면 Unsplash, 없으면 Openverse). 결과 위 "추천: 검색어". 실패·결과 없음이면 문구 없이 빈 화면. New Session·Quit으로 돌아올 때는 다시 검색 안 함. 직접 검색·[Random]이면 추천 줄 숨김
- 순서 섞기 (v1.8, 피드백 13): 자료 고르기 아래 막대 [Shuffle] 켜기/끄기, 기본 끔, localStorage `shuffle`(on/off). 켜면 연습 시작 때 복사한 목록만 섞음(Fisher–Yates), 고른 목록은 그대로
- 작은 화면 안내 (v1.8, 피드백 16): 창 안쪽 높이 900px 미만(`@media (max-height: 899px)`)이면 연습 화면 맨 위에 "Ctrl(⌘) + − 로 브라우저를 줄이면 한 화면에 들어옵니다" (회색 12px 한 줄). 판 크기는 그대로
- 겹쳐 보기 (12/9 결정)
  - 아래부터 원본 / 흰 레이어 / 내 그림 / 붉은 펜 판. 원본에는 연습 때 흑백·대비를 그대로 적용
  - 선 투명도 대신 흰 레이어로 사진을 흐리게 (12/9 결정, 원본을 바꾸지 않고 위에 층을 얹는 방식)
    - 내 그림은 항상 100%. "사진 흐리게" 슬라이더 = 흰 레이어 불투명도 0~90%, 기본 50%, 단계 10%. 다음 장으로 넘어가도 값 유지
  - 크기 슬라이더 50~150%, 단계 5% / 회전 슬라이더 −45°~+45°, 단계 1° / 이동은 드래그
  - 원위치: 위치·크기·회전만 되돌림 (사진 흐리게는 그대로)
  - [Move] / [Red Pen] 버튼으로 마우스 역할 전환. 붉은 펜 표시는 원본 기준 고정, [Clear Red] 하나만
- 폴더 넣기 (12/9 결정, v1.2)
  - [My Folder] 버튼(`<input type="file" webkitdirectory>`)을 [My Photos] 옆에. 하위 폴더까지, image/* 파일만, createObjectURL(서버로 안 보냄)
  - 순서는 브라우저가 읽은 순서 그대로, 섞기 없음
  - 이미지가 없는 폴더면 "이미지가 없는 폴더입니다" 알림 (막대 위 2.5초)
  - 막대 개수 표시 "Search 3/20 · Mine 57". 검색 21장째는 "검색 자료는 최대 20장까지 고를 수 있습니다."
  - 고른 목록 막대: [Expand]/[Collapse]로 여러 줄 격자, 높이는 화면의 40%까지(넘치면 세로 스크롤). 작은 썸네일은 loading="lazy". 펼쳤을 때만 자료 고르기 화면 아래 여백을 40vh+40px로 늘려 결과·[Load More]가 가리지 않게 (v1.5)
- Unsplash 검색 (v1.3, Unsplash 앱 이름 croquis-room)
  - 자료 고르기 화면에 Access Key 입력칸(가림)·[Save]·[Remove]·"Key saved". localStorage 이름 `unsplashKey`
  - 키 받는 법 (v1.9): 입력칸 옆 [?]를 누를 때만(자동으로 안 띄움) `<dialog id="key-guide">`(주의사항 창과 같은 모양, [Close]·Esc). 설명 + 6단계(unsplash.com/developers 가입·로그인 → Your apps에서 New Application → 이용 규칙 체크·동의 → 앱 이름·설명 적고 만들기 → Keys에서 Access Key 복사, Secret Key 불필요 → 키 입력칸에 붙여 넣기, 링크는 새 탭 rel="noopener") + 주의 3가지(이 브라우저에만·이 사이트 서버로 안 보냄 / 공유 금지 / 무료는 시간당 50번 정도). 실제 키·예시 키 문자열은 넣지 않음
  - 검색창 왼쪽 [Openverse|Unsplash] 붙은 출처 버튼. 키가 있으면 Unsplash 기본, 없으면 Unsplash 버튼 막힘. [Load More]는 마지막 검색의 출처로
  - 썸네일 `urls.small`, 연습 틀·겹쳐 보기 `urls.regular`. [Load More] 상한 없음 (`total_pages`까지)
  - 표시: "Photo by 이름 on Unsplash · Unsplash License" (제목 없음). nd 아님 → 흑백·대비 가능. 검색 자료 20장 제한에 함께 셈
  - 같은 사진은 다시 골라도 다운로드 집계 한 번만
  - 401 "Unsplash 키가 맞지 않습니다. 키를 확인해 주십시오" / 403 "Unsplash 시간당 요청 한도를 넘었습니다. 잠시 후 다시 하거나 Openverse로 검색하십시오"
- 그리드 (12/9 결정)
  - 3×4칸 (한 칸 200px), 안쪽 선만 (세로 2, 가로 3). 선 1px, `rgba(0,0,0,0.25)`, pointer-events: none
  - 자료 틀(사진 위)·그리기 판(캔버스 아래)·겹쳐 보기(내 그림 아래)에 같은 격자
  - [Grid] 버튼(grid-4x4 아이콘)을 연습(자료 틀 위 막대)·겹쳐 보기(오른쪽 패널 Reset 아래) 양쪽에, 상태 공유. 기본 꺼짐
- 로고 (v1.9, 직접 그림, `assets/`): logo.svg 본 로고, logo.png 예비, favicon.svg·apple-touch-icon.png는 선을 굵힌 아이콘. 이진화·벡터 변환에 Claude 사용, SVG 안 C2PA 출처 기록은 그대로
  - 자료 고르기 맨 위: 로고 높이 64px + "그림 연습실" 22px 굵게(로고 세로 가운데), 아래 여백 16px. 빈 #pick-msg는 숨김(`:empty`)
  - 연습·겹쳐 보기·결과 위 막대 왼쪽 끝에 로고 높이 28px (막대 높이 그대로, 누르는 동작 없음)
  - Save PNG·결과 한 장 PNG 띠 오른쪽: 로고 24px(32×24, 검정 60%) + 6px + "croquis-room". logo.svg → logo.png → 글자만 순서로 대체
  - 파비콘: favicon.svg(icon), apple-touch-icon.png(apple-touch-icon)
- 튜토리얼 (v1.9, 사용자 피드백: 사용법 질문이 많음, `js/tutorial.js`, 라이브러리 없음)
  - 자료 고르기·연습·겹쳐 보기에 처음 들어갈 때 각각 한 번. localStorage `tutorialPick`·`tutorialPractice`·`tutorialOverlay`(seen), 닫을 때 저장. 자료 고르기는 처음 자동 검색이 끝난 뒤(최대 3초), 그사이 다른 화면이면 안 보임
  - 화면 전체 SVG(검정 60%) + `<mask>` 구멍(버튼보다 4px 넓게, 둥근 모서리 8, 흰 테두리). 구멍 옆 흰 번호 동그라미 22px + 흰 글씨 15px(진한 바탕) + 흰 화살표 2px. 아래 가운데 "아무 곳이나 누르거나 Esc로 닫기"
  - 위치는 getBoundingClientRect로 매 프레임 계산 (Swap·창 크기·스크롤에 맞음). 안 보이는 버튼 단계는 빼고 번호 다시 매김
  - 아무 데나 클릭·Esc로 닫기. 열린 동안 아래 화면 클릭·모든 키 막음
  - 문구: 자료 고르기 ① 검색하거나 🎲로 추천 사진 ② 내 사진·폴더 넣기 ③ 눌러서 고르기 ④ Next로 연습 시작 / 연습 ① 시간 고르기 ② 그리면 바로 시작 (▶도 됩니다) ③ 펜·지우개 (1·2·3·E) ④ 흑백·대비·반전·회전·격자 ⑤ 좌우 바꾸기 / 겹쳐 보기 ① 드래그로 옮기고 크기·회전 맞추기 ② 사진 흐리게 ③ 틀린 곳 표시 ④ 저장 ⑤ 같은 사진 다시 그리기 (v1.9.1) ⑥ 다음 장
  - [?](help-circle, title "Help"): 자료 고르기 로고 줄 오른쪽 끝, 연습 위 막대 Swap 옆, 겹쳐 보기 위 막대 기록 옆. 연습에서 그리는 중이면 자동 Pause 후 보여 주고, 닫아도 일시정지 그대로
- 주의사항 (v1.9)
  - 자료 고르기 튜토리얼 화면 가운데 아래 상자(진한 바탕, 흰 13px)에 3가지: "사진은 공개 이미지 검색 결과입니다. 거르기를 하고 있지만 의도하지 않은 사진이나 보기 불편할 수 있는 사진(벌레 등)이 섞일 수 있습니다." / "내 사진과 폴더는 서버로 보내지 않고 브라우저 안에서만 씁니다." / "연습 결과는 새로고침하면 사라지니 Save로 저장하십시오."
  - [?]로 연 튜토리얼(세 화면) 맨 아래 [주의사항 전체 보기] → 튜토리얼을 닫고 `<dialog id="notices">`(showModal, [Close]·Esc) 7가지: 검색 사진 내용 / 저작권은 각 저작자·연습 참고용·저장 PNG는 내 그림만·따로 쓰려면 라이선스 확인 / 내 사진·폴더는 서버로 안 보냄·"업로드" 창은 브라우저 문구 / 결과·기록은 새로고침하면 사라짐 / Unsplash 키는 이 브라우저에만·공용 PC는 Remove·시간당 한도 / 검색어는 Openverse·Unsplash 서버로 전송·서비스 상태에 따라 안 될 수 있음 / PC(1080p 이상) 기준·작으면 Ctrl(⌘) −·휴대폰 미지원. 창이 열려 있으면 연습 단축키 무시
  - 좁은 화면 안내 띠: 창 폭 900px 미만이면 들어올 때 화면 맨 위(검정 바탕, 튜토리얼보다 위)에 "이 사이트는 PC 화면(1080p 이상)에 맞춰 만들었습니다. PC에서 이용해 주십시오." ×로 닫으면 localStorage `narrowNote`(closed), 다시 안 보임
- 점수·판정 기능 없음 (크로키 목적은 동세·비율·생략이지 트레이싱 정확도가 아님)
- 디자인: 심플+모던, 흑백 위주, 글은 짧게. 직접 그릴 에셋 없음

## 화면
1. 자료 고르기 — 맨 위 로고·이름·[?](v1.9, 처음 들어가면 튜토리얼). 처음 열 때 랜덤 검색어로 자동 검색("추천: 검색어"). 왼쪽 ONLINE SEARCH(출처 버튼, 검색창, [Random], 키 줄) | 오른쪽 LOCAL FILES([My Photos](파일 선택·끌어다 놓기, 브라우저 밖으로 보내지 않음), [My Folder]), 결과 썸네일(결과가 있을 때만 화면 최대 1250px, 칸 최소 180px·열 수 자동), 고른 자료 목록(검색 최대 20장, 내 사진 제한 없음, [Shuffle])
2. ~~자료 다듬기~~ — 따로 만들지 않음. 다듬기 화면 대신 연습 화면에 넣음 (12/9 결정)
3. 연습 — (처음 들어가면 튜토리얼, 위 막대 [?]) (창 높이 900px 미만이면 맨 위에 축소 안내 한 줄) 왼쪽 자료(틀 위 [Grayscale]·Contrast·[Flip]·[Rotate 90°]·[Grid]), 오른쪽 캔버스(같은 크기, 위에 아이콘 버튼·지우개 S/M/L·Undo 켜기/끄기), [Swap]으로 좌우 바꿈, 단축키, 위 막대에 진행 표시·시간·[Swap]·큰 시계·[Start]·[Skip](시작 전) / [Pause·Resume]·[Done]·[Restart](그리는 중·일시정지)·[Quit]
4. 겹쳐 보기 — (처음 들어가면 튜토리얼, 위 막대 [?]) 원본(연습 때 흑백·대비·반전·회전 그대로) 위에 내 선(흰 레이어로 사진 흐리게), 내 그림 드래그·Size·Rotate, [Reset], [Red Pen] 표시, 패널에 [Grid]·[Save PNG](내 그림만 + 기록 띠), 위 막대에 진행·기록(날짜·시각 · 그린 시간 / 정한 시간)·[Redraw](v1.9.1)·[Next]·[Quit]
5. 결과 (v1.7) — Finish·Quit 때 그린 장이 있으면. 위 막대들(연습·겹쳐 보기·결과) 왼쪽 끝에 작은 로고(v1.9). 위 막대에 "이번 연습 결과 · N장(다시 그린 그림이 있으면 · 그림 N개) · 총 그린 시간"·"새로고침하면 사라집니다"·[Save All](v1.8부터 내 그림 격자 PNG 한 장)·[New Session], 카드 격자(내 그림 + 원본 작게 + 기록 + 저장 버튼 + 저작자)

## 개발 단계
| 버전 | 목표 | 완료 조건 |
| --- | --- | --- |
| v0.1 | 저장소 + 원본 예제 실행 | 완료 (커밋 e84e646) |
| v0.2 | 그리기 판 + 타이머 | 완료 (커밋 14b0248) |
| v0.3 | 자료 고르기 + 크기 맞추기 | 완료 (커밋 3d54f27) |
| v0.4 | 자료 다듬기 | 연습 화면 도구 막대에 흑백 전환, 대비 슬라이더 (다듬기 화면 대신 연습 화면에 넣음, 12/9 결정) |
| v0.5 | 연속 연습 + 겹쳐 보기 | 다음·중단, 진행 표시, 드래그·크기·회전·사진 흐리게·원위치·붉은 펜 |
| v1.0 | 배포·README | GitHub Pages에서 처음부터 끝까지 동작 |
| v1.1 | 격자 | 자료 틀·그리기 판·겹쳐 보기에 3×4칸 격자, [Grid] 켜기/끄기 |
| v1.2 | 폴더 넣기 | [My Folder]로 폴더 안 이미지 추가, 내 사진 장수 제한 없음, 고른 목록 펼치기, 건너뛰기 |
| v1.3 | 자료 검색 다듬기 (Unsplash) | 키 입력·저장(localStorage), Openverse/Unsplash 출처 고르기, Unsplash 가이드라인(핫링크·다운로드 집계·저작자 표시), 401·403 안내 |
| v1.4 | UI 정리 | 버튼 영어 라벨, 연습·겹쳐 보기 막대를 위 막대 + 틀 위 막대로 나눔, 그리기 도구 아이콘(Tabler Icons). 기능은 그대로 |
| v1.5 | 배치 보완 | 검색 결과 넓게(1250px)·썸네일 180px, 연습 Clear All 오른쪽 끝, 겹쳐 보기 위 막대 좌우 정렬·Grid 패널로·패널 정렬·Reset 너비, 펼친 목록 가림 해결. 작은 화면 축소는 보류 |
| v1.6 | 피드백2 반영 (연습 흐름) | 일시정지(Pause/Resume), Done, 장마다 기록(날짜·시각·그린 시간) 겹쳐 보기에 표시, 첫 획 또는 [Start]로 시작, Restart, 버튼 아이콘(Tabler 8개 추가) |
| v1.7 | 피드백2 반영 (도구) | Swap(좌우 바꾸기), 고정 단축키(1·2·3·E·Ctrl/Cmd+Z·Space), Undo 켜기/끄기, 지우개 S·M·L, Save PNG(내 그림 + 기록 띠), 결과 화면(그린 장 모아 보기·Save All·그리다 Quit한 장 "(중단)"), 아이콘 2개 추가 |
| v1.8 | 피드백3 반영 | 랜덤 검색어(🎲)·처음 열 때 자동 검색("추천: 검색어"), 순서 섞기(Shuffle), 자료 좌우반전·90도 회전(nd 막음, 겹쳐 보기 원본도), 작은 화면 축소 안내, 결과 [Save All]을 PNG 한 장으로, 아이콘 4개 추가 |
| v1.9 | 로고·튜토리얼·주의사항 | 직접 그린 로고: 자료 고르기 맨 위 로고·이름, 연습·겹쳐 보기·결과 위 막대에 작은 로고, PNG 띠에 로고 + croquis-room(못 불러오면 PNG, 그다음 글자만), 파비콘·apple-touch-icon. 튜토리얼(처음 들어갈 때 화면마다 한 번, 구멍 뚫린 레이어 + 번호·설명·화살표, [?]로 다시 보기, 라이브러리 없이). Openverse 금지어 거르기, 주의사항(튜토리얼 상자·전체 보기 창·좁은 화면 띠), 문장 말투 "~습니다/~니다"로 통일. 기능은 그대로 |
| v1.9.1 | 고침·다시 그리기 | 저장 PNG 띠가 좁을 때 로고·이름을 아래 줄로(왼쪽 글도 길면 두 줄), 겹쳐 보기 [Redraw](R, 같은 사진 다시 그리기, 앞 회차 기록 유지, "1장 · 2회차"·"1장 · 그림 2개" 표시, 튜토리얼 ⑤), 아이콘 1개 추가 |

## 실행·테스트
- VS Code Live Server로 `index.html` 열기 (ES 모듈이라 file:// 로는 동작 안 함)
