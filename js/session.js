// 연속 연습: 자료 목록과 현재 번호

let list = [];
let index = 0;

// 고른 목록을 복사해서 시작
export function startSession(items) {
  list = items.slice();
  index = 0;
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
