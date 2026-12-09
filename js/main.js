// 화면 흐름과 버튼 연결
import { setTool, setEraserSize, setLocked, undo, clearAll, reset, getDrawing, hasDrawn, onStrokeStart } from './drawing.js';
import { startTimer, stopTimer, pauseTimer, resumeTimer, leftSeconds, formatTime } from './timer.js';
import { getPicked, showInFrame, makeCredit, firstSearch } from './materials.js';
import { setAdjust, currentView } from './adjust.js';
import { startSession, current, hasNext, goNext, progressText, sheetNumber } from './session.js';
import { openOverlay } from './overlay.js';
import { clearRecords, startRecord, endRecord, cancelRecord, currentRecord, getRecords, formatRecord } from './record.js';
import { saveRecordPng } from './save.js';
import { showResults } from './results.js';
import { showTutorial, tutorialOnce } from './tutorial.js';
import './grid.js';

const pickScreen = document.getElementById('pick-screen');
const practiceScreen = document.getElementById('practice-screen');
const overlayScreen = document.getElementById('overlay-screen');
const resultScreen = document.getElementById('result-screen');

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
const sizeButtons = document.querySelectorAll('#eraser-sizes button');
const undoButton = document.getElementById('undo');
const undoCheck = document.getElementById('undo-on');
const swapButton = document.getElementById('swap');

const overlayCredit = document.getElementById('ov-credit');
const overlayProgress = document.getElementById('ov-progress');
const overlayRecord = document.getElementById('ov-record');
const nextButton = document.getElementById('next');

let seconds = 30;        // 연습 시간(초)
let state = 'ready';     // 'ready' 시작 전 / 'running' 그리는 중 / 'paused' 일시정지
let attempt = 1;         // 지금 장을 몇 번째 그리는지 (Redraw마다 +1)

// localStorage에 저장하는 설정
let swapped = localStorage.getItem('swap') === 'on';           // 좌우 바꾸기 (기본 끔)
let undoOn = localStorage.getItem('undoOn') !== 'off';         // Undo (기본 켬)
let eraserSize = localStorage.getItem('eraserSize') || 'S';    // 지우개 크기 (기본 S)
let shuffleOn = localStorage.getItem('shuffle') === 'on';      // 순서 섞기 (기본 끔)

// 화면 하나만 보이기
function showScreen(screen) {
  [pickScreen, practiceScreen, overlayScreen, resultScreen].forEach((s) => { s.hidden = s !== screen; });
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
  pauseButton.title = `${label} (Space)`;
  pauseButton.setAttribute('aria-label', label);

  // 그리기 잠금: 일시정지 중에만 (시작 전에도 그릴 수 있음, 첫 획에 시작)
  setLocked(paused);

  if (ready) {
    notice.textContent = '그리거나 ▶를 누르면 시작됩니다';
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
  attempt = 1;
  clock.textContent = formatTime(seconds);
  progress.textContent = progressText();
  showState('ready');
  showScreen(practiceScreen);
  tutorialOnce('practice');      // 처음 들어갈 때 한 번만
}

// 시간 종료·Done → 겹쳐 보기
function showOverlay() {
  const item = current();
  const record = currentRecord();
  openOverlay(refImage.src, refImage.style.filter, record.drawing, currentView());
  overlayCredit.replaceChildren(makeCredit(item));
  overlayProgress.textContent = progressText();
  overlayRecord.textContent = formatRecord(record);
  nextButton.textContent = hasNext() ? 'Next' : 'Finish';
  showScreen(overlayScreen);
  tutorialOnce('overlay');       // 처음 들어갈 때 한 번만
}

// 중단·끝 → 그린 장이 있으면 결과 화면, 없으면 자료 고르기 (고른 목록 유지)
function endSession() {
  stopTimer();
  cancelRecord();
  reset();
  setLocked(true);
  if (getRecords().length > 0) {
    showResults();
    showScreen(resultScreen);
  } else {
    showScreen(pickScreen);
  }
}

// 지금 장의 기록 남기기: 그림·원본·장 번호도 같이 (결과 화면용)
// 판을 잠근 뒤에 불러야 그리던 러프 획까지 들어감
function saveRecord(drawnSec, stopped) {
  endRecord(drawnSec, {
    stopped,
    drawing: getDrawing(),
    photoSrc: refImage.src,
    item: current(),
    sheetNo: sheetNumber(),
    sheetText: progressText(),
    attempt,
  });
}

// 자료 고르기 → 첫 장
// 연습 시작: 아래 막대 Next와 검색 영역 Next가 같이 씀
function startPractice() {
  if (getPicked().length === 0) return;
  clearRecords();
  startSession(getPicked(), shuffleOn);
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

// 지우개 크기 S·M·L (마지막 선택 저장)
function pickEraserSize(size) {
  eraserSize = size;
  localStorage.setItem('eraserSize', size);
  setEraserSize(size);
  sizeButtons.forEach((b) => b.classList.toggle('active', b.dataset.size === size));
}

sizeButtons.forEach((button) => {
  button.addEventListener('click', () => pickEraserSize(button.dataset.size));
});
pickEraserSize(eraserSize);

// Undo: 꺼져 있으면 버튼·Ctrl+Z 모두 동작 안 함
function doUndo() {
  if (undoOn) undo();
}

undoButton.addEventListener('click', doUndo);
document.getElementById('clear').addEventListener('click', clearAll);

// Undo 켜기/끄기 (그리는 중에도 바꿀 수 있음, 되돌리기 기록은 계속 저장)
function showUndoOn() {
  undoCheck.checked = undoOn;
  undoButton.disabled = !undoOn;
}

undoCheck.addEventListener('change', () => {
  undoOn = undoCheck.checked;
  localStorage.setItem('undoOn', undoOn ? 'on' : 'off');
  showUndoOn();
});
showUndoOn();

// Swap: 자료 틀과 그리기 판 좌우 바꾸기 (겹쳐 보기는 그대로)
function showSwap() {
  practiceScreen.classList.toggle('swapped', swapped);
  swapButton.classList.toggle('active', swapped);
}

swapButton.addEventListener('click', () => {
  swapped = !swapped;
  localStorage.setItem('swap', swapped ? 'on' : 'off');
  showSwap();
});
showSwap();

// Shuffle: 켜면 연습을 시작할 때 고른 목록의 복사본을 섞음 (고른 목록은 그대로)
const shuffleButton = document.getElementById('shuffle');
shuffleButton.classList.toggle('active', shuffleOn);
shuffleButton.addEventListener('click', () => {
  shuffleOn = !shuffleOn;
  localStorage.setItem('shuffle', shuffleOn ? 'on' : 'off');
  shuffleButton.classList.toggle('active', shuffleOn);
});

// 그리기 끝: 기록 남기고 잠근 뒤 겹쳐 보기
function finish(drawnSec) {
  stopTimer();
  setLocked(true);            // 그리던 러프 획도 판에 옮김
  saveRecord(drawnSec, false);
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

// Redraw: 같은 사진으로 연습 화면에 돌아가 시작 전 상태로
// 앞 회차 기록은 이미 기록 목록에 들어가 있어 그대로 남음 (cancelRecord는 지금 장 표시만 지움)
// 흑백·대비·반전·회전은 setAdjust를 부르지 않아 그대로, 격자·Swap·진행 표시도 그대로
function redraw() {
  attempt += 1;
  cancelRecord();
  reset();                                   // 판·되돌리기 기록 비움
  clock.textContent = formatTime(seconds);   // 그 장에서 고른 시간으로
  showState('ready');
  showScreen(practiceScreen);
}

document.getElementById('redraw').addEventListener('click', redraw);

// 건너뛰기: 겹쳐 보기 없이 다음 장 (목록에서 빼지 않음, 기록 없음)
skipButton.addEventListener('click', nextOrEnd);

// 연습 화면 Quit: 그리는 중·일시정지 중에 획이 있으면 그때까지 그린 시간으로 "(중단)" 기록
document.getElementById('stop').addEventListener('click', () => {
  if (state !== 'ready' && hasDrawn()) {
    const drawnSec = seconds - leftSeconds();   // 타이머를 멈추기 전에 남은 시간을 읽음
    stopTimer();
    setLocked(true);
    saveRecord(drawnSec, true);
  }
  endSession();
});

// 겹쳐 보기 Quit (이 장은 이미 기록됨)
document.getElementById('ov-stop').addEventListener('click', endSession);

// 결과 화면 New Session → 자료 고르기 (고른 목록 유지)
document.getElementById('new-session').addEventListener('click', () => showScreen(pickScreen));

// Save PNG: 내 그림만 + 아래 띠에 기록
document.getElementById('save-png').addEventListener('click', () => {
  saveRecordPng(currentRecord());
});

// 고정 단축키 (연습 화면에서만): 1 Rough, 2 Line, 3 Red Pen, E Eraser, Ctrl/Cmd+Z Undo, Space 시작·일시정지·이어서
// 글자는 e.code로 봄 (한글 입력 상태에서도 동작)
const TOOL_KEYS = { Digit1: 'rough', Digit2: 'line', Digit3: 'red', KeyE: 'eraser' };

// 입력칸에 글자를 치는 중인지
function isTyping(target) {
  return target instanceof Element && target.matches('textarea, input[type="text"], input[type="search"], input[type="password"]');
}

// 겹쳐 보기 단축키: R Redraw (입력칸·창·조합 키·꾹 누름은 무시)
document.addEventListener('keydown', (e) => {
  if (overlayScreen.hidden) return;
  if (document.querySelector('dialog[open]')) return;
  if (isTyping(e.target)) return;
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
  if (e.code === 'KeyR') redraw();
});

document.addEventListener('keydown', (e) => {
  if (practiceScreen.hidden) return;
  if (document.querySelector('dialog[open]')) return;   // 주의사항 창이 열려 있으면 단축키 안 씀
  // 입력칸에 글자를 칠 때는 무시
  if (isTyping(e.target)) return;

  // Ctrl+Z (Mac은 Cmd+Z)
  if ((e.ctrlKey || e.metaKey) && !e.shiftKey && !e.altKey && e.code === 'KeyZ') {
    e.preventDefault();
    doUndo();
    return;
  }
  // 다른 조합 키(Ctrl+1 탭 이동 등)는 브라우저에 맡김
  if (e.ctrlKey || e.metaKey || e.altKey) return;

  // Space: 버튼과 같은 일 (스크롤·포커스된 버튼 누르기는 막음, 꾹 누름은 무시)
  if (e.code === 'Space') {
    e.preventDefault();
    if (e.repeat) return;
    if (state === 'ready') startButton.click();
    else pauseButton.click();
    return;
  }

  const tool = TOOL_KEYS[e.code];
  if (tool) document.querySelector(`#tools [data-tool="${tool}"]`).click();
});

// 튜토리얼 [?]: 그 화면 사용법 다시 보기
document.getElementById('help-pick').addEventListener('click', () => showTutorial('pick', true));
document.getElementById('help-overlay').addEventListener('click', () => showTutorial('overlay', true));

// 연습 화면 [?]: 그리는 중이면 먼저 일시정지 (닫아도 일시정지 그대로)
document.getElementById('help-practice').addEventListener('click', () => {
  if (state === 'running') pauseButton.click();
  showTutorial('practice', true);
});

// 자료 고르기 튜토리얼: 처음 자동 검색이 끝난 뒤 (최대 3초 기다림, 그 전에 보이면 결과가 나올 때 버튼 자리가 바뀜)
// 그사이 다른 화면으로 갔으면 보이지 않음
const FIRST_WAIT = 3000;
Promise.race([firstSearch, new Promise((resolve) => setTimeout(resolve, FIRST_WAIT))]).then(() => {
  if (!pickScreen.hidden) tutorialOnce('pick');
});

// 좁은 화면 안내 띠: 창 폭이 900px보다 좁으면 처음 들어올 때 보여 줌. 닫으면 기억해서 다시 안 보임
const NARROW_WIDTH = 900;
const narrowNote = document.getElementById('narrow-note');
narrowNote.hidden = window.innerWidth >= NARROW_WIDTH || localStorage.getItem('narrowNote') === 'closed';
document.getElementById('narrow-close').addEventListener('click', () => {
  narrowNote.hidden = true;
  localStorage.setItem('narrowNote', 'closed');
});
