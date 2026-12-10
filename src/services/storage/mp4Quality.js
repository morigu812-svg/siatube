export function normalizeMp4Quality(value) {
  return ["360p", "720p", "auto"].includes(value) ? value : "360p";
}
export function loadMp4Quality(storage) {
  try { return normalizeMp4Quality((storage ?? globalThis.localStorage).getItem("kazuMp4Quality")); }
  catch { return "360p"; }
}
export function saveMp4Quality(value, storage) {
  const normalized = normalizeMp4Quality(value);
  try { (storage ?? globalThis.localStorage).setItem("kazuMp4Quality", normalized); } catch {}
  return normalized;
}
