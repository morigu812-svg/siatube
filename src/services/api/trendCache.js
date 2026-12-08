const TREND_URL = "https://raw.githubusercontent.com/ajgpw/youtubedata/refs/heads/main/trend-base64.json";
const TREND_TTL_MS = 60000;

// Cache only the public home feed in memory; share concurrent requests.
export function createTrendLoader(fetcher = (...args) => fetch(...args), now = () => Date.now()) {
  let cached = null;
  let expiresAt = 0;
  let pending = null;
  return function loadTrendData() {
    if (cached && now() < expiresAt) return Promise.resolve(cached);
    if (pending) return pending;
    pending = Promise.resolve().then(async () => {
      const response = await fetcher(TREND_URL, { redirect: "follow" });
      if (!response.ok) throw new Error("データ取得失敗");
      const data = await response.json();
      cached = data;
      expiresAt = now() + TREND_TTL_MS;
      return data;
    }).finally(() => { pending = null; });
    return pending;
  };
}

export const loadTrendData = createTrendLoader();
