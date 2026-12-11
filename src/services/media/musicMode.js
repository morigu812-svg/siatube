// Use explicit music-video metadata or a recognizable MV label.
// Do not treat every music-category video, audio track or Shorts result as a music video.
export function musicVideoRows(data){
  const rows=Array.isArray(data)?data:Array.isArray(data?.items)?data.items:[];
  const seen=new Set(),result=[];
  function text(value){
    if(typeof value==="string")return value;
    if(Array.isArray(value))return value.map(text).join(" ");
    return value?.simpleText||value?.text||text(value?.runs||[]);
  }
  for(const row of rows){
    if(!row||typeof row!=="object")continue;
    const id=String(row.videoId||row.id||""),title=text(row.title).normalize("NFKC");
    const type=String(row.type||"").toLowerCase(),kind=String(row.musicVideoType||row.videoType||row.contentType||"").toUpperCase();
    if(!/^[A-Za-z0-9_-]{11}$/.test(id)||seen.has(id)||row.isLive||row.isUpcoming||row.isShort||row.isShorts||
      ["live","upcoming","short","shorts","channel","playlist","post","reel"].includes(type)||
      /SHORT|REEL/.test(kind)||/\/shorts\//i.test(row.url||row.videoUrl||""))continue;
    if(/(?:lyric(?:s)?\s*video|official\s*audio|audio\s*only|歌詞動画|リリックビデオ|カラオケ|karaoke|reaction|リアクション|\bteaser\b|予告|#shorts|メイキング|behind the scenes|making of)/i.test(title))continue;
    if(["MUSIC_VIDEO_TYPE_ATV","MUSIC_VIDEO_TYPE_UGC","MUSIC_VIDEO_TYPE_PODCAST_EPISODE"].includes(kind))continue;
    const explicit=row.isMusicVideo===true||["MUSIC_VIDEO_TYPE_OMV","MUSIC_VIDEO","OFFICIAL_MUSIC_VIDEO"].includes(kind);
    const label=/(?:music\s*video|ミュージック[・\s]?ビデオ|ミュージックビデオ|(?:^|[^A-Za-z0-9])M\.?V\.?(?:$|[^A-Za-z0-9]))/i.test(title);
    if(!explicit&&!label)continue;
    seen.add(id);
    const thumbnail=row.thumbnails?.standard?.url||row.thumbnails?.medium?.url||(Array.isArray(row.thumbnails)?row.thumbnails.find(item=>item?.url)?.url:"")||row.thumbnail||"";
    const safeImage=value=>typeof value==="string"&&/^(https:\/\/|data:image\/(?:jpeg|webp|png);base64,)/i.test(value)?value:"";
    const duration=typeof row.duration==="string"&&/^\d{1,3}(?::\d{2}){1,2}$/.test(row.duration)?row.duration:"";
    const avatar=safeImage(row.channelIcon||row.channelIcons?.[0]?.url||row.author?.avatar||"");
    const stats=text(row.viewCounts?.short||row.viewCounts?.full||row.viewCountText||"");
    result.push({id,title:title||"Music Video",channel:text(row.channelName||row.channel||row.author?.name||row.author),duration,avatar,stats,thumbnail:typeof thumbnail==="string"&&/^(https:\/\/|data:image\/(?:jpeg|webp|png);base64,)/i.test(thumbnail)?thumbnail:""});
  }
  return result;
}

const KAZU_MUSIC_LAYOUT_CSS="\n.kazu-music-header.header-wrapper{display:flex!important;align-items:center!important;justify-content:initial!important;gap:8px!important;height:56px!important;padding:0 16px!important;background:var(--bg-primary,#fff)!important;border:0!important;box-shadow:none!important;backdrop-filter:none!important}\n.kazu-music-header .toggle-sidebar-button{display:flex!important;order:0;flex:0 0 40px;margin:0!important;border-radius:50%!important}\n.kazu-music-header .header-brand{order:1;flex:0 0 auto;min-width:0;padding:0 6px!important;background:transparent!important}\n.kazu-music-header .brand-name{font-size:18px!important;letter-spacing:-.7px!important}\n.kazu-music-header .brand-name small{display:none!important}\n.kazu-music-header .header-search{order:2;flex:1 1 640px!important;max-width:640px!important;min-width:0!important;position:relative!important;margin:0 auto!important;height:40px!important}\n.kazu-music-header .search-input{border-radius:40px 0 0 40px!important;background:var(--bg-primary,#fff)!important;font-size:16px!important;padding-left:16px!important}\n.kazu-music-header .search-button{border-radius:0 40px 40px 0!important;flex:0 0 64px!important}\n.kazu-music-header .clear-button{right:64px!important}\n.kazu-music-header .kazu-music-header-action{order:3;flex:0 0 auto;min-width:40px;white-space:nowrap;margin-left:8px!important}\n#app:has(.kazu-music-shell){padding-top:56px!important;padding-bottom:0!important}\n.app-content.kazu-music-shell{margin:0!important;padding:0!important;width:100%!important;max-width:none!important;min-height:calc(100dvh - 56px);transition:none!important}\n.kazu-music-view{--music-side:72px;--music-bg:var(--bg-primary,#fff);--music-muted:var(--text-secondary,#606060);--music-chip:var(--bg-secondary,#f2f2f2);color:var(--text-primary,#0f0f0f);background:var(--music-bg);font-family:Arial,\"Hiragino Kaku Gothic ProN\",Meiryo,sans-serif;line-height:1.4;min-height:calc(100dvh - 56px);box-sizing:border-box}\n.kazu-music-expanded .kazu-music-view{--music-side:240px}\n.kazu-music-view *, .kazu-music-view *:before,.kazu-music-view *:after{box-sizing:border-box}\n.kazu-music-nav{position:fixed;top:56px;bottom:0;left:0;z-index:990;width:var(--music-side);padding:8px 4px;overflow-y:auto;background:var(--music-bg);scrollbar-width:thin;transition:none}\n.kazu-music-expanded .kazu-music-nav{padding:8px 12px}\n.kazu-music-nav button{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:5px;width:100%;height:64px;border:0;border-radius:10px;background:transparent;color:inherit;font:400 10px/1.2 inherit;font-size:10px;cursor:pointer}\n.kazu-music-expanded .kazu-music-nav button{flex-direction:row;justify-content:flex-start;gap:22px;height:40px;padding:0 12px;font-size:14px;text-align:left}\n.kazu-music-nav button.active,.kazu-music-nav button:hover{background:var(--music-chip)}\n.kazu-music-nav button.active{font-weight:600}\n.kazu-music-nav svg{flex:none;width:24px;height:24px}\n.kazu-music-nav hr{border:0;border-top:1px solid var(--border-color,#ddd);margin:12px 8px}\n.kazu-music-nav-label{display:none;font-size:16px;font-weight:600;padding:8px 12px}\n.kazu-music-expanded .kazu-music-nav-label{display:block}\n.kazu-music-feed{margin-left:var(--music-side);padding:0 24px 32px;min-width:0;max-width:none}\n.kazu-music-chips{position:sticky;top:56px;z-index:50;display:flex;gap:12px;align-items:center;overflow-x:auto;scrollbar-width:none;padding:12px 0 16px;background:var(--music-bg)}\n.kazu-music-chips::-webkit-scrollbar{display:none}\n.kazu-music-chips button{flex:none;border:0;border-radius:8px;background:var(--music-chip);color:inherit;padding:7px 12px;font-size:14px;font-weight:500;line-height:18px;cursor:pointer;white-space:nowrap}\n.kazu-music-chips button.active{color:var(--music-bg);background:var(--text-primary,#0f0f0f)}\n.kazu-music-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:32px 16px;padding:8px 0}\n@media(min-width:1640px){.kazu-music-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}\n@media(max-width:1100px){.kazu-music-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}\n.kazu-music-card{display:block;text-align:left;min-width:0;color:inherit;background:transparent!important;border:0!important;box-shadow:none!important;padding:0!important;border-radius:0!important;cursor:pointer;font:inherit}\n.kazu-music-thumb{position:relative;aspect-ratio:16/9;border-radius:12px;overflow:hidden;background:var(--music-chip);display:grid;place-items:center}\n.kazu-music-thumb img{width:100%;height:100%;object-fit:cover;display:block}\n.kazu-music-thumb .kazu-music-placeholder{font-size:32px;color:var(--music-muted)}\n.kazu-music-duration{position:absolute;bottom:7px;right:7px;color:#fff;background:#000c;border-radius:4px;font-size:12px;line-height:18px;padding:0 4px}\n.kazu-music-detail{display:flex;gap:12px;padding-top:12px;min-width:0}\n.kazu-music-avatar{width:36px;height:36px;flex:none;border-radius:50%;overflow:hidden;background:var(--music-chip);display:grid;place-items:center;font-size:14px;font-weight:600}\n.kazu-music-avatar img{width:100%;height:100%;object-fit:cover}\n.kazu-music-meta{min-width:0}\n.kazu-music-card-title{font-size:16px;font-weight:600;line-height:22px;overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2;margin:0 0 4px}\n.kazu-music-byline,.kazu-music-stats{font-size:14px;color:var(--music-muted);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.kazu-music-results{max-width:1120px;margin:0 auto;display:grid;gap:16px;padding:8px 0}\n.kazu-music-results .kazu-music-card{display:grid;grid-template-columns:minmax(220px,40%) minmax(0,1fr);gap:16px}\n.kazu-music-results .kazu-music-detail{padding:4px 0;gap:8px;align-items:flex-start;flex-direction:column}\n.kazu-music-results .kazu-music-card-title{font-size:18px;line-height:25px}\n.kazu-music-results .kazu-music-avatar{display:none}\n.kazu-music-status{padding:28px 12px;color:var(--music-muted);font-size:14px;text-align:center}\n.kazu-music-status button,.kazu-music-back{border:0;border-radius:18px;padding:9px 16px;color:inherit;background:var(--music-chip);font-weight:500;cursor:pointer}\n.kazu-music-skeleton .kazu-music-thumb,.kazu-music-skeleton .kazu-music-line{background:var(--music-chip)}\n.kazu-music-line{display:block;height:14px;border-radius:8px;margin-top:12px;width:85%}\n.kazu-music-line.short{width:48%;margin-top:8px}\n.kazu-music-view.is-watching .kazu-music-nav{display:none}\n.kazu-music-view.is-watching .kazu-music-feed{margin-left:0}\n.kazu-music-watch{display:grid;grid-template-columns:minmax(0,1fr) minmax(290px,402px);gap:24px;max-width:1800px;margin:0 auto;padding:24px 0}\n.kazu-music-watch-primary{min-width:0}\n.kazu-music-watch-player{border-radius:12px;overflow:hidden;background:#000}\n.kazu-music-watch-player .video-wrapper{width:100%!important}\n.kazu-music-watch-title{font-size:20px;line-height:28px;font-weight:650;margin:14px 0 12px}\n.kazu-music-watch-info{display:flex;align-items:center;gap:12px;flex-wrap:wrap}\n.kazu-music-watch-info .kazu-music-back{margin-left:auto}\n.kazu-music-upnext{min-width:0;display:grid;align-content:start;gap:10px}\n.kazu-music-upnext h2{font-size:16px;margin:0 0 4px}\n.kazu-music-upnext .kazu-music-card{display:grid;grid-template-columns:minmax(110px,168px) minmax(0,1fr);gap:8px}\n.kazu-music-upnext .kazu-music-thumb{border-radius:8px}\n.kazu-music-upnext .kazu-music-detail{padding:0}\n.kazu-music-upnext .kazu-music-avatar{display:none}\n.kazu-music-upnext .kazu-music-card-title{font-size:14px;line-height:19px}\n.kazu-music-upnext .kazu-music-byline,.kazu-music-upnext .kazu-music-stats{font-size:12px}\n.kazu-music-overlay{display:none}\n@media(max-width:1050px){.kazu-music-watch{grid-template-columns:minmax(0,1fr)}.kazu-music-upnext .kazu-music-card{grid-template-columns:minmax(128px,200px) minmax(0,1fr)}}\n@media(max-width:789px){\n.kazu-music-header.header-wrapper{padding:0 8px!important;gap:5px!important}\n.kazu-music-header .toggle-sidebar-button{flex-basis:32px;height:40px!important}\n.kazu-music-header .header-brand{padding:0 2px!important}\n.kazu-music-header .brand-name{display:none!important}\n.kazu-music-header .search-button{flex-basis:40px!important}\n.kazu-music-header .clear-button{right:40px!important}\n.kazu-music-header .kazu-music-header-action{margin:0!important;padding:6px!important;min-width:36px!important}\n.kazu-music-view{--music-side:0px!important}\n.kazu-music-nav{display:none}\n.kazu-music-expanded .kazu-music-nav{display:block;width:240px;z-index:995}\n.kazu-music-expanded .kazu-music-overlay{display:block;position:fixed;z-index:980;inset:56px 0 0;background:#0006;pointer-events:none}\n.kazu-music-feed{margin-left:0;padding:0 12px 24px}\n.kazu-music-chips{gap:8px;padding:10px 0 12px}\n.kazu-music-grid{gap:24px 12px}\n.kazu-music-results .kazu-music-card{grid-template-columns:minmax(110px,43%) minmax(0,1fr);gap:10px}\n.kazu-music-results .kazu-music-card-title{font-size:14px;line-height:20px}\n.kazu-music-watch{padding:12px 0}\n.kazu-music-watch-player{border-radius:8px}\n.kazu-music-card-title{font-size:14px;line-height:19px}\n.kazu-music-byline,.kazu-music-stats{font-size:12px}\n.kazu-music-avatar{width:30px;height:30px}\n.kazu-music-detail{gap:8px;padding-top:8px}\n}\n@media(max-width:480px){.kazu-music-grid{grid-template-columns:minmax(0,1fr);gap:24px}.kazu-music-thumb{border-radius:8px}.kazu-music-upnext .kazu-music-card{grid-template-columns:44% minmax(0,1fr)}}\n";
const musicSections=[["","すべて"],["人気","人気"],["J-POP","J-POP"],["K-POP","K-POP"],["洋楽","洋楽"],["ロック","ロック"],["アニメ","アニメ"]];
function musicHistoryRead(){
  try{const value=JSON.parse(localStorage.getItem("kazu-music-history-v1")||"[]");return Array.isArray(value)?value.filter(row=>row&&/^[A-Za-z0-9_-]{11}$/.test(row.id||"")).slice(0,150):[]}catch{return []}
}
function musicHistoryAdd(row){
  const record={...row,thumbnail:/^https:\/\//i.test(row.thumbnail||"")?row.thumbnail:"",avatar:/^https:\/\//i.test(row.avatar||"")?row.avatar:""};
  try{localStorage.setItem("kazu-music-history-v1",JSON.stringify([record,...musicHistoryRead().filter(item=>item.id!==row.id)].slice(0,150)))}catch{}
}
function musicNavIcon(h,name){
  const paths={home:"M3 10.5 12 3l9 7.5V21h-6v-7H9v7H3z",popular:"M12 22c4.5 0 7-3 7-7 0-3-2-6-4-8 0 3-2 4-3 5 0-5-3-8-5-10 1 5-2 8-2 13 0 4 3 7 7 7z",music:"M9 18V5l11-2v13 M9 18a3 3 0 1 1-3-3c1 0 2 .4 3 1 M20 16a3 3 0 1 1-3-3c1 0 2 .4 3 1",history:"M3 11a9 9 0 1 1 2.2 6.4 M3 5v6h6 M12 7v5l4 2"};
  return h("svg",{viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":1.8,"stroke-linecap":"round","stroke-linejoin":"round","aria-hidden":"true"},[h("path",{d:paths[name]||paths.music})]);
}
export function createKazuMusicView(h,search,loadTrends,StreamPlayer){
  return {name:"KazuTubeMusic",props:{query:{type:String,default:""},videoId:{type:String,default:""},section:{type:String,default:""}},
    data(){return {rows:[],loading:false,error:"",controller:null,sequence:0}},
    computed:{
      feedKey(){return JSON.stringify([this.query,this.section])},
      selected(){return this.rows.find(row=>row.id===this.videoId)||null},
      isResults(){return !!this.query||this.section==="history"}
    },
    watch:{
      feedKey:{immediate:true,handler(){void this.loadMusic(this.query)}},
      selected(row){if(!row)return;musicHistoryAdd(row);document.title=row.title+" - KazuTubeMusic";this.$nextTick(()=>window.scrollTo({top:0,behavior:"instant"}))}
    },
    beforeUnmount(){this.sequence++;this.controller?.abort()},
    methods:{
      async loadMusic(value){
        const query=String(value||"").trim(),seq=++this.sequence;
        this.controller?.abort();const controller=new AbortController();this.controller=controller;
        this.rows=[];this.loading=true;this.error="";
        document.title=(query?query+" - ":"")+"KazuTubeMusic";
        const current=()=>seq===this.sequence&&!controller.signal.aborted;
        try{
          if(this.section==="history"){this.rows=musicHistoryRead();return}
          if(!query){
            try{const trend=await loadTrends();if(!current())return;this.rows=musicVideoRows(trend?.music)}catch(error){if(!current())return}
            if(this.rows.length)return;
          }
          let token="",seenTokens=new Set();
          const requestQuery=query?query+" official music video":"人気 official music video";
          for(let page=0;page<3;page++){
            const data=await search({query:token?"":requestQuery,token:token||null},{signal:controller.signal});
            if(!current())return;
            const byId=new Map(this.rows.map(row=>[row.id,row]));
            for(const row of musicVideoRows(data))if(!byId.has(row.id))byId.set(row.id,row);
            this.rows=[...byId.values()];
            const next=String(data?.continuationToken||data?.nextToken||"");
            if(this.rows.length||!next||seenTokens.has(next))break;
            seenTokens.add(next);token=next;
          }
        }catch(error){if(current())this.error=error?.message||"ミュージックビデオを取得できませんでした。"}
        finally{if(seq===this.sequence){this.loading=false;this.controller=null}}
      },
      navigate(query="",section=""){
        const next={};if(query)next.q=query;if(section)next.section=section;
        this.$router.push({name:"Music",query:next});
        window.scrollTo({top:0,behavior:"instant"});
      },
      select(row){
        if(!this.rows.some(item=>item.id===row.id))return;
        const next={...this.$route.query,v:row.id};
        this.$router.push({name:"Music",query:next});
      },
      closePlayer(){const next={...this.$route.query};delete next.v;this.$router.push({name:"Music",query:next})}
    },
    render(){
      const avatar=row=>h("span",{class:"kazu-music-avatar","aria-hidden":"true"},row.avatar?h("img",{src:row.avatar,alt:"",loading:"lazy"}):String(row.channel||"♫").slice(0,1));
      const thumbnail=row=>h("div",{class:"kazu-music-thumb"},[
        row.thumbnail?h("img",{src:row.thumbnail,alt:"",loading:"lazy",decoding:"async"}):h("span",{class:"kazu-music-placeholder"},"♫"),
        row.duration?h("span",{class:"kazu-music-duration"},row.duration):null]);
      const card=row=>h("button",{type:"button",key:row.id,class:"kazu-music-card",onClick:()=>this.select(row),"aria-label":row.title},[
        thumbnail(row),h("div",{class:"kazu-music-detail"},[avatar(row),h("div",{class:"kazu-music-meta"},[
          h("div",{class:"kazu-music-card-title"},row.title),h("div",{class:"kazu-music-byline"},row.channel),
          row.stats?h("div",{class:"kazu-music-stats"},row.stats):null])])]);
      const nav=(name,label,active,go)=>h("button",{type:"button",class:{active},onClick:go,"aria-current":active?"page":undefined},[musicNavIcon(h,name),h("span",null,label)]);
      const chip=(q,label)=>h("button",{type:"button",key:q,class:{active:this.query===q&&this.section!=="history"},"aria-pressed":this.query===q&&this.section!=="history",onClick:()=>this.navigate(q)},label);
      const selected=this.selected;
      const navPanel=h("nav",{class:"kazu-music-nav","aria-label":"ナビゲーション"},[
        nav("home","ホーム",!this.query&&!this.section,()=>this.navigate()),nav("popular","人気",this.query==="人気",()=>this.navigate("人気")),
        h("hr"),h("div",{class:"kazu-music-nav-label"},"探索"),
        nav("music","J-POP",this.query==="J-POP",()=>this.navigate("J-POP")),nav("music","K-POP",this.query==="K-POP",()=>this.navigate("K-POP")),
        nav("music","洋楽",this.query==="洋楽",()=>this.navigate("洋楽")),h("hr"),
        nav("history","履歴",this.section==="history",()=>this.navigate("","history"))]);
      const listClass=this.isResults?"kazu-music-results":"kazu-music-grid";
      const skeleton=h("div",{class:listClass,"aria-busy":"true","aria-label":"読み込み中"},Array.from({length:6},(_,i)=>h("div",{key:i,class:"kazu-music-skeleton"},[h("div",{class:"kazu-music-thumb"}),h("span",{class:"kazu-music-line"}),h("span",{class:"kazu-music-line short"})])));
      const status=this.loading?skeleton:this.error?h("div",{class:"kazu-music-status",role:"alert"},[h("p",null,this.error),h("button",{type:"button",onClick:()=>this.loadMusic(this.query)},"再試行")]):!this.rows.length?h("p",{class:"kazu-music-status"},this.section==="history"?"再生履歴はまだありません。":"ミュージックビデオが見つかりませんでした。"):h("div",{class:listClass},this.rows.map(card));
      const browse=h("div",{class:"kazu-music-feed"},[
        h("nav",{class:"kazu-music-chips","aria-label":"カテゴリ"},musicSections.map(([q,label])=>chip(q,label))),
        this.section==="history"?h("h2",{style:"font-size:20px;margin:12px 0"},"再生履歴"):null,status]);
      const watch=selected?h("div",{class:"kazu-music-feed"},[h("div",{class:"kazu-music-watch"},[
        h("section",{class:"kazu-music-watch-primary"},[
          h("div",{class:"kazu-music-watch-player"},[h(StreamPlayer,{key:selected.id,videoId:selected.id,videoTitle:selected.title,videoArtist:selected.channel,videoThumbnail:selected.thumbnail})]),
          h("h1",{class:"kazu-music-watch-title"},selected.title),
          h("div",{class:"kazu-music-watch-info"},[avatar(selected),h("strong",null,selected.channel),selected.stats?h("span",{class:"kazu-music-stats"},selected.stats):null,h("button",{type:"button",class:"kazu-music-back",onClick:this.closePlayer},"一覧に戻る")])]),
        h("aside",{class:"kazu-music-upnext","aria-label":"次のミュージックビデオ"},[h("h2",null,"次の動画"),...this.rows.filter(row=>row.id!==selected.id).map(card)])])]):null;
      return h("section",{class:["kazu-music-view",{"is-watching":!!selected}]},[h("style",null,KAZU_MUSIC_LAYOUT_CSS),selected?null:navPanel,selected?null:h("div",{class:"kazu-music-overlay","aria-hidden":"true"}),watch||browse]);
    }};
}
