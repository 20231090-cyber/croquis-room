// 타이머: 끝나는 시각 기준으로 0.25초마다 남은 시간 계산

let timerId = null;

// sec초 동안 실행. onTick(남은 초), onEnd() 호출
export function startTimer(sec, onTick, onEnd) {
  stopTimer();
  const endTime = Date.now() + sec * 1000;
  onTick(sec);

  timerId = setInterval(() => {
    const left = Math.ceil((endTime - Date.now()) / 1000);
    if (left <= 0) {
      stopTimer();
      onTick(0);
      onEnd();
    } else {
      onTick(left);
    }
  }, 250);
}

export function stopTimer() {
  clearInterval(timerId);
  timerId = null;
}

// 초 → "분:초" (90 → "1:30")
export function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}
