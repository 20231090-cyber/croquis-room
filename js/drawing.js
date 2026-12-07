// 그리기 판: 펜 3종, 지우개, 되돌리기, 전체 지우기, 잠금
//
// [레퍼런스] Atrament 5.1.0 (MIT, https://github.com/jakubfiala/atrament)
//   - lib/atrament/atrament.js 는 원본 dist/esm/index.js 를 고치지 않고 그대로 복사한 파일
//   - 이 파일에서 Atrament가 하는 일: 마우스 움직임을 따라 캔버스에 부드러운 선 그리기,
//     지우개 모드(MODE_ERASE), 그리기 막기(MODE_DISABLED), 획 시작·끝 알림(strokestart·strokeend)
//   - 직접 만든 부분: 펜 3종 구성, 러프 펜 반투명 처리, 되돌리기, 잠금
import Atrament, { MODE_DRAW, MODE_ERASE, MODE_DISABLED } from '../lib/atrament/atrament.js';

// 펜 설정 (12/3 결정): 굵기는 3종 모두 2px = Atrament 기본값
const PEN_WEIGHT = 2;
const ERASER_WEIGHT = 10;            // 펜의 5배
const LINE_COLOR = '#000000';        // 선화 펜: 검정
const RED_COLOR = '#FF0000';         // 붉은 펜: 빨강
const ROUGH_ALPHA = 0.1;             // 러프 펜 진하기: 검정을 10%로 (12/7: 0.5는 너무 진해서 0.3 → 0.1로 바꿈)

const mainCanvas = document.getElementById('main');
const roughCanvas = document.getElementById('rough');
const mainCtx = mainCanvas.getContext('2d');

// 그리는 동안 보이는 rough 판도 같은 진하기로 보여 준다 (값은 ROUGH_ALPHA 한 곳에서만 정함)
roughCanvas.style.opacity = ROUGH_ALPHA;

// 판 2장에 Atrament를 하나씩 붙인다
const mainPad = new Atrament(mainCanvas, { color: LINE_COLOR, weight: PEN_WEIGHT });
const roughPad = new Atrament(roughCanvas, { color: '#000000', weight: PEN_WEIGHT });

let locked = true;        // 시작 전·시간 종료 후에는 잠김
let tool = 'rough';
const history = [];       // 되돌리기용: 획을 긋기 전 main 판 모습(PNG 주소)을 쌓아 둔다

// 지금 main 판 모습을 저장한다
function saveState() {
  history.push(mainCanvas.toDataURL());
}

// 저장해 둔 그림을 main 판에 다시 그린다
function drawImageOnMain(image, alpha) {
  mainCtx.save();
  mainCtx.globalCompositeOperation = 'source-over';  // 지우개 모드 설정이 남아 있어도 '덧그리기'로
  mainCtx.globalAlpha = alpha;
  mainCtx.drawImage(image, 0, 0);
  mainCtx.restore();
}

// 획을 시작할 때마다 되돌리기용으로 저장 (잠겨 있으면 저장하지 않음)
mainPad.addEventListener('strokestart', () => { if (!locked) saveState(); });
roughPad.addEventListener('strokestart', () => { if (!locked) saveState(); });

// 러프 펜: 한 획을 rough 판에 검정으로 그리고, 획이 끝나면 ROUGH_ALPHA 진하기로 main 판에 옮긴다.
// 이유: Atrament는 한 획을 짧은 조각으로 나눠 그려서, 반투명 색을 바로 쓰면
//       조각이 겹치는 자리마다 점이 찍힌다. 이렇게 하면 한 획은 고른 회색이고,
//       다른 획과 겹친 곳만 진해진다 (연필 러프처럼).
roughPad.addEventListener('strokeend', () => {
  if (locked) return;
  drawImageOnMain(roughCanvas, ROUGH_ALPHA);
  roughPad.clear();
});

// 도구 바꾸기
export function setTool(name) {
  tool = name;
  // 러프 펜일 때만 위쪽 rough 판이 마우스를 받는다
  roughCanvas.classList.toggle('on', name === 'rough');

  if (name === 'eraser') {
    mainPad.weight = ERASER_WEIGHT;
  } else {
    mainPad.weight = PEN_WEIGHT;
    mainPad.color = name === 'red' ? RED_COLOR : LINE_COLOR;
  }
  applyMode();
}

// 잠금 상태와 도구에 맞게 Atrament 모드를 정한다
function applyMode() {
  if (locked) {
    mainPad.mode = MODE_DISABLED;
    roughPad.mode = MODE_DISABLED;
  } else {
    mainPad.mode = tool === 'eraser' ? MODE_ERASE : MODE_DRAW;
    roughPad.mode = MODE_DRAW;
  }
}

export function setLocked(value) {
  locked = value;
  applyMode();
}

export function undo() {
  if (locked || history.length === 0) return;
  const image = new Image();
  image.onload = () => {
    mainPad.clear();
    drawImageOnMain(image, 1);
  };
  image.src = history.pop();
}

export function clearAll() {
  if (locked) return;
  saveState();          // 전체 지우기도 되돌릴 수 있게
  mainPad.clear();
}

// 새 연습을 시작할 때: 판과 되돌리기 기록을 비운다
export function reset() {
  mainPad.clear();
  roughPad.clear();
  history.length = 0;
}

setTool('rough');
setLocked(true);
