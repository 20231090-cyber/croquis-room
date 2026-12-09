// 자료 다듬기: 흑백·대비 (CSS filter, 자료 이미지에만)

const GRAY_DEFAULT = true;       // 흑백 기본 켜짐
const CONTRAST_DEFAULT = 100;    // 대비 기본 100%

const refImage = document.getElementById('ref');
const grayButton = document.getElementById('gray');
const contrastInput = document.getElementById('contrast');
const contrastValue = document.getElementById('contrast-value');
const ndMessage = document.getElementById('adjust-msg');

let gray = GRAY_DEFAULT;

// 지금 값으로 filter 적용
function applyFilter() {
  const contrast = Number(contrastInput.value);
  refImage.style.filter = `grayscale(${gray ? 1 : 0}) contrast(${contrast}%)`;
  grayButton.classList.toggle('active', gray);
  contrastValue.textContent = `${contrast}%`;
}

// 흑백 켜기/끄기
grayButton.addEventListener('click', () => {
  gray = !gray;
  applyFilter();
});

contrastInput.addEventListener('input', applyFilter);

// 새 자료마다 기본값으로. nd면 둘 다 막음 (원본 그대로)
export function setAdjust(item) {
  const blocked = item.nd;
  gray = blocked ? false : GRAY_DEFAULT;
  contrastInput.value = CONTRAST_DEFAULT;
  grayButton.disabled = blocked;
  contrastInput.disabled = blocked;
  ndMessage.hidden = !blocked;
  applyFilter();
}
