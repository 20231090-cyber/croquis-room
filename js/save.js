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
const LOGO_GAP = 6;       // 로고와 글자 사이
const BRAND = 'croquis-room';

// 띠가 좁을 때 줄바꿈
const SIDE = 12;          // 띠 좌우 여백
const MIN_GAP = 16;       // 왼쪽 글과 로고·이름 사이 최소 여백
const LINE_H = 20;        // 여러 줄일 때 한 줄 높이
const PAD_Y = 10;         // 여러 줄일 때 위아래 여백
const LOGO_SOURCES =['assets/logo.svg', 'assets/logo.png'];  // SVG로 못 그리면 PNG, 그것도 안 되면 글자만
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

// 글을 " · " 마디로 나눠 폭 안에 들어가게 여러 줄로 (글자 크기는 그대로)
// 한 마디가 그래도 길면 글자 단위로 자름
function wrapText(ctx, text, maxWidth) {
  const lines = [];
  let line = '';
  text.split(' · ').forEach((part) => {
    const joined = line ? `${line} · ${part}` : part;
    if (ctx.measureText(joined).width <= maxWidth) {
      line = joined;
      return;
    }
    if (line) lines.push(line);
    line = '';
    for (const ch of part) {
      if (line && ctx.measureText(line + ch).width > maxWidth) {
        lines.push(line);
        line = '';
      }
      line += ch;
    }
  });
  if (line) lines.push(line);
  return lines;
}

// 띠 배치 정하기: 넓으면 한 줄(왼쪽 글 + 오른쪽 로고·이름, 높이 40)
// 사이가 16px보다 좁아지면 로고·이름을 아래 줄 오른쪽으로 내리고, 왼쪽 글도 길면 여러 줄로 → 띠 높이가 늘어남
function layoutBand(width, text, logo) {
  const ctx = document.createElement('canvas').getContext('2d');   // 폭 재기용
  ctx.font = FONT;
  const inner = width - SIDE * 2;
  const brandW = ctx.measureText(BRAND).width + (logo ? LOGO_GAP + LOGO_W : 0);
  if (ctx.measureText(text).width + MIN_GAP + brandW <= inner) {
    return { lines: [text], ownLine: false, height: BAND };
  }
  const lines = wrapText(ctx, text, inner);
  return { lines, ownLine: true, height: (lines.length + 1) * LINE_H + PAD_Y * 2 };
}

// 띠 그리기: 연한 선 + 왼쪽 글, 오른쪽 로고 + croquis-room (회색 13px)
// top: 띠 위쪽, lineY: 연한 선 위치, logo가 null이면 글자만
function drawBand(ctx, width, top, lineY, band, logo) {
  ctx.fillStyle = '#ddd';
  ctx.fillRect(0, lineY, width, 1);
  ctx.fillStyle = '#666';
  ctx.font = FONT;
  ctx.textBaseline = 'middle';

  // 한 줄이면 띠 가운데, 여러 줄이면 위에서부터 20px씩
  const rowY = (i) => (band.ownLine ? top + PAD_Y + LINE_H * (i + 0.5) : top + BAND / 2);
  ctx.textAlign = 'left';
  band.lines.forEach((line, i) => ctx.fillText(line, SIDE, rowY(i)));

  // 로고·이름: 한 줄이면 같은 줄, 아니면 맨 아래 줄 오른쪽
  const brandY = rowY(band.ownLine ? band.lines.length : 0);
  ctx.textAlign = 'right';
  ctx.fillText(BRAND, width - SIDE, brandY);
  if (logo) {
    const x = width - SIDE - ctx.measureText(BRAND).width - LOGO_GAP - LOGO_W;   // 글자 왼쪽에 6px 띄움
    ctx.globalAlpha = LOGO_ALPHA;
    ctx.drawImage(logo, x, brandY - LOGO_H / 2, LOGO_W, LOGO_H);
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
  const band = layoutBand(WIDTH, formatRecord(record), logo);
  const { canvas, ctx } = whiteCanvas(WIDTH, HEIGHT + band.height);
  ctx.drawImage(image, 0, 0);
  drawBand(ctx, WIDTH, HEIGHT, HEIGHT, band, logo);
  download(canvas, recordFileName(record, record.sheetNo));
}

// 결과 전체를 PNG 한 장으로 (Save All): 맨 위 띠 + 그림 격자 + 그림마다 아래 글
export async function saveSheet(list) {
  const images = await Promise.all(list.map((r) => loadImage(r.drawing)));
  const logo = await getLogo();
  const cols = Math.min(MAX_COLS, list.length);       // 4장 이하면 장 수만큼
  const rows = Math.ceil(list.length / cols);
  const width = GAP + cols * (CELL_W + GAP);
  const band = layoutBand(width, formatSession(list), logo);   // 좁으면 띠가 높아짐
  const top = band.height + GAP;                               // 그림 격자 시작
  const height = top + rows * (CELL_H + LABEL + GAP);
  const { canvas, ctx } = whiteCanvas(width, height);

  drawBand(ctx, width, 0, band.height - 1, band, logo);

  ctx.imageSmoothingQuality = 'high';                 // 줄일 때 선이 덜 깨지게
  images.forEach((image, i) => {
    const x = GAP + (i % cols) * (CELL_W + GAP);
    const y = top + Math.floor(i / cols) * (CELL_H + LABEL + GAP);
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
