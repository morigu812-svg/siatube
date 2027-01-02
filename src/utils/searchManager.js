/**
 * 検索機能の管理ロジック
 */

import { suggest } from "@/services/api/siatubeApi.js";

/**
 * SiaTube API から検索候補を取得
 */
export async function fetchSearchSuggestions(keyword, signal) {
  if (!keyword) return [];

  try {
    const data = await suggest(keyword, { signal, timeout: 5000, retries: 0 });
    const rows = Array.isArray(data?.suggestions) ? data.suggestions
      : Array.isArray(data?.[1]) ? data[1] : Array.isArray(data) ? data : [];
    return [...new Set(rows.map(item => typeof item === "string" ? item : item?.value || item?.text || "").filter(Boolean))].slice(0, 12);
  } catch (e) {
    if (e.name !== 'AbortError') {
      console.error('fetchSearchSuggestions error', e);
    }
    return [];
  }
}

/**
 * 選択インデックスを移動
 */
export function moveSelectionIndex(current, delta, total) {
  if (total === 0) return -1;

  let next = current + delta;
  if (next < 0) next = total - 1;
  if (next >= total) next = 0;

  return next;
}
