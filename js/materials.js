// 자료 고르기: 검색 결과, 내 사진 올리기, 고른 자료 목록
import { searchImages } from './openverse.js';
import { searchUnsplash, trackDownload, getKey, saveKey, clearKey, UTM } from './unsplash.js';

const MAX_PICK = 20;                          // 검색 자료 최대 장수 (내 사진은 제한 없음)
const ND_LICENSES = ['by-nd', 'by-nc-nd'];    // 변경 금지 라이선스

const form = document.getElementById('search-form');
const queryInput = document.getElementById('query');
const resultsBox = document.getElementById('results');
const moreButton = document.getElementById('more');
const message = document.getElementById('pick-msg');
const dropZone = document.getElementById('drop');
const fileInput = document.getElementById('file');
const folderInput = document.getElementById('folder');
const pickedBar = document.querySelector('.picked-bar');
const expandButton = document.getElementById('expand');
const pickedBox = document.getElementById('picked');
const pickedCount = document.getElementById('picked-count');
const goButton = document.getElementById('go');
const limitMessage = document.getElementById('limit-msg');
let limitTimer = null;
const sourceButtons = document.querySelectorAll('#sources button');
const unsplashButton = document.querySelector('#sources [data-source="unsplash"]');
const keyInput = document.getElementById('unsplash-key');
const keyStatus = document.getElementById('key-status');
const suggestLine = document.getElementById('suggest');

const picked = [];         // 고른 자료 (연습 순서)
const cards = new Map();   // id → 썸네일 카드

let query = '';            // 검색어
let page = 0;              // 불러온 쪽 수
let pageCount = 0;         // 전체 쪽 수
let myPhotoNumber = 0;     // 내 사진 번호
let source = 'openverse';        // 고른 출처
let searchSource = 'openverse';  // 지금 결과의 출처 (더 보기용)
const tracked = new Set();       // 다운로드 집계한 Unsplash 사진

// 라이선스 이름 (by-nd 2.0 → "CC BY-ND 2.0")
function licenseName(license, version) {
  if (license === 'cc0') return 'CC0';
  if (license === 'pdm') return '퍼블릭 도메인';
  return `CC ${license.toUpperCase()} ${version || ''}`.trim();
}

// Openverse 결과 → 자료
function fromOpenverse(r) {
  return {
    id: r.id,
    src: r.url,                 // 원본
    thumb: r.thumbnail,         // 썸네일
    title: r.title || '제목 없음',
    creator: r.creator || '저작자 미상',
    license: licenseName(r.license, r.license_version),
    licenseUrl: r.license_url,
    nd: ND_LICENSES.includes(r.license),
  };
}

// Unsplash 결과 → 자료 (urls 그대로 핫링크)
function fromUnsplash(r) {
  return {
    id: `unsplash-${r.id}`,
    src: r.urls.regular,
    thumb: r.urls.small,
    title: r.alt_description || 'Unsplash 사진',   // alt용 (화면에는 안 씀)
    creator: r.user.name,
    creatorUrl: r.user.links.html + UTM,
    unsplash: true,
    downloadLocation: r.links.download_location,
    license: 'Unsplash License',
    licenseUrl: 'https://unsplash.com/license',
    nd: false,
  };
}

// 내 사진 → 자료 (브라우저 안에서만 쓰는 주소)
function fromFile(file) {
  const url = URL.createObjectURL(file);
  myPhotoNumber += 1;
  return {
    id: `my-${myPhotoNumber}`,
    src: url,
    thumb: url,
    title: file.name,
    creator: '내 사진',
    license: null,
    licenseUrl: null,
    nd: false,                  // 내 사진은 항상 허용
  };
}

// 새 탭 링크
function makeLink(text, href) {
  const link = document.createElement('a');
  link.textContent = text;
  link.href = href;
  link.target = '_blank';
  link.rel = 'noopener';
  return link;
}

// 저작자 표시 한 줄 (글자로만 넣음)
export function makeCredit(item) {
  const line = document.createElement('span');
  if (item.unsplash) {
    // Unsplash 형식: Photo by 이름 on Unsplash · Unsplash License
    line.append('Photo by ', makeLink(item.creator, item.creatorUrl),
      ' on ', makeLink('Unsplash', `https://unsplash.com/${UTM}`),
      ' · ', makeLink(item.license, item.licenseUrl));
    return line;
  }
  // 제목 · 저작자 · 라이선스
  line.append(`${item.title} · ${item.creator}`);
  if (item.license) line.append(' · ', makeLink(item.license, item.licenseUrl));
  return line;
}

function isPicked(id) {
  return picked.some((item) => item.id === id);
}

function isMyPhoto(item) {
  return item.id.startsWith('my-');
}

// 고른 검색 자료 장수
function searchCount() {
  return picked.filter((item) => !isMyPhoto(item)).length;
}

// 막대 위에 2.5초 알림
function showToast(text) {
  limitMessage.textContent = text;
  limitMessage.hidden = false;
  clearTimeout(limitTimer);
  limitTimer = setTimeout(() => { limitMessage.hidden = true; }, 2500);
}

// 고르기. 검색 자료가 20장 차면 false (내 사진은 제한 없음)
function pick(item) {
  if (!isMyPhoto(item) && searchCount() >= MAX_PICK) {
    showToast(`검색 자료는 최대 ${MAX_PICK}장까지 고를 수 있습니다.`);
    return false;
  }
  picked.push(item);
  message.textContent = '';
  // Unsplash: 처음 고를 때 한 번만 다운로드 집계
  if (item.unsplash && !tracked.has(item.id)) {
    tracked.add(item.id);
    trackDownload(item.downloadLocation);
  }
  return true;
}

// 빼기
function unpick(id) {
  const index = picked.findIndex((item) => item.id === id);
  if (index === -1) return;
  const [item] = picked.splice(index, 1);
  if (isMyPhoto(item)) URL.revokeObjectURL(item.src);   // 내 사진 주소 정리
  message.textContent = '';
}

// 고른 목록과 고름 표시 다시 그리기
function renderPicked() {
  pickedBox.replaceChildren();
  picked.forEach((item) => {
    const box = document.createElement('div');
    box.className = 'mini';

    const img = document.createElement('img');
    img.src = item.thumb;
    img.alt = item.title;
    img.loading = 'lazy';    // 보일 때만 불러오기

    const remove = document.createElement('button');
    remove.textContent = '×';
    remove.title = '빼기';
    remove.addEventListener('click', () => {
      unpick(item.id);
      renderPicked();
    });

    box.append(img, remove);
    pickedBox.append(box);
  });

  const searched = searchCount();
  pickedCount.textContent = `Search ${searched}/${MAX_PICK} · Mine ${picked.length - searched}`;
  goButton.disabled = picked.length === 0;
  cards.forEach((card, id) => card.classList.toggle('picked', isPicked(id)));
}

// 썸네일 카드 만들기
function addCard(item) {
  const card = document.createElement('figure');
  card.className = 'card';

  const img = document.createElement('img');
  img.src = item.thumb;
  img.alt = item.title;
  img.loading = 'lazy';
  // 썸네일 실패 시 카드 빼기
  img.onerror = () => {
    card.remove();
    cards.delete(item.id);
    if (isPicked(item.id)) {
      unpick(item.id);
      renderPicked();
    }
  };
  card.append(img);

  if (item.nd) {
    const badge = document.createElement('span');
    badge.className = 'badge';
    badge.textContent = '변경 금지';
    card.append(badge);
  }

  const caption = document.createElement('figcaption');
  caption.append(makeCredit(item));
  card.append(caption);

  card.addEventListener('click', (event) => {
    if (event.target.closest('a')) return;    // 링크 클릭은 무시
    if (isPicked(item.id)) unpick(item.id);
    else pick(item);
    renderPicked();
  });

  cards.set(item.id, card);
  resultsBox.append(card);
}

// 오류 안내 문구
function errorText(status) {
  if (searchSource === 'unsplash' && status === '401') return 'Unsplash 키가 맞지 않습니다. 키를 확인해 주십시오';
  if (searchSource === 'unsplash' && status === '403') return 'Unsplash 시간당 요청 한도를 넘었습니다. 잠시 후 다시 하거나 Openverse로 검색하십시오';
  if (status === '429') return '요청이 너무 많습니다. 잠시 후 다시 검색하십시오';
  return '검색하지 못했습니다. 잠시 후 다시 시도하십시오';
}

// 다음 쪽 불러오기 (지금 결과의 출처로)
// quiet: 처음 열 때 자동 검색. 실패·결과 없음이어도 문구 없이 빈 화면
async function loadNextPage(quiet = false) {
  moreButton.hidden = true;
  message.textContent = '불러오는 중…';
  try {
    const isUnsplash = searchSource === 'unsplash';
    const data = isUnsplash ? await searchUnsplash(query, page + 1) : await searchImages(query, page + 1);
    page += 1;
    pageCount = data.pageCount;
    data.results.forEach((r) => addCard(isUnsplash ? fromUnsplash(r) : fromOpenverse(r)));
    renderPicked();      // 고름 표시
    message.textContent = cards.size === 0 && !quiet ? '결과가 없습니다' : '';
  } catch (error) {
    message.textContent = quiet ? '' : errorText(error.message);
  }
  if (quiet && cards.size === 0) suggestLine.hidden = true;
  moreButton.hidden = page === 0 || page >= pageCount;
}

// 새 검색 (고른 자료는 유지)
function startSearch(text, quiet = false) {
  query = text;
  searchSource = source;
  page = 0;
  pageCount = 0;
  cards.clear();
  resultsBox.replaceChildren();
  suggestLine.hidden = !quiet;        // "추천: 검색어"는 자동 검색 때만
  suggestLine.textContent = `추천: ${text}`;
  return loadNextPage(quiet);         // 끝날 때를 알 수 있게 Promise를 돌려줌
}

form.addEventListener('submit', (event) => {
  event.preventDefault();               // 새로고침 막기
  const text = queryInput.value.trim();
  if (text) startSearch(text);
});

moreButton.addEventListener('click', () => loadNextPage());

// 랜덤 검색어 (사람 전신 동작. Openverse 사진+세로 조건으로 결과 수·첫 20장을 확인해 고름, v1.8)
const RANDOM_TERMS = ['dancer', 'ballet', 'contemporary dance', 'figure skating', 'gymnast'];
// 처음 자동 검색은 ballet 빼고 (Unsplash에서도 그림·신발 사진이 섞임)
const FIRST_TERMS = RANDOM_TERMS.filter((term) => term !== 'ballet');
let lastTerm = '';

// 목록(기본 RANDOM_TERMS)에서 바로 앞 검색어는 빼고 하나 고르기
function randomTerm(list = RANDOM_TERMS) {
  const choices = list.filter((term) => term !== lastTerm);
  lastTerm = choices[Math.floor(Math.random() * choices.length)];
  return lastTerm;
}

// 🎲: 검색창에 넣고 바로 검색
document.getElementById('random').addEventListener('click', () => {
  queryInput.value = randomTerm();
  startSearch(queryInput.value);
});

// 검색 출처 고르기
function setSource(name) {
  source = name;
  sourceButtons.forEach((b) => b.classList.toggle('active', b.dataset.source === name));
}

sourceButtons.forEach((button) => {
  button.addEventListener('click', () => setSource(button.dataset.source));
});

// 키가 있으면 Unsplash 기본, 없으면 Unsplash 막기
function updateKeyState() {
  const hasKey = getKey() !== '';
  unsplashButton.disabled = !hasKey;
  keyStatus.textContent = hasKey ? 'Key saved' : '';
  setSource(hasKey ? 'unsplash' : 'openverse');
}

document.getElementById('key-save').addEventListener('click', () => {
  const key = keyInput.value.trim();
  if (!key) return;
  saveKey(key);
  keyInput.value = '';     // 화면에 남기지 않음
  updateKeyState();
});

document.getElementById('key-clear').addEventListener('click', () => {
  clearKey();
  keyInput.value = '';
  updateKeyState();
});

// 키 받는 법 창: [?]를 누를 때만 (주의사항 창과 같은 dialog, Close·Esc로 닫힘)
const keyGuide = document.getElementById('key-guide');
document.getElementById('key-help').addEventListener('click', () => keyGuide.showModal());
document.getElementById('key-guide-close').addEventListener('click', () => keyGuide.close());

updateKeyState();

// 처음 열 때 한 번만: 랜덤 검색어로 자동 검색 (키가 있으면 Unsplash, 없으면 Openverse = 위에서 정한 출처)
// 이 파일은 페이지를 열 때 한 번만 실행되므로 New Session·Quit으로 돌아와도 다시 검색하지 않음
queryInput.value = randomTerm(FIRST_TERMS);
export const firstSearch = startSearch(queryInput.value, true);   // 끝나면 자료 고르기 튜토리얼 (main.js)

// 내 사진 추가 (읽힌 순서 그대로). 추가한 장수를 돌려줌
function addFiles(files) {
  let count = 0;
  for (const file of files) {
    if (!file.type.startsWith('image/')) continue;   // 이미지만
    pick(fromFile(file));
    count += 1;
  }
  renderPicked();
  return count;
}

fileInput.addEventListener('change', () => {
  addFiles(fileInput.files);
  fileInput.value = '';                 // 같은 파일 다시 고르기 허용
});

// 폴더 넣기 (하위 폴더 포함)
folderInput.addEventListener('change', () => {
  if (addFiles(folderInput.files) === 0) showToast('이미지가 없는 폴더입니다');
  folderInput.value = '';
});

// 고른 목록 막대 펼치기/접기
expandButton.addEventListener('click', () => {
  const open = pickedBar.classList.toggle('open');
  expandButton.textContent = open ? 'Collapse' : 'Expand';
});

dropZone.addEventListener('dragover', (event) => {
  event.preventDefault();               // drop 허용
  dropZone.classList.add('over');
});
dropZone.addEventListener('dragleave', () => dropZone.classList.remove('over'));
dropZone.addEventListener('drop', (event) => {
  event.preventDefault();
  dropZone.classList.remove('over');
  addFiles(event.dataTransfer.files);
});

// 밖에 놓아도 파일이 열리지 않게
window.addEventListener('dragover', (event) => event.preventDefault());
window.addEventListener('drop', (event) => event.preventDefault());

export function getPicked() {
  return picked;
}

// 자료를 틀에 표시. 원본 실패 시 썸네일로
export function showInFrame(item, img, creditBox) {
  img.onerror = () => {
    img.onerror = null;                 // 한 번만 바꿈
    img.src = item.thumb;
  };
  img.src = item.src;
  img.alt = item.title;
  creditBox.replaceChildren(makeCredit(item));
}

renderPicked();
