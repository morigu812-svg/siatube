export function finishKazuStartup({
  documentRef = globalThis.document,
  frame = globalThis.requestAnimationFrame?.bind(globalThis),
  now = () => globalThis.performance.now(),
  schedule = setTimeout,
  minimumMs = 1800,
} = {}) {
  const splash = documentRef?.getElementById("kazu-startup");
  if (!splash || splash.dataset.finishing === "1") return;
  splash.dataset.finishing = "1";
  const nextFrame = frame || (callback => schedule(callback, 0));
  nextFrame(() => nextFrame(() => {
    const measured = Number(splash.dataset.paintedAt);
    const firstPaint = splash.dataset.paintedAt !== undefined && Number.isFinite(measured)
      ? measured : now();
    const remaining = Math.max(0, minimumMs - Math.max(0, now() - firstPaint));
    schedule(() => {
      if (!splash.isConnected) return;
      splash.classList.add("kazu-startup-exit");
      schedule(() => splash.remove(), 200);
    }, remaining);
  }));
}
