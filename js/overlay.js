// 겹쳐 보기: 사진 흐리게, 내 그림 이동·크기·회전, 원위치, 붉은 펜
// [레퍼런스] Atrament 5.1.0 (MIT, https://github.com/jakubfiala/atrament)
//   붉은 펜 판에 사용. 이동·크기·회전은 직접 작성 (CSS transform)
import Atrament, { MODE_DRAW, MODE_DISABLED } from '../lib/atrament/atrament.js';
import { applyView } from './adjust.js';

const RED_COLOR = '#FF0000';
const PEN_WEIGHT = 2;

const box = document.getElementById('ov-box');
const refImg = document.getElementById('ov-ref');
const mine = document.getElementById('ov-mine');
const redCanvas = document.getElementById('ov-red');
const fadeLayer = document.getElementById('ov-fade-layer');
const fadeInput = document.getElementById('ov-fade');
const scaleInput = document.getElementById('ov-scale');
const rotateInput = document.getElementById('ov-rotate');
const moveButton = document.getElementById('mode-move');
const redButton = document.getElementById('mode-red');

const redPad = new Atrament(redCanvas, { color: RED_COLOR, weight: PEN_WEIGHT });

let x = 0;           // 내 그림 위치(px)
let y = 0;
let drag = null;     // 드래그 시작점
let mode = 'move';   // 'move' 또는 'red'

// 내 그림에 위치·크기·회전 적용
function applyMine() {
  const scale = Number(scaleInput.value);
  const angle = Number(rotateInput.value);
  mine.style.transform = `translate(${x}px, ${y}px) rotate(${angle}deg) scale(${scale / 100})`;
  document.getElementById('ov-scale-value').textContent = `${scale}%`;
  document.getElementById('ov-rotate-value').textContent = `${angle}°`;
}

[scaleInput, rotateInput].forEach((input) => {
  input.addEventListener('input', applyMine);
});

// 사진 흐리게: 흰 레이어 불투명도 (원본은 그대로)
function applyFade() {
  const fade = Number(fadeInput.value);
  fadeLayer.style.opacity = fade / 100;
  document.getElementById('ov-fade-value').textContent = `${fade}%`;
}

fadeInput.addEventListener('input', applyFade);

// 원위치: 위치·크기·회전만
function resetPosition() {
  x = 0;
  y = 0;
  scaleInput.value = 100;
  rotateInput.value = 0;
  applyMine();
}

// 마우스 역할 바꾸기
function setMode(name) {
  mode = name;
  moveButton.classList.toggle('active', mode === 'move');
  redButton.classList.toggle('active', mode === 'red');
  redCanvas.classList.toggle('on', mode === 'red');   // 붉은 펜일 때만 판이 마우스를 받음
  redPad.mode = mode === 'red' ? MODE_DRAW : MODE_DISABLED;
}

// 드래그로 내 그림 이동
box.addEventListener('pointerdown', (event) => {
  if (mode !== 'move') return;
  event.preventDefault();
  drag = { startX: event.clientX - x, startY: event.clientY - y };
  box.setPointerCapture(event.pointerId);
});
box.addEventListener('pointermove', (event) => {
  if (!drag) return;
  x = event.clientX - drag.startX;
  y = event.clientY - drag.startY;
  applyMine();
});
box.addEventListener('pointerup', () => { drag = null; });
box.addEventListener('pointercancel', () => { drag = null; });

moveButton.addEventListener('click', () => setMode('move'));
redButton.addEventListener('click', () => setMode('red'));
document.getElementById('red-clear').addEventListener('click', () => redPad.clear());
document.getElementById('ov-reset').addEventListener('click', resetPosition);

// 새 장마다: 그림 넣기, 붉은 펜 비우기, 원위치, 이동 모드 (사진 흐리게 값은 유지)
export function openOverlay(refSrc, refFilter, drawingSrc, refView) {
  refImg.src = refSrc;
  refImg.style.filter = refFilter;   // 연습 때 흑백·대비 그대로
  applyView(refImg, refView);        // 연습 때 반전·회전 그대로
  mine.src = drawingSrc;
  redPad.clear();
  resetPosition();
  setMode('move');
}

applyFade();
resetPosition();
setMode('move');
