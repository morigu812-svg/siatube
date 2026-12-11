export function isStandaloneMusicEdition(root=globalThis.document?.documentElement){
  return root?.getAttribute?.("data-kazu-edition")==="music";
}
export function guardMusicEdition(to,standalone=isStandaloneMusicEdition()){
  if(standalone)return to.name==="Music"?true:{name:"Music",replace:true};
  return to.name==="Music"?{name:"Home",replace:true}:true;
}
// Keep GAS /exec and iframe addresses unchanged during Music navigation.
export function createMusicMemoryHistory(){
  let entries=["/music"],index=0;
  const listeners=new Set();
  return {
    base:"",get location(){return entries[index]},get state(){return {}},
    createHref(to){return to},
    push(to){entries.splice(index+1);entries.push(to);index++},
    replace(to){entries[index]=to},
    listen(fn){listeners.add(fn);return ()=>listeners.delete(fn)},
    destroy(){listeners.clear();entries=["/music"];index=0},
    go(delta,trigger=true){
      const from=entries[index],next=Math.max(0,Math.min(entries.length-1,index+delta)),actual=next-index;
      index=next;
      if(trigger&&actual)for(const fn of listeners)fn(entries[index],from,{type:"pop",direction:actual<0?"back":"forward",delta:actual});
    }
  };
}
