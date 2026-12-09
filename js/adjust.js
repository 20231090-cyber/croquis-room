// 자료 다듬기: 흑백·대비 (CSS filter), 좌우반전·90도 회전 (CSS transform). 자료 이미지에만

const GRAY_DEFAULT = true;       // 흑백 기본 켜짐
const CONTRAST_DEFAULT = 100;    // 대비 기본 100%

const refImage = document.getElementById('ref');
const grayButton = document.getElementById('gray');
const contrastInput = document.getElementById('contrast');
const contrastValue = document.getElementById('contrast-value');
const flipButton = document.getElementById('flip');
const turnButton = document.getElementById('turn');
const ndMessage = document.getElementById('adjust-msg');

let gray = GRAY_DEFAULT;
let flip = false;   // 좌우반전
let turn = 0;       // 회전 각도 (0, 90, 180, 270)

// 지금 값으로 filter 적용
function applyFilter() {
  const contrast = Number(contrastInput.value);
  refImage.style.filter = `grayscale(${gray ? 1 : 0}) contrast(${contrast}%)`;
  grayButton.classList.toggle('active', gray);
  contrastValue.textContent = `${contrast}%`;
}

// 이미지에 반전·회전 적용 (연습 틀과 겹쳐 보기 원본이 같이 씀)
// 90°·270°면 상자를 가로로 바꿔(.sideways) 돌린 모습이 600×800 틀에 맞게
// 돌린 뒤 화면 기준으로 뒤집음 (transform은 오른쪽부터 적용)
export function applyView(img, view) {
  img.classList.toggle('sideways', view.turn % 180 !== 0);
  img.style.transform = `${view.flip ? 'scaleX(-1) ' : ''}rotate(${view.turn}deg)`;
}

// 지금 반전·회전 상태 (겹쳐 보기에 넘김)
export function currentView() {
  return { flip, turn };
}

function applyRefView() {
  applyView(refImage, { flip, turn });
  flipButton.classList.toggle('active', flip);
  turnButton.classList.toggle('active', turn !== 0);
}

// 흑백 켜기/끄기
grayButton.addEventListener('click', () => {
  gray = !gray;
  applyFilter();
});

contrastInput.addEventListener('input', applyFilter);

// 좌우반전 켜기/끄기
flipButton.addEventListener('click', () => {
  flip = !flip;
  applyRefView();
});

// 누를 때마다 시계 방향 90도
turnButton.addEventListener('click', () => {
  turn = (turn + 90) % 360;
  applyRefView();
});

// 새 자료마다 기본값으로. nd면 모두 막음 (원본 그대로)
export function setAdjust(item) {
  const blocked = item.nd;
  gray = blocked ? false : GRAY_DEFAULT;
  contrastInput.value = CONTRAST_DEFAULT;
  flip = false;
  turn = 0;
  grayButton.disabled = blocked;
  contrastInput.disabled = blocked;
  flipButton.disabled = blocked;
  turnButton.disabled = blocked;
  ndMessage.hidden = !blocked;
  applyFilter();
  applyRefView();
}
