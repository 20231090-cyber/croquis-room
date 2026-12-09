// 튜토리얼: 화면 전체를 반투명 레이어로 덮고, 설명할 버튼만 구멍처럼 밝게 + 번호·설명·화살표
// 라이브러리 없이 만듦 (intro.js는 AGPL이라 안 씀)
// 위치는 버튼의 실제 자리(getBoundingClientRect)로 매 프레임 다시 계산 → Swap·창 크기·스크롤이 바뀌어도 맞음

// 화면별 단계
// sel: 밝게 할 요소 (여러 개면 묶어서 구멍 하나), side: 설명을 붙일 쪽(bottom·top·left·right)
// gap: 구멍에서 떨어진 거리, shift: 옆으로 비킨 거리 (설명끼리 겹치지 않게)
const TOURS = {
  pick: [
    { sel: '.search-row', text: '검색하거나 🎲로 추천 사진', side: 'bottom', gap: 70, shift: 200 },
    { sel: '.pick-local .drop', text: '내 사진·폴더 넣기', side: 'bottom', gap: 50 },
    { sel: '#results .card:first-child', text: '눌러서 고르기', side: 'right', gap: 30 },
    { sel: '#go', text: 'Next로 연습 시작', side: 'top', gap: 50 },
  ],
  practice: [
    { sel: '#times', text: '시간 고르기', side: 'bottom', gap: 60 },
    { sel: '#start:not([hidden]), #pause:not([hidden])', text: '그리면 바로 시작 (▶도 됩니다)', side: 'left', gap: 40 },
    { sel: '#tools', text: '펜·지우개 (1·2·3·E)', side: 'bottom', gap: 110 },
    { sel: '.col-bar:has(#gray)', text: '흑백·대비·반전·회전·격자', side: 'bottom', gap: 220 },
    { sel: '#swap', text: '좌우 바꾸기', side: 'right', gap: 70 },
  ],
  overlay: [
    { sel: 'label:has(#ov-scale), label:has(#ov-rotate)', text: '드래그로 옮기고 크기·회전 맞추기', side: 'right', gap: 40, shift: 25 },
    { sel: 'label:has(#ov-fade)', text: '사진 흐리게', side: 'right', gap: 40, shift: 29 },
    { sel: '#mode-red', text: '틀린 곳 표시', side: 'right', gap: 250, shift: 44 },
    { sel: '#save-png', text: '저장', side: 'right', gap: 40 },
    { sel: '#redraw', text: '같은 사진 다시 그리기', side: 'left', gap: 60 },
    { sel: '#next', text: '다음 장', side: 'bottom', gap: 15, shift: 167 },
  ],
};

// 자료 고르기 튜토리얼 아래 상자: 주의사항 3가지 (전체 7가지는 index.html의 #notices 창)
const PICK_NOTES = [
  '사진은 공개 이미지 검색 결과입니다. 거르기를 하고 있지만 의도하지 않은 사진이나 보기 불편할 수 있는 사진(벌레 등)이 섞일 수 있습니다.',
  '내 사진과 폴더는 서버로 보내지 않고 브라우저 안에서만 씁니다.',
  '연습 결과는 새로고침하면 사라지니 Save로 저장하십시오.',
];

// 주의사항 전체 보기 창 (<dialog>): 닫기 버튼, Esc
const noticeBox = document.getElementById('notices');
document.getElementById('notices-close').addEventListener('click', () => noticeBox.close());

// 본 화면 기억 (localStorage)
const KEYS = { pick: 'tutorialPick', practice: 'tutorialPractice', overlay: 'tutorialOverlay' };

const PAD = 4;     // 구멍을 버튼보다 넓게
const EDGE = 8;    // 설명이 화면 밖으로 나가지 않게 남길 여백
const SVG_NS = 'http://www.w3.org/2000/svg';

let layer = null;  // 열려 있는 레이어 (없으면 null)
let tourName = '';
let parts = [];    // 단계마다 { step, hole, ring, line, label }
let frame = 0;

// 요소들을 감싸는 사각형. 보이는 요소가 없으면 null
function boxOf(sel) {
  const rects = [...document.querySelectorAll(sel)]
    .map((el) => el.getBoundingClientRect())
    .filter((r) => r.width > 0 && r.height > 0);
  if (rects.length === 0) return null;
  return {
    left: Math.min(...rects.map((r) => r.left)),
    top: Math.min(...rects.map((r) => r.top)),
    right: Math.max(...rects.map((r) => r.right)),
    bottom: Math.max(...rects.map((r) => r.bottom)),
  };
}

// SVG 요소 만들기 / 속성 넣기
function svgEl(tag, attrs) {
  const el = document.createElementNS(SVG_NS, tag);
  setAttrs(el, attrs);
  return el;
}

function setAttrs(el, attrs) {
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
}

function clamp(v, min, max) {
  return Math.min(Math.max(v, min), max);
}

// 구멍·설명·화살표 자리 잡기 (매 프레임)
function place() {
  const width = document.documentElement.clientWidth;
  const height = document.documentElement.clientHeight;

  parts.forEach(({ step, hole, ring, line, label }) => {
    const box = boxOf(step.sel);
    [hole, ring, line].forEach((el) => { el.style.display = box ? '' : 'none'; });
    label.hidden = !box;
    if (!box) return;

    // 구멍 (버튼보다 PAD만큼 넓게)
    const rect = { x: box.left - PAD, y: box.top - PAD, width: box.right - box.left + PAD * 2, height: box.bottom - box.top + PAD * 2 };
    setAttrs(hole, rect);
    setAttrs(ring, rect);

    // 설명 위치
    const cx = (box.left + box.right) / 2;
    const cy = (box.top + box.bottom) / 2;
    const lw = label.offsetWidth;
    const lh = label.offsetHeight;
    const shift = step.shift || 0;
    let lx;
    let ly;
    if (step.side === 'right') {
      lx = box.right + PAD + step.gap;
      ly = cy + shift - lh / 2;
    } else if (step.side === 'left') {
      lx = box.left - PAD - step.gap - lw;
      ly = cy + shift - lh / 2;
    } else if (step.side === 'top') {
      lx = cx + shift - lw / 2;
      ly = box.top - PAD - step.gap - lh;
    } else {
      lx = cx + shift - lw / 2;
      ly = box.bottom + PAD + step.gap;
    }
    lx = clamp(lx, EDGE, width - lw - EDGE);
    ly = clamp(ly, EDGE, height - lh - EDGE);
    label.style.left = `${lx}px`;
    label.style.top = `${ly}px`;

    // 화살표: 설명 → 구멍 가장자리
    // 위·아래 설명은 구멍 너비 안에서 설명 가운데를 겨눔 → 옆으로 옮긴 설명도 화살표가 곧게 섬
    const aimX = clamp(lx + lw / 2, box.left + 12, box.right - 12);
    let arrow;
    if (step.side === 'right') {
      arrow = { x1: lx, y1: ly + lh / 2, x2: box.right + PAD + 4, y2: cy };
    } else if (step.side === 'left') {
      arrow = { x1: lx + lw, y1: ly + lh / 2, x2: box.left - PAD - 4, y2: cy };
    } else if (step.side === 'top') {
      arrow = { x1: lx + lw / 2, y1: ly + lh, x2: aimX, y2: box.top - PAD - 4 };
    } else {
      arrow = { x1: lx + lw / 2, y1: ly, x2: aimX, y2: box.bottom + PAD + 4 };
    }
    setAttrs(line, arrow);
  });

  frame = requestAnimationFrame(place);
}

// 튜토리얼 열기 (처음 들어갈 때, [?] 버튼이면 fromHelp = true)
export function showTutorial(name, fromHelp = false) {
  if (layer) return;
  const steps = TOURS[name].filter((step) => boxOf(step.sel));   // 지금 안 보이는 단계는 뺌
  if (steps.length === 0) return;
  tourName = name;

  // 레이어: 화면 전체를 덮어 아래 화면이 눌리지 않게
  layer = document.createElement('div');
  layer.className = 'tour';
  layer.setAttribute('role', 'dialog');
  layer.setAttribute('aria-modal', 'true');
  layer.setAttribute('aria-label', '사용법');

  // SVG: 반투명 판에 mask로 구멍 뚫기 + 화살표 끝 모양
  const svg = svgEl('svg', { class: 'tour-svg' });
  const defs = svgEl('defs', {});
  const mask = svgEl('mask', { id: 'tour-mask', maskUnits: 'userSpaceOnUse', x: 0, y: 0, width: '100%', height: '100%' });   // 화면 전체 기준
  mask.append(svgEl('rect', { width: '100%', height: '100%', fill: '#fff' }));
  const marker = svgEl('marker', { id: 'tour-head', viewBox: '0 0 10 10', refX: 8, refY: 5, markerWidth: 8, markerHeight: 8, orient: 'auto' });
  marker.append(svgEl('path', { d: 'M0 0L10 5L0 10z', fill: '#fff' }));
  defs.append(mask, marker);
  svg.append(defs, svgEl('rect', { class: 'tour-shade', width: '100%', height: '100%', mask: 'url(#tour-mask)' }));
  // 화살표도 같은 mask: 다른 구멍을 지나가는 부분은 안 그려서 버튼을 가리지 않음
  const lines = svgEl('g', { mask: 'url(#tour-mask)' });
  svg.append(lines);
  layer.append(svg);

  // 단계마다 구멍(mask 안 검은 사각형)·테두리·화살표·번호와 설명
  parts = steps.map((step, i) => {
    const hole = svgEl('rect', { rx: 8, fill: '#000' });
    const ring = svgEl('rect', { rx: 8, class: 'tour-ring' });
    const line = svgEl('line', { class: 'tour-line', 'marker-end': 'url(#tour-head)' });
    mask.append(hole);
    svg.append(ring);
    lines.append(line);

    const label = document.createElement('div');
    label.className = 'tour-label';
    const num = document.createElement('span');
    num.className = 'tour-num';
    num.textContent = i + 1;
    label.append(num, step.text);
    layer.append(label);
    return { step, hole, ring, line, label };
  });

  // 화면 가운데 아래: (자료 고르기) 주의사항 3가지 → ([?]) 주의사항 전체 보기 → 닫는 방법
  const foot = document.createElement('div');
  foot.className = 'tour-foot';
  if (name === 'pick') {
    const notes = document.createElement('ul');
    notes.className = 'tour-notes';
    PICK_NOTES.forEach((text) => {
      const item = document.createElement('li');
      item.textContent = text;
      notes.append(item);
    });
    foot.append(notes);
  }
  if (fromHelp) {
    const more = document.createElement('button');
    more.type = 'button';
    more.className = 'tour-more';
    more.textContent = '주의사항 전체 보기';
    more.addEventListener('click', (event) => {
      event.stopPropagation();     // 레이어 클릭(닫기)과 따로
      closeTutorial();
      noticeBox.showModal();       // 모달 창: 아래 화면은 눌리지 않고 Esc로 닫힘
    });
    foot.append(more);
  }
  const tip = document.createElement('p');
  tip.className = 'tour-tip';
  tip.textContent = '아무 곳이나 누르거나 Esc로 닫기';
  foot.append(tip);
  layer.append(foot);

  layer.addEventListener('click', closeTutorial);
  if (document.activeElement instanceof HTMLElement) document.activeElement.blur();   // 눌린 버튼에 Space가 가지 않게
  document.body.append(layer);
  place();
}

// 닫기: 본 화면으로 기억
export function closeTutorial() {
  if (!layer) return;
  cancelAnimationFrame(frame);
  layer.remove();
  layer = null;
  parts = [];
  localStorage.setItem(KEYS[tourName], 'seen');
}

// 처음 들어갈 때 한 번만
export function tutorialOnce(name) {
  if (localStorage.getItem(KEYS[name]) !== 'seen') showTutorial(name);
}

// 열려 있는 동안 키는 모두 막음 (단축키·Space 포함), Esc만 닫기
// window의 캡처 단계에서 먼저 받아 아래 화면의 단축키까지 가지 않게 함
window.addEventListener('keydown', (e) => {
  if (!layer) return;
  e.preventDefault();
  e.stopPropagation();
  if (e.key === 'Escape') closeTutorial();
}, true);
