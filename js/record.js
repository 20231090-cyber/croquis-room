// 기록: 장마다 그린 날짜·시각, 실제로 그린 시간, 정한 시간
// 이번 연습 동안 메모리에만 둠 (새로고침·새 연습이면 지워짐). v1.7에서 PNG에 새길 때 꺼내 씀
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

// 그린 시간이 정해지면 (시간 끝 또는 Done)
export function endRecord(drawnSec) {
  if (!current) return null;
  current.drawnSec = drawnSec;
  records.push(current);
  return current;
}

// 기록 버리기 (Restart, 새 장)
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

// 기록 → "2026-12-09 18:50 · 1:24 / 2:00"
export function formatRecord(record) {
  const d = record.startedAt;
  const two = (n) => String(n).padStart(2, '0');
  const date = `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
  const time = `${two(d.getHours())}:${two(d.getMinutes())}`;
  return `${date} ${time} · ${formatTime(record.drawnSec)} / ${formatTime(record.limitSec)}`;
}
