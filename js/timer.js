// 타이머 (직접 작성)
// 끝나는 시각을 기억해 두고, 0.25초마다 남은 시간을 다시 계산한다.
// setInterval 횟수를 세는 방식보다 정확하다 (탭이 느려져도 끝나는 시각은 그대로).

let timerId = null;

// sec초 동안 실행. onTick(남은 초)은 화면 표시용, onEnd()는 끝났을 때 한 번 호출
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

// 초를 "분:초" 글자로 (예: 90 → "1:30")
export function formatTime(sec) {
  const m = Math.floor(sec / 60);
  const s = String(sec % 60).padStart(2, '0');
  return `${m}:${s}`;
}
