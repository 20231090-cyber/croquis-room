// Openverse 이미지 검색
// [레퍼런스] Openverse API (코드 MIT, https://api.openverse.org/v1/)
//   키 없이 요청. 한 번에 20장, 최대 12쪽
//   mature·unstable__include_sensitive_results는 보내지 않음 → 기본값(민감한 결과 제외)

const API = 'https://api.openverse.org/v1/images/';
export const PAGE_SIZE = 20;
export const MAX_PAGE = 12;     // 최대 240장

// 사진+세로만
const FILTER = 'category=photograph&aspect_ratio=tall';

// 금지어: 제목·태그(소문자)에 들어 있으면 그 사진은 보여 주지 않음 (사용자 피드백: 선정적인 사진)
// 단어 일부로 들어 있어도 거름 (nudes, sexygirl 등). 그래서 평범한 말 안에 숨은 말은 넣지 않음
// (bra → brazil·zebra, strip → striped, bare → barefoot). 다리·발 같은 신체 부위도 넣지 않음
const BLOCKED_WORDS = [
  'sexy', 'lingerie', 'nude', 'naked', 'nudity', 'bikini', 'boudoir', 'fetish',
  'pinup', 'pin-up', 'glamour', 'swimsuit', 'swimwear', 'underwear', 'panties', 'erotic',
  'sensual', 'seductive', 'leggy', 'topless', 'busty', 'cleavage', 'thong', 'stripper',
];

// 제목·태그에 금지어가 있는지 (사진 자체는 판별하지 못함)
function isBlocked(result) {
  const tags = (result.tags || []).map((tag) => tag.name).join(' ');
  const text = `${result.title || ''} ${tags}`.toLowerCase();
  return BLOCKED_WORDS.some((word) => text.includes(word));
}

// query의 page쪽 받아 오기. 실패하면 상태 번호로 오류
export async function searchImages(query, page) {
  const url = `${API}?q=${encodeURIComponent(query)}&page=${page}&page_size=${PAGE_SIZE}&${FILTER}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(String(response.status));

  const data = await response.json();
  return {
    results: data.results.filter((result) => !isBlocked(result)),   // 걸러진 만큼 20장보다 적을 수 있음
    pageCount: Math.min(data.page_count, MAX_PAGE),
  };
}
