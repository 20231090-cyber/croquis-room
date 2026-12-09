// 결과 화면: 이번 연습에서 그린 장을 카드로 모아 보기 + 저장
// 원본 사진은 <img>로만 보여 주고 캔버스에 합치지 않음
import { getRecords, formatRecord, totalSeconds } from './record.js';
import { formatTime } from './timer.js';
import { makeCredit } from './materials.js';
import { saveRecordPng } from './save.js';

const SAVE_GAP = 300;     // Save All: 한 장씩 받는 간격(ms), 브라우저가 막지 않게

const title = document.getElementById('result-title');
const list = document.getElementById('result-list');
const saveAllButton = document.getElementById('save-all');

// 카드 하나: 내 그림 + 원본(작게) / 기록 + 저장 버튼 / 저작자
function makeCard(record) {
  const card = document.createElement('div');
  card.className = 'result-card';

  const images = document.createElement('div');
  images.className = 'result-images';
  const mine = document.createElement('img');
  mine.className = 'result-mine';
  mine.src = record.drawing;
  mine.alt = '내 그림';
  const photo = document.createElement('img');
  photo.className = 'result-photo';
  photo.src = record.photoSrc;
  photo.alt = record.item.title;
  images.append(mine, photo);

  const info = document.createElement('div');
  info.className = 'result-info';
  const text = document.createElement('span');
  text.textContent = `${record.sheetText} · ${formatRecord(record)}`;
  const save = document.createElement('button');
  save.className = 'icon-btn';
  save.title = 'Save PNG';
  save.setAttribute('aria-label', 'Save PNG');
  save.innerHTML = '<svg class="icon"><use href="#i-download" /></svg>';
  save.addEventListener('click', () => saveRecordPng(record));
  info.append(text, save);

  const credit = document.createElement('p');
  credit.className = 'credit';
  credit.append(makeCredit(record.item));

  card.append(images, info, credit);
  return card;
}

// 결과 화면 채우기
export function showResults() {
  const records = getRecords();
  title.textContent = `이번 연습 결과 · ${records.length}장 · 총 ${formatTime(totalSeconds())}`;
  list.replaceChildren(...records.map(makeCard));
  saveAllButton.disabled = false;
}

// Save All: 그린 장을 순서대로 하나씩 (받는 동안 버튼 막음)
saveAllButton.addEventListener('click', () => {
  const records = getRecords();
  saveAllButton.disabled = true;
  records.forEach((record, i) => {
    setTimeout(() => {
      saveRecordPng(record);
      if (i === records.length - 1) saveAllButton.disabled = false;
    }, i * SAVE_GAP);
  });
});
