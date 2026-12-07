// 화면의 버튼과 그리기 판·타이머를 연결한다 (직접 작성)
import { setTool, setLocked, undo, clearAll, reset } from './drawing.js';
import { startTimer, formatTime } from './timer.js';

const clock = document.getElementById('clock');
const notice = document.getElementById('notice');
const startButton = document.getElementById('start');
const toolButtons = document.querySelectorAll('#tools button');
const timeButtons = document.querySelectorAll('#times button');

let seconds = 30;   // 고른 연습 시간 (기본 30초)

// 버튼 무리 중 누른 것 하나만 검게 표시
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

// 연습 중에는 시간 버튼과 시작 버튼을 막는다
function setRunning(running) {
  timeButtons.forEach((b) => { b.disabled = running; });
  startButton.disabled = running;
}

// 시작: 판을 비우고 잠금을 풀고 타이머를 돌린다
startButton.addEventListener('click', () => {
  reset();
  setLocked(false);
  setRunning(true);
  notice.textContent = '그리는 중';

  startTimer(
    seconds,
    (left) => { clock.textContent = formatTime(left); },
    () => {
      setLocked(true);            // 시간이 끝나면 그리기 잠금
      setRunning(false);
      notice.textContent = '시간 종료 — 다시 하려면 시작을 누르세요';
    },
  );
});
