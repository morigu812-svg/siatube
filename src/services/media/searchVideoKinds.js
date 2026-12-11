import { rankShorts } from "./shortsFeed.js";
// Keep the existing search API and classify only on explicit Shorts metadata.
export function searchQueryForKind(keyword,kind){
  const query=String(keyword||"").trim();
  return kind==="short"&&query&&!/(?:^|\s)#shorts(?:\s|$)/i.test(query)?query+" #shorts":query;
}
export function splitSearchVideoKinds(data,normalize){
  const shortRecords=rankShorts(data),shortIds=new Set(shortRecords.map(row=>row.id));
  const rows=normalize(Array.isArray(data)?data:data?.items);
  const long=[],other=[];
  for(const row of rows){
    if(row.type==="channel"||row.type==="playlist"){other.push(row);continue}
    if(!shortIds.has(row.videoId||row.id)&&row.type!=="short"&&row.type!=="shorts")long.push(row);
  }
  const rawById=new Map();
  function visit(value,depth=0){
    if(!value||typeof value!=="object"||depth>7)return;
    if(Array.isArray(value)){value.forEach(item=>visit(item,depth+1));return}
    const possible=[value.videoId,value.navigationEndpoint?.reelWatchEndpoint?.videoId,value.reelWatchEndpoint?.videoId,value.id];
    for(const url of [value.url,value.videoUrl,value.href,value.navigationEndpoint?.commandMetadata?.webCommandMetadata?.url]){
      if(typeof url==="string"){const match=url.match(/\/shorts\/([A-Za-z0-9_-]{11})(?:[/?#]|$)/);if(match)possible.push(match[1])}
    }
    const id=possible.find(value=>shortIds.has(value));
    if(id&&!rawById.has(id))rawById.set(id,value);
    for(const key of ["items","contents","sections","results","videos","shorts","reelItemRenderer","shortsLockupViewModel"])visit(value[key],depth+1);
  }
  visit(data);
  const byId=new Map(shortRecords.map(row=>[row.id,row]));
  const ordered=[...rawById.keys(),...shortRecords.map(row=>row.id).filter(id=>!rawById.has(id))];
  const short=ordered.map(id=>{
    const record=byId.get(id),raw=rawById.get(id)||{};
    const normalized=normalize([{...raw,type:"video",videoId:id,title:record.title,channelName:record.channel||raw.channelName}])[0]||{};
    return {...normalized,type:"short",id,videoId:id,title:record.title,channel:record.channel||normalized.channel||"",channelId:raw.channelId||raw.author?.id||normalized.channelId||"",viewCount:record.views};
  });
  return {long,short,other};
}
export function mergeSearchRows(previous,incoming){
  const result=previous.slice(),seen=new Set(result.map(row=>row.type+":"+row.id+":"+(row.playlistId||"")));
  for(const row of incoming){const key=row.type+":"+row.id+":"+(row.playlistId||"");if(!seen.has(key)){seen.add(key);result.push(row)}}
  return result;
}
export function createKazuSearchOptions(search,normalize,decorate=rows=>rows){
  return {
    name:"SearchView",props:{query:{type:String,default:""}},
    data(){return {searchKind:"long",videos:[],otherResults:[],loading:false,error:null,lastQuery:"",retrying:false,loadingMore:false,continuationToken:null,loadMoreError:null,searchSequence:0,searchController:null,usedTokens:new Set()}},
    watch:{query:{immediate:true,handler(query){
      document.title=query?query+" - 検索":"検索結果";
      this.lastQuery=String(query||"").trim();
      if(this.lastQuery){void this.fetchSearchResults(this.lastQuery);return}
      this.searchSequence++;this.searchController?.abort();this.searchController=null;
      this.videos=[];this.otherResults=[];this.usedTokens.clear();this.continuationToken=null;
      this.loading=false;this.loadingMore=false;this.retrying=false;this.error=null;this.loadMoreError=null;
    }}},
    beforeUnmount(){this.searchSequence++;this.searchController?.abort();this.searchController=null},
    methods:{
      setSearchKind(kind){
        if(!["long","short"].includes(kind)||kind===this.searchKind)return;
        this.searchKind=kind;
        if(this.lastQuery){this.retrying=false;void this.fetchSearchResults(this.lastQuery)}
      },
      async fetchSearchResults(query,{append=false,token=null}={}){
        if(!query||(append&&(this.loadingMore||this.loading)))return;
        const sequence=append?this.searchSequence:++this.searchSequence,kind=this.searchKind;
        this.searchController?.abort();
        const controller=new AbortController();this.searchController=controller;
        const current=()=>sequence===this.searchSequence&&!controller.signal.aborted&&kind===this.searchKind;
        if(append){this.loadingMore=true;this.loadMoreError=null}
        else{this.loading=true;this.loadingMore=false;this.error=null;this.loadMoreError=null;this.videos=[];this.otherResults=[];this.usedTokens.clear();this.continuationToken=null}
        let next=token;
        try{
          // If the first page has no matching videos, check one extra page.
          // The continuation button remains usable even when both pages are empty.
          for(let page=0;page<(append?1:2);page++){
            const data=await search({query:next?"":searchQueryForKind(query,kind),token:next},{signal:controller.signal});
            if(!current())return;
            const groups=splitSearchVideoKinds(data,normalize),incoming=decorate(groups[kind]);
            this.videos=mergeSearchRows(this.videos,incoming);
            if(kind==="long")this.otherResults=mergeSearchRows(this.otherResults,decorate(groups.other));
            const continuation=String(data?.continuationToken||data?.nextToken||"").trim();
            next=continuation&&!this.usedTokens.has(continuation)?continuation:null;
            if(next)this.usedTokens.add(next);
            this.continuationToken=next;
            if(this.videos.length||!next)break;
          }
        }catch(error){
          if(!current()||error?.name==="AbortError")return;
          const message=(error?.connectionFailure||[401,403,429].includes(error?.status))?error.message:(append?"検索結果の追加取得に失敗しました":"検索APIの取得に失敗しました");
          if(append||this.videos.length||this.otherResults.length)this.loadMoreError=message;
          else this.error=message;
        }finally{
          if(this.searchController===controller)this.searchController=null;
          if(sequence===this.searchSequence&&kind===this.searchKind){this.loading=false;this.loadingMore=false;this.retrying=false}
        }
      },
      loadMore(){if(this.continuationToken&&!this.loading&&!this.loadingMore)return this.fetchSearchResults(this.lastQuery,{append:true,token:this.continuationToken})},
      retry(){if(this.lastQuery){this.retrying=true;return this.fetchSearchResults(this.lastQuery)}}
    }
  };
}
