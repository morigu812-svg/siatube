export function normalizeShortsMinimumViews(value) {
  const number=Number(value);
  return Number.isFinite(number)&&number>=0?Math.min(Number.MAX_SAFE_INTEGER,Math.round(number)):0;
}
export function loadShortsMinimumViews(storage) {
  try{return normalizeShortsMinimumViews((storage??globalThis.localStorage).getItem("kazuShortsMinimumViews"))}catch{return 0}
}
export function saveShortsMinimumViews(value,storage) {
  const normalized=normalizeShortsMinimumViews(value);
  try{(storage??globalThis.localStorage).setItem("kazuShortsMinimumViews",String(normalized))}catch{}
  try{globalThis.window?.dispatchEvent(new CustomEvent("kazu-shorts-minimum-views-changed",{detail:{value:normalized}}))}catch{}
  return normalized;
}
