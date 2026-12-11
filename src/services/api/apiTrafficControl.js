export function kazuIsRateLimited(value) {
  const status=Number(value?.status);
  if(status===401||status===403)return false;
  return status===429 || value?.code==="RATE_LIMITED" || value?.payload?.code==="RATE_LIMITED";
}
export function kazuRetryAfterMs(value,now = Date.now()) {
  const delays = [];
  for (const raw of [value?.retryAfter,value?.payload?.retryAfter]) {
    if (raw === undefined || raw === null || String(raw).trim() === "") continue;
    const seconds = Number(raw);
    if (Number.isFinite(seconds) && seconds >= 0) delays.push(seconds*1000);
    else if (typeof raw === "string") {
      const date = Date.parse(raw);
      if (Number.isFinite(date)) delays.push(Math.max(0,date-now));
    }
  }
  return delays.length ? Math.max(1000,...delays) : null;
}
// Respect temporary service failures, never permission refusals.
export function kazuIsTemporaryServiceFailure(value){
  return Number(value?.status)===503;
}
export function kazuRateMessage(seconds) {
  return "配信元の通信制限中です。約"+Math.max(1,Math.ceil(seconds))+"秒後に再試行してください。";
}
export function kazuInvalidCacheValue(value){
  return value==null || value?.ok===false || value?.unavailable===true ||
    Boolean(value?.error) || Number(value?.status)>=400;
}
export function createKazuApiTraffic({
  now = Date.now, sleep, makeAbort, makeController = () => new AbortController(),
  maxConcurrent = 2, maxWait = 60000, cacheLimit = 12, minSpacing = 0,
  onRateLimitWait,
}) {
  let cooldownUntil = 0, consecutiveLimits = 0, active = 0, nextStartAt=0, cooldownStatus=429;
  const waiting = [], cache = new Map(), flights = new Map();
  let lastRateLimitWaitUntil = null;
  const remaining = () => Math.max(0,cooldownUntil-now());
  function record(value) {
    if (kazuIsRateLimited(value)||kazuIsTemporaryServiceFailure(value)) {
      const prescribed = kazuRetryAfterMs(value,now());
      const fallback = Math.min(60000,5000*2**Math.min(consecutiveLimits,4));
      consecutiveLimits++;
      const until=now()+(prescribed ?? fallback);
      if(until>=cooldownUntil){cooldownUntil=until;cooldownStatus=kazuIsRateLimited(value)?429:503;}
    } else if (value?.ok && remaining() === 0) consecutiveLimits = 0;
  }
  function waitError() {
    const seconds = Math.max(1,Math.ceil(remaining()/1000));
    return Object.assign(new Error(cooldownStatus===429?kazuRateMessage(seconds):"配信サーバーの復旧を待っています。約"+seconds+"秒後に再試行してください。"),{code:cooldownStatus===429?"RATE_LIMITED":"HTTP_ERROR",status:cooldownStatus,retryable:false,payload:{retryAfter:seconds}});
  }
  async function wait(signal, onState) {
    if (signal?.aborted) throw makeAbort(signal);
    const start = now();
    while (remaining() > 0) {
      const ms = remaining();
      // Observe the existing cooldown once per deadline. Cleanup must never
      // change Retry-After, pacing, retry budgets, or the wait itself.
      if(cooldownStatus===429 && lastRateLimitWaitUntil!==cooldownUntil){
        lastRateLimitWaitUntil=cooldownUntil;
        try{onRateLimitWait?.()}catch{}
      }
      onState?.("cooldown");
      if (ms > maxWait-(now()-start)) throw waitError();
      await sleep(ms,signal);
      if (signal?.aborted) throw makeAbort(signal);
    }
  }
  function drain() {
    while (active < maxConcurrent && waiting.length) {
      const priorityIndex = waiting.findIndex(job => job.priority);
      const [job] = waiting.splice(priorityIndex < 0 ? 0 : priorityIndex, 1);
      job.signal?.removeEventListener("abort",job.abort);
      if (job.signal?.aborted) { job.reject(makeAbort(job.signal)); continue; }
      active++;
      let released = false;
      job.resolve(() => { if (!released) { released=true;active--;drain(); } });
    }
  }
  function acquire(signal, priority = false) {
    if (signal?.aborted) return Promise.reject(makeAbort(signal));
    return new Promise((resolve,reject)=>{
      const job={signal,resolve,reject,abort:null,priority};
      job.abort=()=>{
        const index=waiting.indexOf(job);
        if(index>=0)waiting.splice(index,1);
        signal?.removeEventListener("abort",job.abort);
        reject(makeAbort(signal));
      };
      waiting.push(job);
      signal?.addEventListener("abort",job.abort,{once:true});
      drain();
    });
  }
  async function run(send,signal,{priority=false,onState}={}) {
    onState?.("queued");
    const release=await acquire(signal,priority);
    try {
      for(;;){
        await wait(signal,onState);
        if(signal?.aborted)throw makeAbort(signal);
        const gap=nextStartAt-now();
        if(gap>0){await sleep(gap,signal);continue;}
        nextStartAt=now()+minSpacing;break;
      }
      let value;
      try { value=await send(); }
      catch(error) { if(kazuIsRateLimited(error)||kazuIsTemporaryServiceFailure(error))record(error);throw error; }
      record(value);
      return value;
    } finally { release(); }
  }
  function cached(key,ttl,request,signal,onState) {
    if (signal?.aborted) return Promise.reject(makeAbort(signal));
    for (const [k,v] of cache) if(v.expires<=now())cache.delete(k);
    const hit=cache.get(key);
    if(hit){cache.delete(key);cache.set(key,hit);return Promise.resolve(hit.value);}
    let flight=flights.get(key);
    if(!flight){
      flight={controller:makeController(),users:0,done:false,promise:null,listeners:new Set(),phase:null};
      const current=flight;
      flight.promise=Promise.resolve().then(()=>{
        if(current.controller.signal.aborted)throw makeAbort(current.controller.signal);
        return request(current.controller.signal,phase=>{current.phase=phase;for(const listener of current.listeners){try{listener(phase);}catch{}}});
      }).then(value=>{
        if(!current.controller.signal.aborted && flights.get(key)===current){
          cache.set(key,{value,expires:now()+ttl});
          while(cache.size>cacheLimit)cache.delete(cache.keys().next().value);
        }
        return value;
      }).finally(()=>{
        current.done=true;
        if(flights.get(key)===current)flights.delete(key);
      });
      flights.set(key,flight);
    }
    flight.users++;
    if(typeof onState==="function"){flight.listeners.add(onState);if(flight.phase)try{onState(flight.phase);}catch{}}
    return new Promise((resolve,reject)=>{
      let finished=false;
      function finish(fn,value){
        if(finished)return;
        finished=true;signal?.removeEventListener("abort",onAbort);flight.listeners.delete(onState);
        flight.users--;
        if(!flight.done && flight.users===0){
          if(flights.get(key)===flight)flights.delete(key);
          flight.controller.abort();
        }
        fn(value);
      }
      const onAbort=()=>finish(reject,makeAbort(signal));
      signal?.addEventListener("abort",onAbort,{once:true});
      flight.promise.then(value=>finish(resolve,value),error=>finish(reject,error));
      if(signal?.aborted)onAbort();
    });
  }
  function pruneInvalidCache(){
    let removed=0;
    for(const [key,entry] of cache){
      if(!entry || entry.expires<=now() || kazuInvalidCacheValue(entry.value)){
        cache.delete(key);removed++;
      }
    }
    return removed;
  }
  return {run,wait,remaining,cached,pruneInvalidCache,clearCache:()=>{const count=cache.size;cache.clear();return count;}};
}
export function kazuMetadataCacheTtl(path,options={}) {
  const query=options.query || {};
  if(options.cache && options.cache!=="default" || Object.keys(options.headers || {}).length ||
     query.raw || query.token || query.continuation || path.includes("====token"))return 0;
  if(path==="/api/search" || path==="/api/suggest/")return 300000;
  if(path.startsWith("/api/video/"))return 180000;
  if(path.startsWith("/api/channel/"))return 180000;
  return 0;
}
