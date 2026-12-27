import { kazuUserErrorMessage } from "../diagnostics/userErrorMessage.js";
import { rankShorts } from "./shortsFeed.js";
// Keep the existing search API and classify only on explicit Shorts metadata.
export function searchQueryForKind(keyword,kind){
  const query=String(keyword||"").trim();
  return kind==="short"&&query&&!/(?:^|\s)#shorts(?:\s|$)/i.test(query)?query+" #shorts":query;
}
function kazuPublishedMillis(value,now){
  const text=String(value??"").normalize("NFKC").trim().toLowerCase();
  if(!text)return -Infinity;
  if(/^\d{10,13}$/.test(text))return Number(text)*(text.length===10?1000:1);
  if(/^(たった今|just now)$/.test(text))return now;
  if(/^(昨日|yesterday)$/.test(text))return now-86400000;
  const relative=text.match(/(\d+)\s*(秒|分|時間|日|週間?|[かヶカケ箇]?月|年|second|minute|hour|day|week|month|year)s?\s*(?:前|ago)/);
  if(relative){
    const unit=relative[2];
    const seconds=/秒|second/.test(unit)?1:/分|minute/.test(unit)?60:/時間|hour/.test(unit)?3600:
      /日|day/.test(unit)?86400:/週|week/.test(unit)?604800:/月|month/.test(unit)?2592000:31536000;
    return now-Number(relative[1])*seconds*1000;
  }
  const date=Date.parse(text.replace(/(\d{4})年(\d+)月(\d+)日/,"$1/$2/$3"));
  return Number.isFinite(date)?date:-Infinity;
}
function kazuNewestVideos(rows){
  const now=Date.now();
  return rows.map(row=>({row,time:kazuPublishedMillis(row.publishedAt,now)}))
    .sort((a,b)=>a.time===b.time?0:b.time-a.time).map(entry=>entry.row);
}
function kazuSearchRows(input){
  const rows=[];
  function visit(x,depth=0){
    if(!x||typeof x!=="object"||depth>8)return;
    if(Array.isArray(x)){for(const item of x)visit(item,depth+1);return}
    if(x.type==="channel"||x.type==="playlist"){rows.push(x);return}
    const videoId=x.videoId||x.video_id||x.navigationEndpoint?.watchEndpoint?.videoId||(/^[\w-]{11}$/.test(x.id||"")&&x.title?x.id:"");
    if(videoId){
      const title=typeof x.title==="string"?x.title:x.title?.simpleText||x.title?.runs?.map(v=>v.text).join("")||"";
      rows.push({...x,videoId,title,publishedTime:x.publishedTime||x.publishedAt||x.publishedTimeText?.simpleText||x.publishDate||x.uploadDate||""});return
    }
    for(const key of ["items","contents","sections","results","videos","shorts","data","videoRenderer","compactVideoRenderer","itemSectionRenderer","sectionListRenderer"])visit(x[key],depth+1);
  }
  visit(input);return rows;
}
function kazuNextSearchToken(data){
  for(const x of [data,data?.data,data?.results]){
    const token=x?.continuationToken||x?.nextToken||x?.continuation||x?.nextPageToken;
    if(typeof token==="string"&&token.trim())return token.trim();
  }
  return "";
}
export function kazuPlainResults(data,normalize){const long=[],other=[];for(const row of normalize(kazuSearchRows(data)))(row.type==="channel"||row.type==="playlist"?other:long).push(row);return {long,other}}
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
export function orderedShortSearchQueue(rows){
  const seen=new Set(),queue=[];
  for(const row of rows||[]){
    const id=String(row?.videoId||row?.id||"");
    if(row?.type!=="short"||!/^[A-Za-z0-9_-]{11}$/.test(id)||seen.has(id))continue;
    seen.add(id);
    queue.push({id,title:String(row.title||"ショート"),channel:String(row.channel||"")});
  }
  return queue;
}
export function createKazuSearchOptions(search,normalize,decorate=rows=>rows,readPlaybackMode=()=>"1"){
  return {
    name:"SearchView",props:{query:{type:String,default:""}},
    data(){return {searchKind:"long",videos:[],otherResults:[],loading:false,error:null,lastQuery:"",retrying:false,loadingMore:false,continuationToken:null,loadMoreError:null,searchSequence:0,searchController:null,usedTokens:new Set(),shortSequence:[],shortSequenceIndex:0,shortSequenceRun:0,shortSequenceMode:"1"}},
    watch:{query:{immediate:true,handler(query){
      this.stopShortSequence();
      document.title=query?query+" - 検索":"検索結果";
      this.lastQuery=String(query||"").trim();
      if(this.lastQuery){void this.fetchSearchResults(this.lastQuery);return}
      this.searchSequence++;this.searchController?.abort();this.searchController=null;
      this.videos=[];this.otherResults=[];this.usedTokens.clear();this.continuationToken=null;
      this.loading=false;this.loadingMore=false;this.retrying=false;this.error=null;this.loadMoreError=null;
    }}},
    beforeUnmount(){this.searchSequence++;this.searchController?.abort();this.searchController=null},
    methods:{
      startShortSequence(){
        if(this.searchKind!=="short"||this.loading||this.error)return;
        const queue=orderedShortSearchQueue(this.videos);
        if(!queue.length)return;
        this.shortSequenceRun++;
        this.shortSequence=queue;
        this.shortSequenceIndex=0;
        const mode=String(readPlaybackMode());
        this.shortSequenceMode=["1","2","mp4"].includes(mode)?mode:"1";
      },
      stopShortSequence(){
        this.shortSequenceRun++;
        this.shortSequence=[];
        this.shortSequenceIndex=0;
      },
      moveShortSequence(run,index,target){
        if(run!==this.shortSequenceRun||index!==this.shortSequenceIndex||!this.shortSequence.length)return;
        if(!Number.isInteger(target)||target<0||target>this.shortSequence.length)return;
        this.shortSequenceIndex=target;
      },
      setSearchKind(kind){
        if(!["long","short"].includes(kind)||kind===this.searchKind)return;
        this.stopShortSequence();
        this.searchKind=kind;
        if(this.lastQuery){this.retrying=false;void this.fetchSearchResults(this.lastQuery)}
      },
      async fetchSearchResults(query,{append=false,token=null}={}){
        if(!query||(append&&(this.loadingMore||this.loading)))return;
        if(!append)this.stopShortSequence();
        const sequence=append?this.searchSequence:++this.searchSequence,kind=this.searchKind;
        this.searchController?.abort();
        const controller=new AbortController();this.searchController=controller;
        const current=()=>sequence===this.searchSequence&&!controller.signal.aborted&&kind===this.searchKind;
        if(append){this.loadingMore=true;this.loadMoreError=null}
        else{this.loading=true;this.loadingMore=false;this.error=null;this.loadMoreError=null;this.videos=[];this.otherResults=[];this.usedTokens.clear();this.continuationToken=null}
        let next=token;
        try{
          {
            const data=await search({query:next?"":searchQueryForKind(query,kind),token:next},{signal:controller.signal});
            if(!current())return;
            const groups=kind==="long"?kazuPlainResults(data,normalize):splitSearchVideoKinds(data,normalize),incoming=decorate(groups[kind]);
            this.videos=mergeSearchRows(this.videos,incoming);
            if(kind==="long")this.videos=kazuNewestVideos(this.videos);
            if(kind==="long")this.otherResults=mergeSearchRows(this.otherResults,decorate(groups.other));
            const continuation=kazuNextSearchToken(data);
            next=continuation&&!this.usedTokens.has(continuation)?continuation:null;
            if(next)this.usedTokens.add(next);
            this.continuationToken=next;
            
          }
        }catch(error){
          if(!current()||error?.name==="AbortError")return;
          const message=kazuUserErrorMessage(error,"search");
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

function renderShortSearchSequence(h,StreamPlayer,vm){
  if(vm.searchKind!=="short"||vm.loading||vm.error||!vm.videos.length)return null;
  const btn=(text,action,disabled=false,primary=false)=>h("button",{type:"button",class:"search-kind-button",disabled,onClick:action,style:primary?{fontWeight:"700",background:"var(--accent-color)",color:"var(--on-accent)",borderColor:"transparent"}:undefined},text);
  const run=vm.shortSequenceRun,index=vm.shortSequenceIndex,items=vm.shortSequence,item=items[index];
  return h("section",{class:"kazu-short-search-sequence",style:"padding:8px 10px 12px;min-width:0;"},[
    h("div",{style:"display:flex;flex-wrap:wrap;gap:8px;align-items:center;"},[
      btn("▶ 順番に再生する",()=>vm.startShortSequence(),false,true),
      items.length?btn("終了",()=>vm.stopShortSequence()):null,
      items.length?h("span",{role:"status","aria-live":"polite",style:"font-size:.9rem;color:var(--text-secondary)"},item?(index+1)+" / "+items.length+" 本目":"すべて再生しました（"+items.length+"本）"):null
    ]),
    item?h("div",{style:"margin:12px auto 0;max-width:760px;width:100%;min-width:0;"},[
      h("div",{style:"display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:8px"},[
        h("strong",{style:"color:var(--text-primary);overflow-wrap:anywhere;min-width:0;"},item.title),
        h("div",{style:"display:flex;gap:8px;flex-wrap:wrap;"},[
          btn("前へ",()=>vm.moveShortSequence(run,index,index-1),index===0),
          btn("次へ",()=>vm.moveShortSequence(run,index,index+1),index>=items.length-1)
        ])
      ]),
      h(StreamPlayer,{key:"short-sequence:"+run+":"+index,videoId:item.id,videoTitle:item.title,videoArtist:item.channel,streamType:vm.shortSequenceMode,sequencePlayback:true,onEnded:()=>vm.moveShortSequence(run,index,index+1)})
    ]):null
  ]);
}

export function renderKazuFilteredSearch(h,VideoList,Skeleton,vm,StreamPlayer){
  const label=vm.searchKind==="short"?"ショート":"ロング";
  const tab=(kind,text)=>h("button",{type:"button",class:["search-kind-button",{active:vm.searchKind===kind}],"aria-pressed":vm.searchKind===kind,onClick:()=>vm.setSearchKind(kind)},text);
  const skeleton=(count,heading,label)=>h(Skeleton,{variant:"grid",count,heading,label});
  return h("div",{class:"search-results-page"},[
    h("div",{class:"search-kind-tabs",role:"group","aria-label":"動画の種類"},[tab("long","ロング"),tab("short","ショート")]),
    renderShortSearchSequence(h,StreamPlayer,vm),
    vm.loading||vm.retrying?skeleton(6,true,"検索結果を読み込んでいます"):null,
    vm.error?h("div",{class:"error"},[vm.error,h("button",{class:"retry-btn",type:"button",disabled:vm.retrying,onClick:vm.retry},vm.retrying?"再読み込み中…":"再試行")]):null,
    !vm.loading&&!vm.error&&vm.videos.length?h(VideoList,{key:vm.searchSequence,videos:vm.videos,title:label+"の検索結果: "+vm.query,sequentialThumbnails:true}):null,
    !vm.loading&&!vm.loadingMore&&!vm.error&&!vm.videos.length?h("div",{class:"no-results"},label+"動画が見つかりませんでした。"):null,
    !vm.loading&&!vm.error&&vm.searchKind==="long"&&vm.otherResults.length?h(VideoList,{key:"other-"+vm.searchSequence,videos:vm.otherResults,title:"チャンネル・再生リスト",sequentialThumbnails:true}):null,
    vm.loadingMore&&!vm.loading&&!vm.error?skeleton(3,false,"検索結果をさらに読み込んでいます"):null,
    !vm.loading&&!vm.error&&(vm.continuationToken||vm.loadMoreError)?h("div",{class:"load-more-row"},[
      h("div",null,[vm.continuationToken?h("button",{type:"button",class:"retry-btn",disabled:vm.loadingMore,onClick:vm.loadMore},vm.loadingMore?"さらに読み込み中…":"検索結果をさらに表示"):null,
      vm.loadMoreError?h("p",{class:"error"},vm.loadMoreError):null])
    ]):null
  ]);
}
