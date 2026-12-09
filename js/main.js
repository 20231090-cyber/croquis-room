// 버튼과 그리기 판·타이머·자료 연결
import { setTool, setLocked, undo, clearAll, reset } from './drawing.js';
import { startTimer, formatTime } from './timer.js';
import { getPicked, showInFrame } from './materials.js';
import { setAdjust } from './adjust.js';

// 자료 고르기 → 연습 화면 (첫 장만 표시)
const pickScreen = document.getElementById('pick-screen');
const practiceScreen = document.getElementById('practice-screen');

document.getElementById('go').addEventListener('click', () => {
  const first = getPicked()[0];
  if (!first) return;
  showInFrame(first, document.getElementById('ref'), document.getElementById('ref-credit'));
  setAdjust(first);
  pickScreen.hidden = true;
  practiceScreen.hidden = false;
});

const clock = document.getElementById('clock');
const notice = document.getElementById('notice');
const startButton = document.getElementById('start');
const toolButtons = document.querySelectorAll('#tools button');
const timeButtons = document.querySelectorAll('#times button');

let seconds = 30;   // 연습 시간(초)

// 누른 버튼만 검게 표시
function markActive(buttons, pressed) {
  buttons.forEach((b) => b.classList.toggle('active', b === pressed));
}

// 도구 버튼
toolButtons.forEach((button) => {
  button.addEventListener('click', () => {
    markActive(toolButtons, button);
    setTool(button.dataset.tool);
  });
});

// 시간 버튼
timeButtons.forEach((button) => {
  button.addEventListener('click', () => {
    markActive(timeButtons, button);
    seconds = Number(button.dataset.sec);
    clock.textContent = formatTime(seconds);
  });
});

document.getElementById('undo').addEventListener('click', undo);
document.getElementById('clear').addEventListener('click', clearAll);

// 연습 중 시간·시작 버튼 막기
function setRunning(running) {
  timeButtons.forEach((b) => { b.disabled = running; });
  startButton.disabled = running;
}

// 시작: 판 비우기, 잠금 풀기, 타이머 시작
startButton.addEventListener('click', () => {
  reset();
  setLocked(false);
  setRunning(true);
  notice.textContent = '그리는 중';

  startTimer(
    seconds,
    (left) => { clock.textContent = formatTime(left); },
    () => {
      setLocked(true);            // 시간 끝나면 잠금
      setRunning(false);
      notice.textContent = '시간 종료 — 다시 하려면 시작을 누르세요';
    },
  );
});
