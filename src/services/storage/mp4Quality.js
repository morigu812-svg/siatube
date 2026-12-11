import { isStandaloneMusicEdition } from "../../utils/musicEdition.js";

function defaultMp4Quality() { return isStandaloneMusicEdition() ? "720p" : "360p"; }

export function normalizeMp4Quality(value) {
  return ["360p", "720p", "auto"].includes(value) ? value : defaultMp4Quality();
}
export function loadMp4Quality(storage) {
  try { return normalizeMp4Quality((storage ?? globalThis.localStorage).getItem("kazuMp4Quality")); }
  catch { return defaultMp4Quality(); }
}
export function saveMp4Quality(value, storage) {
  const normalized = normalizeMp4Quality(value);
  try { (storage ?? globalThis.localStorage).setItem("kazuMp4Quality", normalized); } catch {}
  return normalized;
}
