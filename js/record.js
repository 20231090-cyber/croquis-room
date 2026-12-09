// 기록: 장마다 그린 날짜·시각, 실제로 그린 시간, 정한 시간 (+ 결과 화면용 내 그림·원본)
// 이번 연습 동안 메모리에만 둠 (새로고침·새 연습이면 지워짐). PNG 띠와 결과 화면에서 꺼내 씀
import { formatTime } from './timer.js';

let records = [];     // 이번 연습의 기록 (끝난 장만)
let current = null;   // 지금 장의 기록

// 새 연습 시작
export function clearRecords() {
  records = [];
  current = null;
}

// 타이머 시작 때 (Start 또는 첫 획)
export function startRecord(limitSec) {
  current = { startedAt: new Date(), drawnSec: 0, limitSec };
}

// 그린 시간이 정해지면 (시간 끝, Done, 그리다 Quit)
// extra: 결과 화면용 { stopped 중단 여부, drawing 내 그림, photoSrc 원본 주소, item 자료, sheetNo 장 번호, sheetText "3/5", attempt 회차 }
export function endRecord(drawnSec, extra) {
  if (!current) return null;
  Object.assign(current, extra, { drawnSec });
  records.push(current);
  return current;
}

// 이번 연습에서 그린 시간 합계(초)
export function totalSeconds() {
  return records.reduce((sum, r) => sum + r.drawnSec, 0);
}

// 기록 버리기 (Restart, 새 장, Redraw)
// 지금 장을 가리키는 것만 지움. 이미 records에 넣은 기록은 그대로 남음
export function cancelRecord() {
  current = null;
}

// 지금 장의 기록 (없으면 null)
export function currentRecord() {
  return current;
}

// 이번 연습의 모든 기록 (복사본)
export function getRecords() {
  return records.slice();
}

// 두 자리 숫자 (9 → "09")
function two(n) {
  return String(n).padStart(2, '0');
}

// 날짜 "2026-12-09"
function dateText(d) {
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}

// 다시 그린 회차 → " · 2회차" (1회차면 빈 글)
function attemptText(record) {
  return record.attempt > 1 ? ` · ${record.attempt}회차` : '';
}

// 기록 → "2026-12-09 18:50 · 1:24 / 2:00" (그리다 Quit한 장은 끝에 " (중단)")
// 다시 그린 그림은 시각 뒤에 "1장 · 2회차" → "2026-12-09 18:50 · 1장 · 2회차 · 1:24 / 2:00"
export function formatRecord(record) {
  const d = record.startedAt;
  const time = `${two(d.getHours())}:${two(d.getMinutes())}`;
  const sheet = record.attempt > 1 ? ` · ${record.sheetNo}장${attemptText(record)}` : '';
  const stopped = record.stopped ? ' (중단)' : '';
  return `${dateText(d)} ${time}${sheet} · ${formatTime(record.drawnSec)} / ${formatTime(record.limitSec)}${stopped}`;
}

// PNG 파일 이름 → "croquis-2026-12-09-1850-03.png" (끝은 장 번호, 2회차부터 "-03-2")
export function recordFileName(record, sheetNo) {
  const d = record.startedAt;
  const attempt = record.attempt > 1 ? `-${record.attempt}` : '';
  return `croquis-${dateText(d)}-${two(d.getHours())}${two(d.getMinutes())}-${two(sheetNo)}${attempt}.png`;
}

// 한 장 PNG 그림 아래 글 → "3/5 · 1:24 / 2:00" (다시 그린 그림은 "3/5 · 2회차 · ...", 중단이면 끝에 " (중단)")
export function formatShort(record) {
  const stopped = record.stopped ? ' (중단)' : '';
  return `${record.sheetText}${attemptText(record)} · ${formatTime(record.drawnSec)} / ${formatTime(record.limitSec)}${stopped}`;
}

// 장수 → "5장", 다시 그린 그림이 있으면 "1장 · 그림 2개" (장수는 사진 수)
export function countText(list) {
  const sheets = new Set(list.map((r) => r.sheetNo)).size;
  return sheets === list.length ? `${sheets}장` : `${sheets}장 · 그림 ${list.length}개`;
}

// 한 장 PNG 맨 위 → "2026-12-09 18:50 · 5장 · 총 6:40" (첫 장 시작 시각)
export function formatSession(list) {
  const d = list[0].startedAt;
  const time = `${two(d.getHours())}:${two(d.getMinutes())}`;
  const total = list.reduce((sum, r) => sum + r.drawnSec, 0);
  return `${dateText(d)} ${time} · ${countText(list)} · 총 ${formatTime(total)}`;
}

// 한 장 PNG 파일 이름 → "croquis-sheet-2026-12-09-1850.png" (첫 장 시작 시각)
export function sheetFileName(list) {
  const d = list[0].startedAt;
  return `croquis-sheet-${dateText(d)}-${two(d.getHours())}${two(d.getMinutes())}.png`;
}
