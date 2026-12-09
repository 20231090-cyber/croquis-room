// 화면 흐름과 버튼 연결
import { setTool, setLocked, undo, clearAll, reset, getDrawing } from './drawing.js';
import { startTimer, stopTimer, formatTime } from './timer.js';
import { getPicked, showInFrame, makeCredit } from './materials.js';
import { setAdjust } from './adjust.js';
import { startSession, current, hasNext, goNext, progressText } from './session.js';
import { openOverlay } from './overlay.js';
import './grid.js';

const pickScreen = document.getElementById('pick-screen');
const practiceScreen = document.getElementById('practice-screen');
const overlayScreen = document.getElementById('overlay-screen');

const refImage = document.getElementById('ref');
const clock = document.getElementById('clock');
const notice = document.getElementById('notice');
const progress = document.getElementById('progress');
const startButton = document.getElementById('start');
const skipButton = document.getElementById('skip');
const toolButtons = document.querySelectorAll('#tools button');
const timeButtons = document.querySelectorAll('#times button');

const overlayCredit = document.getElementById('ov-credit');
const overlayProgress = document.getElementById('ov-progress');
const nextButton = document.getElementById('next');

let seconds = 30;   // 연습 시간(초)

// 화면 하나만 보이기
function showScreen(screen) {
  [pickScreen, practiceScreen, overlayScreen].forEach((s) => { s.hidden = s !== screen; });
}

// 누른 버튼만 검게 표시
function markActive(buttons, pressed) {
  buttons.forEach((b) => b.classList.toggle('active', b === pressed));
}

// 연습 중 시간·시작 버튼 막기
function setRunning(running) {
  timeButtons.forEach((b) => { b.disabled = running; });
  startButton.disabled = running;
}

// 지금 장을 연습 화면에 (시작은 [시작] 버튼으로)
function showSheet() {
  const item = current();
  showInFrame(item, refImage, document.getElementById('ref-credit'));
  setAdjust(item);
  reset();
  setLocked(true);
  setRunning(false);
  clock.textContent = formatTime(seconds);
  progress.textContent = progressText();
  notice.textContent = '시간을 고르고 시작을 누르세요';
  skipButton.hidden = false;      // 시작 전에만 건너뛰기
  showScreen(practiceScreen);
}

// 시간 종료 → 겹쳐 보기
function showOverlay() {
  const item = current();
  openOverlay(refImage.src, refImage.style.filter, getDrawing());
  overlayCredit.replaceChildren(makeCredit(item));
  overlayProgress.textContent = progressText();
  nextButton.textContent = hasNext() ? 'Next' : 'Finish';
  showScreen(overlayScreen);
}

// 중단·끝 → 자료 고르기 (고른 목록 유지)
function endSession() {
  stopTimer();
  reset();
  setLocked(true);
  setRunning(false);
  showScreen(pickScreen);
}

// 자료 고르기 → 첫 장
// 연습 시작: 아래 막대 Next와 검색 영역 Next가 같이 씀
function startPractice() {
  if (getPicked().length === 0) return;
  startSession(getPicked());
  showSheet();
}

document.getElementById('go').addEventListener('click', startPractice);
document.getElementById('go-top').addEventListener('click', startPractice);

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

// 시작: 판 비우기, 잠금 풀기, 타이머 시작
startButton.addEventListener('click', () => {
  reset();
  setLocked(false);
  setRunning(true);
  skipButton.hidden = true;
  notice.textContent = '그리는 중';

  startTimer(
    seconds,
    (left) => { clock.textContent = formatTime(left); },
    () => {
      setLocked(true);            // 시간 끝나면 잠금
      setRunning(false);
      showOverlay();
    },
  );
});

// 다음 장 또는 끝내기
function nextOrEnd() {
  if (hasNext()) {
    goNext();
    showSheet();
  } else {
    endSession();
  }
}

nextButton.addEventListener('click', nextOrEnd);

// 건너뛰기: 겹쳐 보기 없이 다음 장 (목록에서 빼지 않음)
skipButton.addEventListener('click', nextOrEnd);

// 중단 (연습·겹쳐 보기 화면)
document.getElementById('stop').addEventListener('click', endSession);
document.getElementById('ov-stop').addEventListener('click', endSession);
