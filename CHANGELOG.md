# 변경 기록 (CHANGELOG)

버전마다 바뀐 점을 적습니다. 최신 버전이 위에 옵니다.

## v0.2 — 2026-12-03

그리기 판 + 타이머

### 추가
- `index.html`, `css/style.css`: 도구 막대와 600×800 그리기 판
- `js/drawing.js`: 펜 3종(러프·선화·붉은 펜, 모두 2px), 지우개(10px), 되돌리기, 전체 지우기, 그리기 잠금
  - 러프 펜: 검정 10% 진하기(`ROUGH_ALPHA` 0.1). 한 획은 고른 회색, 다른 획과 겹친 곳만 진해짐
  - 되돌리기: 획을 긋기 전 판 모습을 저장해 두었다가 되살림 (전체 지우기도 되돌릴 수 있음)
- `js/timer.js`: 30초 / 1분 / 2분 / 5분 타이머. 시작 전과 시간이 끝난 뒤에는 그리기 잠금
- `js/main.js`: 버튼과 그리기 판·타이머 연결
- `lib/atrament/`: Atrament 5.1.0 원본 파일(`dist/esm/index.js`)과 라이선스를 고치지 않고 복사

### 정한 값 (12/3)
- 색: 러프 `#000000` 10% 진하기 (12/7에 50%에서 바꿈) / 선화 `#000000` / 붉은 펜 `#FF0000`
- 굵기: 펜 2px (Atrament 기본값, 필압·속도에 따른 굵기 변화 켬) / 지우개 10px
- 판 크기: 600×800 (세로형 3:4)

### 바꾼 값 (12/7)
- 러프 펜 진하기 0.5 → 0.1: 0.5는 너무 진했음 (0.3으로 낮춘 뒤 더 낮춤)
- 러프 투명도를 `js/drawing.js`의 `ROUGH_ALPHA` 한 곳에서만 정함. 전에는 `css/style.css`의 `#rough { opacity }`에도 같은 값이 따로 있었음 → CSS에서 빼고 JS가 rough 판의 opacity를 같은 값으로 설정

## v0.1 — 2026-12-03

저장소 만들기, 레퍼런스 원본 예제를 고치지 않고 실행, 라이선스 확인

### 추가
- 저장소 `croquis-room` 생성 (기본 브랜치 `main`)
- `README.md`: 프로젝트 소개, 해결할 문제, 레퍼런스 출처·라이선스 표
- `CHANGELOG.md`: 버전별 변경 기록
- `.gitignore`: 올리지 않을 파일 지정 (윈도우·편집기 임시 파일)

### 확인 (원본 예제 실행, 코드 수정 없음)
- Atrament 5.1.0 `demo/`: Live Server로 열어 캔버스에 선이 그려짐 (지우개 모드, strokestart·strokeend 이벤트도 확인)
- Openverse API: `curl.exe -i`로 `GET /v1/images/?q=test` 요청 → 200 OK, 결과 240건(20장 × 12쪽). 키 없는 요청 한도는 분당 100번, 하루 1000번
- MediaPipe Image Segmenter: 공식 웹 데모에서 사람 전신 사진으로 실행. 마스크는 나오지만 Selfie Segmenter(1장에 약 1.3~2초)와 DeepLab V3(약 0.4초) 모두 들어 올린 손·발을 놓침

### 결정
- 배경 지우기 기능과 MediaPipe 레퍼런스 제외: 손발이 잘린 자료는 크로키(동세 연습)에 형태를 틀리게 보여 줌. 레퍼런스는 Atrament, Openverse 2개

### 라이선스
- Atrament: MIT / Openverse 코드: MIT (이미지는 각각 CC·퍼블릭 도메인) / (제외) MediaPipe: Apache-2.0
