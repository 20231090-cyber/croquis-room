// 화면 흐름과 버튼 연결
import { setTool, setLocked, undo, clearAll, reset, getDrawing, onStrokeStart } from './drawing.js';
import { startTimer, stopTimer, pauseTimer, resumeTimer, leftSeconds, formatTime } from './timer.js';
import { getPicked, showInFrame, makeCredit } from './materials.js';
import { setAdjust } from './adjust.js';
import { startSession, current, hasNext, goNext, progressText } from './session.js';
import { openOverlay } from './overlay.js';
import { clearRecords, startRecord, endRecord, cancelRecord, currentRecord, formatRecord } from './record.js';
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
const pauseButton = document.getElementById('pause');
const pauseIcon = document.getElementById('pause-icon');
const doneButton = document.getElementById('done');
const restartButton = document.getElementById('restart');
const toolButtons = document.querySelectorAll('#tools button');
const timeButtons = document.querySelectorAll('#times button');

const overlayCredit = document.getElementById('ov-credit');
const overlayProgress = document.getElementById('ov-progress');
const overlayRecord = document.getElementById('ov-record');
const nextButton = document.getElementById('next');

let seconds = 30;        // 연습 시간(초)
let state = 'ready';     // 'ready' 시작 전 / 'running' 그리는 중 / 'paused' 일시정지

// 화면 하나만 보이기
function showScreen(screen) {
  [pickScreen, practiceScreen, overlayScreen].forEach((s) => { s.hidden = s !== screen; });
}

// 누른 버튼만 검게 표시
function markActive(buttons, pressed) {
  buttons.forEach((b) => b.classList.toggle('active', b === pressed));
}

// 상태에 맞게 버튼·잠금·안내 바꾸기
function showState(name) {
  state = name;
  const ready = name === 'ready';
  const paused = name === 'paused';

  // 시작 전: Start·Skip / 그리는 중·일시정지: Pause(Resume)·Done·Restart
  startButton.hidden = !ready;
  skipButton.hidden = !ready;
  pauseButton.hidden = ready;
  doneButton.hidden = ready;
  restartButton.hidden = ready;

  // 시간은 시작 전에만 바꿀 수 있음
  timeButtons.forEach((b) => { b.disabled = !ready; });

  // 한 버튼에서 아이콘·이름만 Pause ↔ Resume
  const label = paused ? 'Resume' : 'Pause';
  pauseIcon.setAttribute('href', paused ? '#i-play' : '#i-pause');
  pauseButton.title = label;
  pauseButton.setAttribute('aria-label', label);

  // 그리기 잠금: 일시정지 중에만 (시작 전에도 그릴 수 있음, 첫 획에 시작)
  setLocked(paused);

  if (ready) {
    notice.textContent = '그리거나 ▶를 누르면 시작돼요';
  } else {
    notice.textContent = paused ? '일시정지' : '그리는 중';
  }
}

// 지금 장을 연습 화면에 (시작 전 상태)
function showSheet() {
  const item = current();
  showInFrame(item, refImage, document.getElementById('ref-credit'));
  setAdjust(item);
  reset();
  cancelRecord();
  clock.textContent = formatTime(seconds);
  progress.textContent = progressText();
  showState('ready');
  showScreen(practiceScreen);
}

// 시간 종료·Done → 겹쳐 보기
function showOverlay() {
  const item = current();
  const record = currentRecord();
  openOverlay(refImage.src, refImage.style.filter, getDrawing());
  overlayCredit.replaceChildren(makeCredit(item));
  overlayProgress.textContent = progressText();
  overlayRecord.textContent = record ? formatRecord(record) : '';
  nextButton.textContent = hasNext() ? 'Next' : 'Finish';
  showScreen(overlayScreen);
}

// 중단·끝 → 자료 고르기 (고른 목록 유지)
function endSession() {
  stopTimer();
  cancelRecord();
  reset();
  setLocked(true);
  showScreen(pickScreen);
}

// 자료 고르기 → 첫 장
// 연습 시작: 아래 막대 Next와 검색 영역 Next가 같이 씀
function startPractice() {
  if (getPicked().length === 0) return;
  clearRecords();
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

// 그리기 끝: 기록 남기고 잠근 뒤 겹쳐 보기
function finish(drawnSec) {
  stopTimer();
  endRecord(drawnSec);
  setLocked(true);            // 그리던 러프 획도 판에 옮김
  showOverlay();
}

// 타이머 시작 (Start 버튼 또는 첫 획, 먼저 하는 쪽)
function beginRun() {
  startRecord(seconds);
  showState('running');
  startTimer(
    seconds,
    (left) => { clock.textContent = formatTime(left); },
    () => finish(seconds),    // 시간이 다 되면 정한 시간만큼 그린 것
  );
}

// Start: 판 비우고 시작
startButton.addEventListener('click', () => {
  reset();
  beginRun();
});

// 시작 전에 첫 획을 긋는 순간 시작 (판은 비우지 않음)
onStrokeStart(() => {
  if (state === 'ready') beginRun();
});

// Pause ↔ Resume
pauseButton.addEventListener('click', () => {
  if (state === 'running') {
    pauseTimer();
    showState('paused');
  } else if (state === 'paused') {
    resumeTimer();
    showState('running');
  }
});

// Done: 시간이 남아도 끝난 것처럼 (그린 시간 = 정한 시간 - 남은 시간)
doneButton.addEventListener('click', () => {
  finish(seconds - leftSeconds());
});

// Restart: 같은 사진으로 시작 전 상태로 (판·기록 비우고 시계 되돌림)
restartButton.addEventListener('click', () => {
  stopTimer();
  cancelRecord();
  reset();
  clock.textContent = formatTime(seconds);
  showState('ready');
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

// 건너뛰기: 겹쳐 보기 없이 다음 장 (목록에서 빼지 않음, 기록 없음)
skipButton.addEventListener('click', nextOrEnd);

// 중단 (연습·겹쳐 보기 화면)
document.getElementById('stop').addEventListener('click', endSession);
document.getElementById('ov-stop').addEventListener('click', endSession);
