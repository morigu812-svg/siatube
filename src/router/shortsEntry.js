// A UI navigation gate, not a security or authorization boundary.
let kazuShortsEntryAllowed=false;

export function createAmbientTapCounter(){
  let taps=0;
  return {
    reset(){taps=0},
    tap(){taps+=1;if(taps!==5)return false;taps=0;return true},
  };
}
export function guardShortsEntry(to){
  if(to.name!=="Shorts"){kazuShortsEntryAllowed=false;return true}
  const permitted=kazuShortsEntryAllowed;
  kazuShortsEntryAllowed=false;
  return permitted?true:{name:"Home",replace:true};
}
export async function enterShortsFromSettings(router){
  if(router.currentRoute.value.name==="Shorts")return;
  kazuShortsEntryAllowed=true;
  try{await router.push({name:"Shorts"})}
  finally{kazuShortsEntryAllowed=false}
}
