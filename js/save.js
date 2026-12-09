// 내 그림 PNG 저장: 흰 바탕 + 내 그림 + 아래 띠(기록, croquis-room)
// 사진과 붉은 펜 표시는 넣지 않음 (다른 사이트 사진은 CORS로 저장이 막힐 수 있고, 변경 금지 사진은 합성하면 안 됨)

import { formatRecord, recordFileName } from './record.js';

const WIDTH = 600;
const HEIGHT = 800;
const BAND = 40;          // 아래 띠 높이

// drawingSrc: 내 그림 PNG 주소, text: 기록 문장, fileName: 저장할 이름
export function saveDrawing(drawingSrc, text, fileName) {
  const image = new Image();
  image.onload = () => {
    const canvas = document.createElement('canvas');
    canvas.width = WIDTH;
    canvas.height = HEIGHT + BAND;
    const ctx = canvas.getContext('2d');

    // 흰 바탕 + 내 그림
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, WIDTH, HEIGHT + BAND);
    ctx.drawImage(image, 0, 0);

    // 띠 위 연한 선
    ctx.fillStyle = '#ddd';
    ctx.fillRect(0, HEIGHT, WIDTH, 1);

    // 왼쪽 기록, 오른쪽 croquis-room (회색 13px)
    ctx.fillStyle = '#666';
    ctx.font = '13px "Pretendard", "Malgun Gothic", sans-serif';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillText(text, 12, HEIGHT + BAND / 2);
    ctx.textAlign = 'right';
    ctx.fillText('croquis-room', WIDTH - 12, HEIGHT + BAND / 2);

    // 링크를 눌러 내려받기
    const link = document.createElement('a');
    link.download = fileName;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };
  image.src = drawingSrc;
}

// 기록 한 장을 PNG로 (겹쳐 보기 Save PNG, 결과 화면 저장 버튼이 같이 씀)
export function saveRecordPng(record) {
  saveDrawing(record.drawing, formatRecord(record), recordFileName(record, record.sheetNo));
}
