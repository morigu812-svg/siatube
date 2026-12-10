export function createShortsPreloader(fetchers={},now=Date.now){
  let slot=null;
  function clear(){const old=slot;slot=null;old?.controller.abort()}
  function prime(mode,id){
    if(!id||typeof fetchers[mode]!=="function"){clear();return}
    if(slot?.mode===mode&&slot.id===id&&now()-slot.created<45000)return;
    clear();
    const entry={mode,id,created:now(),controller:new AbortController(),promise:null};
    slot=entry;
    entry.promise=Promise.resolve().then(()=>fetchers[mode](id,{signal:entry.controller.signal,retries:0,timeout:30000})).then(data=>({ok:true,data}),()=>({ok:false}));
  }
  function take(mode,id,options={},fallback){
    const entry=slot;
    if(options.forceRefresh||!entry||entry.mode!==mode||entry.id!==id||now()-entry.created>=45000)return fallback(id,options);
    slot=null;
    const signal=options.signal;
    if(signal?.aborted){entry.controller.abort();return Promise.reject(signal.reason||new DOMException("Aborted","AbortError"))}
    return new Promise((resolve,reject)=>{
      let settled=false;
      const finish=(fn,value)=>{if(settled)return;settled=true;signal?.removeEventListener("abort",abort);fn(value)};
      const abort=()=>{entry.controller.abort();finish(reject,signal.reason||new DOMException("Aborted","AbortError"))};
      signal?.addEventListener("abort",abort,{once:true});
      entry.promise.then(result=>{
        if(settled)return;
        if(result.ok)finish(resolve,result.data);
        else{signal?.removeEventListener("abort",abort);settled=true;Promise.resolve().then(()=>fallback(id,options)).then(resolve,reject)}
      });
    });
  }
  return {prime,take,clear};
}
