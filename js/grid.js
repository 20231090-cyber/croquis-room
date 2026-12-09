// 격자: 3×4칸 (한 칸 200px). 자료 틀·그리기 판·겹쳐 보기에 같은 격자
// [레퍼런스] SpeedSketch (MIT, Copyright (c) 2025 Ava Pun, https://github.com/AvaLovelace1/speed-sketch)
//   src/lib/components/Gridlines.svelte 의 SVG 격자 방식을 바닐라 JS로 옮김
//   (viewBox를 칸 수로 잡고, non-scaling-stroke로 선 굵기 유지)

const COLS = 3;
const ROWS = 4;
const SVG_NS = 'http://www.w3.org/2000/svg';

// 안쪽 선만 있는 격자 SVG
function makeGrid() {
  // [레퍼런스] SpeedSketch Gridlines.svelte: 가로선 "M 0 r H 열", 세로선 "M c 0 V 행"
  const horizontal = Array.from({ length: ROWS - 1 }, (_, r) => `M 0 ${r + 1} H ${COLS}`);
  const vertical = Array.from({ length: COLS - 1 }, (_, c) => `M ${c + 1} 0 V ${ROWS}`);

  const svg = document.createElementNS(SVG_NS, 'svg');
  svg.setAttribute('viewBox', `0 0 ${COLS} ${ROWS}`);
  svg.setAttribute('preserveAspectRatio', 'none');
  svg.setAttribute('shape-rendering', 'crispEdges');
  svg.setAttribute('class', 'grid-lines');

  const path = document.createElementNS(SVG_NS, 'path');
  path.setAttribute('d', horizontal.concat(vertical).join(' '));
  path.setAttribute('stroke', 'currentColor');
  path.setAttribute('stroke-width', '1');
  path.setAttribute('vector-effect', 'non-scaling-stroke');
  path.setAttribute('fill', 'none');

  svg.append(path);
  return svg;
}

// 그림을 가리지 않는 자리에 넣기
document.querySelector('#practice-screen .frame').append(makeGrid());   // 사진 위
document.querySelector('.board').prepend(makeGrid());                   // 캔버스 아래
document.getElementById('ov-box')
  .insertBefore(makeGrid(), document.getElementById('ov-mine'));        // 내 그림 아래

// [그리드] 켜기/끄기 (두 버튼이 같은 상태)
const buttons = document.querySelectorAll('.grid-toggle');
buttons.forEach((button) => {
  button.addEventListener('click', () => {
    const on = document.body.classList.toggle('grid-on');
    buttons.forEach((b) => b.classList.toggle('active', on));
  });
});
