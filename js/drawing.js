// 그리기 판: 펜 3종, 지우개, 되돌리기, 전체 지우기, 잠금
// [레퍼런스] Atrament 5.1.0 (MIT, https://github.com/jakubfiala/atrament)
//   선 그리기, 지우개·잠금 모드, 획 시작·끝 알림에 사용. lib 파일은 원본 그대로
import Atrament, { MODE_DRAW, MODE_ERASE, MODE_DISABLED } from '../lib/atrament/atrament.js';

const PEN_WEIGHT = 2;                // 펜 굵기
const ERASER_SIZES = { S: 10, M: 20, L: 40 };   // 지우개 굵기 S·M·L
const LINE_COLOR = '#000000';        // 선화 펜
const RED_COLOR = '#FF0000';         // 붉은 펜
const ROUGH_ALPHA = 0.1;             // 러프 펜 진하기

const mainCanvas = document.getElementById('main');
const roughCanvas = document.getElementById('rough');
const mainCtx = mainCanvas.getContext('2d');

// 그리는 중인 러프 획도 같은 진하기로
roughCanvas.style.opacity = ROUGH_ALPHA;

// 판마다 Atrament 하나씩
const mainPad = new Atrament(mainCanvas, { color: LINE_COLOR, weight: PEN_WEIGHT });
const roughPad = new Atrament(roughCanvas, { color: '#000000', weight: PEN_WEIGHT });

let locked = true;        // 잠금 여부
let tool = 'rough';
let eraserWeight = ERASER_SIZES.S;
let drawn = false;        // 이 장에 획을 그었는지 (그리다 Quit할 때 기록 여부)
const history = [];       // 되돌리기용 판 모습

// 지금 판 모습 저장
function saveState() {
  history.push(mainCanvas.toDataURL());
}

// 그림을 main 판에 덧그리기
function drawImageOnMain(image, alpha) {
  mainCtx.save();
  mainCtx.globalCompositeOperation = 'source-over';  // 지우개 설정 무시
  mainCtx.globalAlpha = alpha;
  mainCtx.drawImage(image, 0, 0);
  mainCtx.restore();
}

let strokeStartListener = null;   // 획 시작 알림 받을 함수 (첫 획에 타이머 시작용)

// 획 시작을 알려 줄 함수 정하기
export function onStrokeStart(fn) {
  strokeStartListener = fn;
}

// 획 시작: 되돌리기용 저장 + 알림 (잠겨 있으면 아무것도 안 함)
function handleStrokeStart() {
  if (locked) return;
  saveState();
  drawn = true;
  if (strokeStartListener) strokeStartListener();
}

mainPad.addEventListener('strokestart', handleStrokeStart);
roughPad.addEventListener('strokestart', handleStrokeStart);

// 러프 획이 끝나면 연하게 main 판으로 옮김 (겹친 곳만 진해지게)
roughPad.addEventListener('strokeend', () => {
  if (locked) return;
  drawImageOnMain(roughCanvas, ROUGH_ALPHA);
  roughPad.clear();
});

// 도구 바꾸기
export function setTool(name) {
  tool = name;
  // 러프일 때만 rough 판이 마우스를 받음
  roughCanvas.classList.toggle('on', name === 'rough');

  if (name === 'eraser') {
    mainPad.weight = eraserWeight;
  } else {
    mainPad.weight = PEN_WEIGHT;
    mainPad.color = name === 'red' ? RED_COLOR : LINE_COLOR;
  }
  applyMode();
}

// 지우개 크기 바꾸기 ('S' / 'M' / 'L')
export function setEraserSize(size) {
  eraserWeight = ERASER_SIZES[size];
  if (tool === 'eraser') mainPad.weight = eraserWeight;
}

// 잠금·도구에 맞게 모드 정하기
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
  // 잠그기 직전, 그리던 러프 획을 main 판으로
  if (value && !locked) {
    drawImageOnMain(roughCanvas, ROUGH_ALPHA);
    roughPad.clear();
  }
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
  saveState();          // 되돌릴 수 있게
  mainPad.clear();
}

// 내 그림을 PNG 주소로
export function getDrawing() {
  return mainCanvas.toDataURL();
}

// 이 장에 획을 그었는지 (지우개 획도 셈)
export function hasDrawn() {
  return drawn;
}

// 판과 되돌리기 기록 비우기
export function reset() {
  mainPad.clear();
  roughPad.clear();
  history.length = 0;
  drawn = false;
}

setTool('rough');
setLocked(true);
