// Unsplash 사진 검색. 키는 이 브라우저의 localStorage에만 저장
// [레퍼런스] Unsplash API (https://unsplash.com/documentation)
//   가이드라인 https://help.unsplash.com/en/articles/2511245-unsplash-api-guidelines
//   - 사진은 API가 준 urls를 그대로 씀 (핫링크)
//   - 고를 때 links.download_location 호출 (다운로드 집계)
//   - "Photo by 이름 on Unsplash" + utm 파라미터

const API = 'https://api.unsplash.com/search/photos';
const KEY_NAME = 'unsplashKey';
export const UTM = '?utm_source=croquis-room&utm_medium=referral';

export function getKey() {
  return localStorage.getItem(KEY_NAME) || '';
}

export function saveKey(key) {
  localStorage.setItem(KEY_NAME, key);
}

export function clearKey() {
  localStorage.removeItem(KEY_NAME);
}

function authHeader() {
  return { Authorization: `Client-ID ${getKey()}` };
}

// query의 page쪽 받아 오기 (세로 사진, 20장). 실패하면 상태 번호로 오류
export async function searchUnsplash(query, page) {
  const url = `${API}?query=${encodeURIComponent(query)}&orientation=portrait&per_page=20&page=${page}`;
  const response = await fetch(url, { headers: authHeader() });
  if (!response.ok) throw new Error(String(response.status));

  const data = await response.json();
  return {
    results: data.results,
    pageCount: data.total_pages,
  };
}

// 다운로드 집계 (응답은 안 씀)
export function trackDownload(downloadLocation) {
  fetch(downloadLocation, { headers: authHeader() }).catch(() => {});
}
