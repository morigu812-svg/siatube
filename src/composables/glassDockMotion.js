// One interruptible physical spring, shared by pointer and route changes.
const glassClamp = (v, min, max) => Math.max(min, Math.min(max, v));
export function stepGlassDockSpring(state, target, elapsed, stiffness = 250, damping = 20) {
  let remaining = glassClamp(elapsed, 0, 0.05);
  let { position, velocity } = state;
  while (remaining > 0) {
    const dt = Math.min(remaining, 1 / 120);
    velocity += (stiffness * (target - position) - damping * velocity) * dt;
    position += velocity * dt;
    remaining -= dt;
  }
  return Math.abs(position - target) < 0.001 && Math.abs(velocity) < 0.015
    ? { position: target, velocity: 0 } : { position, velocity };
}
export function glassDockShape(velocity, pressed) {
  const stretch = Math.min(0.27, Math.abs(velocity) * 0.018);
  const touch = glassClamp(pressed, -0.1, 1.2);
  return { x: 1 + stretch + touch * 0.13, y: 1 - stretch * 0.44 + touch * 0.07 };
}
export function mountGlassDockMotion(nav) {
  const doc = nav?.ownerDocument, win = doc?.defaultView;
  if (!nav || !win?.requestAnimationFrame || !win.MutationObserver) return () => {};
  const items = Array.from(nav.querySelectorAll(".sidebar-item"));
  if (!items.length) return () => {};
  const lastIndex = items.length - 1;
  const reduced = win.matchMedia?.("(prefers-reduced-motion: reduce)");
  const selected = () => doc.body.classList.contains("settings-modal-open")
    ? lastIndex : items.findIndex(item => item.classList.contains("active"));
  const still = position => ({ position, velocity: 0 });
  let active = selected(), target = Math.max(0, active);
  let x = still(target), press = still(0), opacity = still(active >= 0 ? 1 : 0);
  let pressTarget = 0, opacityTarget = opacity.position;
  let frame = null, lastTime = null, timer = null, pointer = null, pressedIndex = -1;
  let disposed = false;
  function paint() {
    const shape = glassDockShape(x.velocity, press.position);
    nav.style.setProperty("--kg-lens-offset", (glassClamp(x.position, -0.08, lastIndex + 0.08) * 100).toFixed(3) + "%");
    nav.style.setProperty("--kg-lens-scale-x", shape.x.toFixed(4));
    nav.style.setProperty("--kg-lens-scale-y", shape.y.toFixed(4));
    nav.style.setProperty("--kg-lens-opacity", String(glassClamp(opacity.position, 0, 1)));
  }
  function settled(s, t) { return s.position === t && s.velocity === 0; }
  function tick(now) {
    frame = null;
    if (disposed) return;
    const dt = lastTime === null ? 1 / 60 : Math.max(0, (now - lastTime) / 1000);
    lastTime = now;
    x = stepGlassDockSpring(x, target, dt);
    press = stepGlassDockSpring(press, pressTarget, dt, 360, 22);
    opacity = stepGlassDockSpring(opacity, opacityTarget, dt, 300, 30);
    paint();
    if (!settled(x, target) || !settled(press, pressTarget) || !settled(opacity, opacityTarget)) frame = win.requestAnimationFrame(tick);
    else lastTime = null;
  }
  function wake() {
    if (disposed) return;
    if (reduced?.matches) {
      if (frame !== null) win.cancelAnimationFrame(frame);
      frame = null; lastTime = null;
      x = still(target); press = still(0); opacity = still(opacityTarget); paint();
    } else if (frame === null) frame = win.requestAnimationFrame(tick);
  }
  function clearRelease() {
    if (timer !== null) win.clearTimeout(timer);
    timer = null;
  }
  function sync() {
    const next = selected(), changed = next !== active;
    active = next;
    if (pointer !== null || (timer !== null && !changed)) return;
    clearRelease();
    if (active >= 0) {
      if (opacity.position < 0.05) x = still(active);
      target = active;
    }
    pressTarget = 0;
    opacityTarget = active >= 0 ? 1 : 0;
    wake();
  }
  function follow(event) {
    const bounds = items[pressedIndex]?.getBoundingClientRect();
    if (!bounds?.width) return;
    const offset = glassClamp((event.clientX - bounds.left - bounds.width / 2) / bounds.width, -0.14, 0.14);
    target = glassClamp(pressedIndex + offset, 0, lastIndex);
    wake();
  }
  function down(event) {
    if (pointer !== null || event.button !== 0 || event.isPrimary === false) return;
    const index = items.indexOf(event.target?.closest?.(".sidebar-item"));
    if (index < 0) return;
    clearRelease();
    pointer = event.pointerId; pressedIndex = index;
    items[index].dataset.kgPressed = "true";
    if (opacity.position < 0.05) x = still(index);
    pressTarget = 1; opacityTarget = 1; follow(event);
  }
  function move(event) { if (pointer !== null && event.pointerId === pointer) follow(event); }
  function release(event, cancelled = false) {
    if (pointer === null || (event && event.pointerId !== pointer)) return;
    const index = pressedIndex;
    delete items[index].dataset.kgPressed;
    pointer = null; pressedIndex = -1; pressTarget = 0;
    clearRelease();
    if (cancelled) { sync(); return; }
    target = index; opacityTarget = 1; wake();
    timer = win.setTimeout(() => { timer = null; sync(); }, 140);
  }
  const up = event => release(event), cancel = event => release(event, true), blur = () => release(null, true);
  const observer = new win.MutationObserver(sync);
  observer.observe(nav, { attributes: true, subtree: true, attributeFilter: ["class"] });
  observer.observe(doc.body, { attributes: true, attributeFilter: ["class"] });
  nav.addEventListener("pointerdown", down, { passive: true });
  win.addEventListener("pointermove", move, { passive: true });
  win.addEventListener("pointerup", up, { passive: true });
  win.addEventListener("pointercancel", cancel, { passive: true });
  win.addEventListener("blur", blur);
  if (reduced?.addEventListener) reduced.addEventListener("change", wake);
  else reduced?.addListener?.(wake);
  paint(); nav.dataset.kgSpring = "true";
  return () => {
    disposed = true; clearRelease();
    if (frame !== null) win.cancelAnimationFrame(frame);
    observer.disconnect();
    nav.removeEventListener("pointerdown", down);
    win.removeEventListener("pointermove", move);
    win.removeEventListener("pointerup", up);
    win.removeEventListener("pointercancel", cancel);
    win.removeEventListener("blur", blur);
    if (reduced?.removeEventListener) reduced.removeEventListener("change", wake);
    else reduced?.removeListener?.(wake);
    if (pressedIndex >= 0) delete items[pressedIndex].dataset.kgPressed;
    delete nav.dataset.kgSpring;
    for (const key of ["offset", "scale-x", "scale-y", "opacity"]) nav.style.removeProperty("--kg-lens-" + key);
  };
}
