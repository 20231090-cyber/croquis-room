// 타이머: 끝나는 시각 기준으로 0.25초마다 남은 시간 계산. 일시정지·이어하기 가능

let timerId = null;
let endTime = 0;      // 끝나는 시각(ms)
let leftMs = 0;       // 멈춘 동안 남은 시간(ms)
let tick = null;      // onTick(남은 초)
let end = null;       // onEnd()

// sec초 동안 실행. onTick(남은 초), onEnd() 호출
export function startTimer(sec, onTick, onEnd) {
  stopTimer();
  tick = onTick;
  end = onEnd;
  leftMs = sec * 1000;
  run();
}

// 남은 시간(leftMs)부터 돌리기
function run() {
  endTime = Date.now() + leftMs;
  tick(Math.ceil(leftMs / 1000));

  timerId = setInterval(() => {
    const left = Math.ceil((endTime - Date.now()) / 1000);
    if (left <= 0) {
      stopTimer();
      tick(0);
      end();
    } else {
      tick(left);
    }
  }, 250);
}

// 일시정지: 남은 시간을 기억하고 멈춤
export function pauseTimer() {
  if (timerId === null) return;
  leftMs = endTime - Date.now();
  stopTimer();
}

// 이어하기: 기억한 남은 시간부터
export function resumeTimer() {
  if (timerId !== null) return;
  run();
}

export function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

// 남은 초 (화면 시계와 같은 값)
export function leftSeconds() {
  const ms = timerId === null ? leftMs : endTime - Date.now();
  return Math.max(0, Math.ceil(ms / 1000));
}

// 초 → "분:초" (90 → "1:30")
export function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}
