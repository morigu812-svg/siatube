export const KAZU_DESIGN_KEY = "kazu.design.v1";
export function createKazuDesignController({documentRef,getStorage=()=>globalThis.localStorage,liquidGlassCss,youtubeCss,getLegacyDark=()=>false,mediaQuery}){
 const root=documentRef.documentElement;
 const style=documentRef.getElementById("kazu-active-design")||documentRef.createElement("style");
 style.id="kazu-active-design";
 let current="liquid-glass",previousDark=root.classList.contains("dark-mode"),saved;
 try{saved=getStorage()?.getItem(KAZU_DESIGN_KEY);}catch{}
 function apply(value,persist=false){
  const next=value==="youtube"?"youtube":"liquid-glass";
  if(current!=="youtube"&&next==="youtube")previousDark=root.classList.contains("dark-mode");
  if(current==="youtube"&&next!=="youtube")root.classList.toggle("dark-mode",previousDark);
  current=next;
  const css=next==="youtube"?youtubeCss:liquidGlassCss;
  if(style.textContent!==css)style.textContent=css;
  if(root.dataset.kazuDesign!==next)root.dataset.kazuDesign=next;
  if(next==="youtube")root.classList.toggle("dark-mode",Boolean(mediaQuery?.matches));
  if(!style.isConnected)documentRef.head.appendChild(style);
  if(persist){try{getStorage()?.setItem(KAZU_DESIGN_KEY,next);}catch{}}
  return current;
 }
 try{previousDark=Boolean(getLegacyDark());}catch{}
 root.classList.toggle("dark-mode",previousDark);
 apply(saved);
 const syncAppearance=()=>{if(current==="youtube")root.classList.toggle("dark-mode",Boolean(mediaQuery?.matches));};
 if(mediaQuery?.addEventListener)mediaQuery.addEventListener("change",syncAppearance);else mediaQuery?.addListener?.(syncAppearance);
 return {get:()=>current,set:value=>apply(value,true),dispose:()=>{if(mediaQuery?.removeEventListener)mediaQuery.removeEventListener("change",syncAppearance);else mediaQuery?.removeListener?.(syncAppearance);}};
}
let kazuDesignController;
export function kazuInstallDesign({liquidGlassCss,youtubeCss,getLegacyDark}){
 if(typeof document==="undefined")return;
 let mediaQuery;
 try{mediaQuery=globalThis.matchMedia?.("(prefers-color-scheme: dark)");}catch{}
 kazuDesignController?.dispose();
 kazuDesignController=createKazuDesignController({documentRef:document,liquidGlassCss,youtubeCss,getLegacyDark,mediaQuery});
}
export function kazuGetDesign(){return kazuDesignController?.get()||"liquid-glass";}
export function kazuSetDesign(value){return kazuDesignController?.set(value)||"liquid-glass";}
export function kazuIsYouTubeDesign(){return kazuGetDesign()==="youtube";}
