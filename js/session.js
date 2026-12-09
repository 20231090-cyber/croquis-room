// 연속 연습: 자료 목록과 현재 번호

let list = [];
let index = 0;

// 고른 목록을 복사해서 시작. shuffle이면 복사본만 섞음
export function startSession(items, shuffle) {
  list = items.slice();
  if (shuffle) shuffleList(list);
  index = 0;
}

// 섞기 (Fisher–Yates: 뒤에서부터 앞쪽 아무 칸과 바꿈)
function shuffleList(array) {
  for (let i = array.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [array[i], array[j]] = [array[j], array[i]];
  }
}

export function current() {
  return list[index];
}

export function hasNext() {
  return index < list.length - 1;
}

export function goNext() {
  index += 1;
}

// 지금 장 번호 (1부터)
export function sheetNumber() {
  return index + 1;
}

// 진행 표시 (3/20)
export function progressText() {
  return `${index + 1}/${list.length}`;
}
