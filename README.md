# 그림 연습실 (croquis-room)

사진 자료를 찾아 흑백·대비를 정리하고, 제한 시간 동안 선으로 그린 뒤 원본과 겹쳐 돌아보는 **흑백 선화 크로키 연습 웹사이트**입니다.

- 유닉스시스템프로그래밍 기말 프로젝트 (2026-2)
- 배포 주소(예정): https://20231090-cyber.github.io/croquis-room/
- 현재 버전: v0.2 (그리기 판 + 타이머)

## 해결하려는 문제

직접 크로키를 하며 불편했던 점입니다.

1. 자료 탐색이 어렵다
2. 자료 크기와 캔버스 크기를 맞추기 어렵다
3. 자료의 배경이 조잡하면 형태를 파악하기 힘들다 — 배경 지우기를 시도했지만 제외 (아래 "검토 후 제외한 레퍼런스")
4. 자료를 잘 보려면 흑백·대비 강조를 일일이 편집해야 한다

## 참고 코드 (레퍼런스)

| 레퍼런스 | 이 프로젝트에서 쓰는 곳 | 원본 예제 | 라이선스 |
| --- | --- | --- | --- |
| [jakubfiala/atrament](https://github.com/jakubfiala/atrament) v5.1.0 | 그리기 판 (펜, 지우개, 선 스무딩). `lib/atrament/`에 원본 파일을 그대로 둠 | 저장소의 `demo/` 폴더 | MIT (Copyright 2024 Jakub Fiala) |
| [WordPress/openverse](https://github.com/WordPress/openverse) API | 크로키 자료(사진) 검색 | API 문서의 검색 예제 `GET https://api.openverse.org/v1/images/?q=test` | 코드: MIT (Copyright 2021 Openverse) / 검색된 이미지: 이미지마다 다름 (CC 라이선스·퍼블릭 도메인) |

라이선스 확인 메모

- MIT는 수정·배포가 허용되며, 원본의 저작권·라이선스 고지를 남겨야 합니다. 이 README와 코드 주석에 출처를 적습니다.
- Openverse로 찾은 이미지는 이미지마다 라이선스가 다르므로, 화면에 저작자·라이선스를 함께 표시합니다.

### 검토 후 제외한 레퍼런스

- [google-ai-edge/mediapipe](https://github.com/google-ai-edge/mediapipe) Image Segmenter (Apache-2.0): 배경 지우기용으로 공식 데모([mediapipe-samples-web](https://github.com/google-ai-edge/mediapipe-samples-web))를 실행해 봤습니다. 사람 전신 사진에서 Selfie Segmenter와 DeepLab V3 모델 모두 들어 올린 손·발을 배경으로 처리했습니다. 크로키는 팔다리의 방향(동세)을 보는 연습이라 손발이 잘린 자료는 형태를 틀리게 보여 주므로 제외했습니다.
- imgly/background-removal-js: AGPL이라 이 프로젝트 전체를 같은 라이선스로 공개해야 해서 쓰지 않았습니다.

## 실행 방법

1. 저장소를 내려받습니다: `git clone https://github.com/20231090-cyber/croquis-room.git`
2. VS Code로 폴더를 열고 `index.html`을 마우스 오른쪽 버튼으로 눌러 **Open with Live Server**를 고릅니다.
   - 자바스크립트 모듈(`type="module"`)을 쓰기 때문에 파일을 더블클릭해서 열면 동작하지 않습니다.

## 파일 구성

| 파일 | 하는 일 | 작성 |
| --- | --- | --- |
| `index.html` | 화면 뼈대 (도구 막대, 그리기 판) | 직접 |
| `css/style.css` | 화면 꾸미기 | 직접 |
| `js/main.js` | 버튼과 그리기 판·타이머 연결 | 직접 |
| `js/drawing.js` | 펜 3종, 지우개, 되돌리기, 전체 지우기, 잠금 | 직접 (Atrament 사용) |
| `js/timer.js` | 연습 시간 타이머 | 직접 |
| `lib/atrament/` | Atrament 5.1.0 원본 파일과 라이선스 | 원본 그대로 복사 |

버전별 변경 내용은 [CHANGELOG.md](CHANGELOG.md)에 있습니다.

## 기술 스택

HTML / CSS / JavaScript, GitHub Pages
