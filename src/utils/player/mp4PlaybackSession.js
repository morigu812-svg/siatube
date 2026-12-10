export function createMp4PlaybackSession({
  fetchStream, selectCandidates, onChange = () => {}, now = Date.now,
  makeController = () => new AbortController(),
  apiDeadline = 120000, mediaIdleDeadline = 30000, mediaTotalDeadline = 120000,
}) {
  let active = null, sequence = 0, state = {phase:"request", key:0, src:"", error:"", elapsed:0, percent:null, index:0, count:0};
  function set(next) {
    state = {...state, ...next};
    onChange({...state});
  }
  function cancel() {
    const previous = active;
    active = null;
    previous?.controller.abort();
  }
  function fail(message) {
    cancel();
    set({phase:"error", src:"", error:message});
  }
  function choose(index, reason = "") {
    if (!active) return;
    if (index >= active.urls.length) {
      fail(reason || "360pのMP4を再生できませんでした。再取得してください。");
      return;
    }
    active.mediaStart = active.lastProgress = now();
    active.hasPlayed = false;
    set({phase:"media", key:++sequence, src:active.urls[index], error:"", elapsed:0,
      percent:null, index:index+1, count:active.urls.length});
  }
  async function start(id) {
    cancel();
    const ctx = {controller:makeController(), started:now(), urls:[], mediaStart:0, lastProgress:0, hasPlayed:false};
    active = ctx;
    set({phase:"request", key:++sequence, src:"", error:"", elapsed:0, percent:null, index:0, count:0});
    try {
      if (!/^[A-Za-z0-9_-]{11}$/.test(id || "")) throw new Error("動画IDが不正です。");
      const data = await fetchStream(id, {signal:ctx.controller.signal, timeout:apiDeadline, retries:0, cache:"no-store"});
      if (active !== ctx) return;
      ctx.urls = [...new Set(selectCandidates(data).map(item => item.url).filter(Boolean))];
      if (!ctx.urls.length) { fail("360pのMP4が提供されていません。"); return; }
      choose(0);
    } catch (error) {
      if (active !== ctx) return;
      fail(error?.code === "TIMEOUT" ? "動画情報の取得がタイムアウトしました。再取得してください。"
        : error?.message || "動画情報を取得できませんでした。");
    }
  }
  function tryNext(message) {
    if (!active) return;
    if (!active.hasPlayed && state.index < active.urls.length) choose(state.index, message);
    else fail(message);
  }
  function tick() {
    if (!active) return;
    const t = now();
    if (state.phase === "request") {
      const elapsed = t - active.started;
      if (elapsed >= apiDeadline) { fail("配信サーバーから動画情報が返りませんでした。再取得してください。"); return; }
      set({elapsed:Math.floor(elapsed/1000)});
    } else if (state.phase === "media" || state.phase === "waiting") {
      const elapsed = t - active.mediaStart;
      if (t-active.lastProgress >= mediaIdleDeadline || elapsed >= mediaTotalDeadline) {
        tryNext("動画データの読み込みが停止しました。再取得してください。");
        return;
      }
      set({elapsed:Math.floor(elapsed/1000)});
    }
  }
  function event(key, type, percent = null) {
    if (!active || !state.src || key !== state.key) return;
    const t = now();
    if (percent !== null && (state.percent === null || percent > state.percent)) active.lastProgress = t;
    if (type === "error") { tryNext("360pのMP4を再生できませんでした。再取得してください。"); return; }
    if (type === "progress" || type === "metadata") active.lastProgress = t;
    if (type === "manual") { set({phase:"manual", percent}); return; }
    if (type === "play") {
      if (state.phase === "manual" || state.phase === "ready") {
        active.mediaStart = active.lastProgress = t;
        set({phase:"media", elapsed:0, percent});
      }
      return;
    }
    if (type === "playing") {
      active.hasPlayed = true;
      set({phase:"ready", percent});
      return;
    }
    if (type === "ready" || type === "pause") {
      if (state.phase !== "manual") set({phase:"ready", percent});
      else set({percent});
      return;
    }
    if (type === "waiting") {
      if (state.phase === "ready") {
        active.mediaStart = active.lastProgress = t;
        set({phase:"waiting", elapsed:0, percent});
      } else set({percent});
      return;
    }
    set({percent});
  }
  return {start, cancel, tick, event, getState:() => ({...state})};
}
