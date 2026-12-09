// Openverse 이미지 검색
// [레퍼런스] Openverse API (코드 MIT, https://api.openverse.org/v1/)
//   키 없이 요청. 한 번에 20장, 최대 12쪽

const API = 'https://api.openverse.org/v1/images/';
export const PAGE_SIZE = 20;
export const MAX_PAGE = 12;     // 최대 240장

// 사진+세로만
const FILTER = 'category=photograph&aspect_ratio=tall';

// query의 page쪽 받아 오기. 실패하면 상태 번호로 오류
export async function searchImages(query, page) {
  const url = `${API}?q=${encodeURIComponent(query)}&page=${page}&page_size=${PAGE_SIZE}&${FILTER}`;
  const response = await fetch(url);
  if (!response.ok) throw new Error(String(response.status));

  const data = await response.json();
  return {
    results: data.results,
    pageCount: Math.min(data.page_count, MAX_PAGE),
  };
}
