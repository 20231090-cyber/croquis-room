# 변경 기록 (CHANGELOG)

버전마다 바뀐 점을 적습니다. 최신 버전이 위에 옵니다.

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
