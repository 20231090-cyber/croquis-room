// 내 그림 PNG 저장: 흰 바탕 + 내 그림 + 기록 글
// 사진과 붉은 펜 표시는 넣지 않음 (다른 사이트 사진은 CORS로 저장이 막힐 수 있고, 변경 금지 사진은 합성하면 안 됨)

import { formatRecord, recordFileName, formatShort, formatSession, sheetFileName } from './record.js';

const WIDTH = 600;
const HEIGHT = 800;
const BAND = 40;          // 띠 높이 (한 장 PNG의 아래 띠, 모아 찍기의 위 띠)
const FONT = '13px "Pretendard", "Malgun Gothic", sans-serif';

// 모아 찍기(Save All) 칸: 그림 240×320(실제의 40%), 최대 5열
const CELL_W = 240;
const CELL_H = 320;
const LABEL = 24;         // 그림 아래 글 줄 높이
const GAP = 16;           // 여백·간격
const MAX_COLS = 5;

// 띠 로고: 높이 24px(가로 = 24 × 1224/908 ≈ 32), 검정 60%로 그려 글자 색 #666과 맞춤
const LOGO_W = 32;
const LOGO_H = 24;
const LOGO_ALPHA = 0.6;
const LOGO_SOURCES = ['assets/logo.svg', 'assets/logo.png'];  // SVG로 못 그리면 PNG, 그것도 안 되면 글자만
let logoPromise = null;

// 이미지 불러오기
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = reject;
    image.src = src;
  });
}

// 캔버스에 그릴 수 있는지 (크기 정보가 없는 SVG는 브라우저에 따라 못 그림)
function canDraw(image) {
  try {
    document.createElement('canvas').getContext('2d').drawImage(image, 0, 0, 1, 1);
    return image.naturalWidth > 0;
  } catch {
    return false;
  }
}

// 로고 불러오기: 순서대로 시도, 모두 안 되면 null (한 번만 불러와 다시 씀)
function getLogo() {
  logoPromise ??= (async () => {
    for (const src of LOGO_SOURCES) {
      try {
        const image = await loadImage(src);
        if (canDraw(image)) return image;
      } catch {
        // 다음 파일로
      }
    }
    return null;
  })();
  return logoPromise;
}

// 흰 바탕 캔버스
function whiteCanvas(width, height) {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff';
  ctx.fillRect(0, 0, width, height);
  return { canvas, ctx };
}

// 띠: 연한 선 + 왼쪽 글, 오른쪽 로고 + croquis-room (회색 13px). lineY: 연한 선 위치, textY: 글 가운데
// logo가 null이면 글자만
function drawBand(ctx, width, lineY, textY, text, logo) {
  ctx.fillStyle = '#ddd';
  ctx.fillRect(0, lineY, width, 1);
  ctx.fillStyle = '#666';
  ctx.font = FONT;
  ctx.textBaseline = 'middle';
  ctx.textAlign = 'left';
  ctx.fillText(text, 12, textY);
  ctx.textAlign = 'right';
  ctx.fillText('croquis-room', width - 12, textY);
  if (logo) {
    const x = width - 12 - ctx.measureText('croquis-room').width - 6 - LOGO_W;   // 글자 왼쪽에 6px 띄움
    ctx.globalAlpha = LOGO_ALPHA;
    ctx.drawImage(logo, x, textY - LOGO_H / 2, LOGO_W, LOGO_H);
    ctx.globalAlpha = 1;
  }
}

// 링크를 눌러 내려받기
function download(canvas, fileName) {
  const link = document.createElement('a');
  link.download = fileName;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

// 기록 한 장을 PNG로: 600×840 = 내 그림 + 아래 띠 (겹쳐 보기 Save PNG, 결과 카드 저장 버튼)
export async function saveRecordPng(record) {
  const [image, logo] = await Promise.all([loadImage(record.drawing), getLogo()]);
  const { canvas, ctx } = whiteCanvas(WIDTH, HEIGHT + BAND);
  ctx.drawImage(image, 0, 0);
  drawBand(ctx, WIDTH, HEIGHT, HEIGHT + BAND / 2, formatRecord(record), logo);
  download(canvas, recordFileName(record, record.sheetNo));
}

// 결과 전체를 PNG 한 장으로 (Save All): 맨 위 띠 + 그림 격자 + 그림마다 아래 글
export async function saveSheet(list) {
  const images = await Promise.all(list.map((r) => loadImage(r.drawing)));
  const logo = await getLogo();
  const cols = Math.min(MAX_COLS, list.length);       // 4장 이하면 장 수만큼
  const rows = Math.ceil(list.length / cols);
  const width = GAP + cols * (CELL_W + GAP);
  const height = BAND + GAP + rows * (CELL_H + LABEL + GAP);
  const { canvas, ctx } = whiteCanvas(width, height);

  drawBand(ctx, width, BAND - 1, BAND / 2, formatSession(list), logo);

  ctx.imageSmoothingQuality = 'high';                 // 줄일 때 선이 덜 깨지게
  images.forEach((image, i) => {
    const x = GAP + (i % cols) * (CELL_W + GAP);
    const y = BAND + GAP + Math.floor(i / cols) * (CELL_H + LABEL + GAP);
    ctx.drawImage(image, x, y, CELL_W, CELL_H);
    // 흰 그림끼리 구분되게 연한 테두리
    ctx.strokeStyle = '#ddd';
    ctx.strokeRect(x + 0.5, y + 0.5, CELL_W - 1, CELL_H - 1);
    // 그림 아래 "3/5 · 1:24 / 2:00"
    ctx.fillStyle = '#666';
    ctx.textAlign = 'left';
    ctx.fillText(formatShort(list[i]), x, y + CELL_H + LABEL / 2 + 2);
  });

  download(canvas, sheetFileName(list));
}
