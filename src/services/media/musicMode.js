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
    result.push({id,title:title||"Music Video",channel:text(row.channelName||row.channel||row.author?.name||row.author),thumbnail:typeof thumbnail==="string"&&/^(https:\/\/|data:image\/(?:jpeg|webp|png);base64,)/i.test(thumbnail)?thumbnail:""});
  }
  return result;
}
export function createKazuMusicView(h,search,loadTrends,StreamPlayer,SaveButton){
  return {name:"KazuTubeMusic",props:{query:{type:String,default:""}},
    data(){return {rows:[],selected:null,loading:false,error:"",controller:null,sequence:0}},
    watch:{query:{immediate:true,handler(value){void this.loadMusic(value)}}},
    beforeUnmount(){this.sequence++;this.controller?.abort()},
    methods:{
      async loadMusic(value){
        const query=String(value||"").trim(),seq=++this.sequence;
        this.controller?.abort();const controller=new AbortController();this.controller=controller;
        this.rows=[];this.selected=null;this.loading=true;this.error="";
        document.title=(query?query+" - ":"")+"KazuTubeMusic";
        const current=()=>seq===this.sequence&&!controller.signal.aborted;
        try{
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
      select(row){if(this.rows.some(item=>item.id===row.id)){this.selected=row;this.$nextTick(()=>this.$refs.player?.scrollIntoView({block:"start",behavior:"smooth"}))}}
    },
    render(){
      const button=(row)=>h("button",{type:"button",key:row.id,onClick:()=>this.select(row),style:"display:grid;gap:6px;text-align:left;border:1px solid var(--border-color);border-radius:12px;padding:10px;background:var(--bg-secondary);color:var(--text-primary);cursor:pointer;min-width:0"},[
        row.thumbnail?h("img",{src:row.thumbnail,alt:"",loading:"lazy",style:"width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:8px"}):h("div",{style:"aspect-ratio:16/9;display:grid;place-items:center;background:var(--bg-primary);border-radius:8px;font-size:32px"},"♫"),
        h("strong",null,row.title),h("small",null,row.channel)]);
      return h("section",{class:"kazu-music-view",style:"max-width:1150px;margin:0 auto;padding:16px"},[
        h("h1",null,"KazuTubeMusic"),h("p",null,this.query?"ミュージックビデオの検索結果："+this.query:"人気のミュージックビデオ"),
        this.selected?h("section",{ref:"player",style:"max-width:800px;margin:0 auto 24px;scroll-margin-top:85px"},[
          h(StreamPlayer,{key:this.selected.id,videoId:this.selected.id,videoTitle:this.selected.title,videoArtist:this.selected.channel}),
          h("h2",null,this.selected.title)]):null,
        this.loading?h("p",{role:"status"},"ミュージックビデオを検索中…"):null,
        this.error?h("div",{role:"alert"},[this.error,h("button",{type:"button",onClick:()=>this.loadMusic(this.query)},"再試行")]):null,
        !this.loading&&!this.error&&!this.rows.length?h("p",null,"ミュージックビデオと確認できる動画がありません。別のキーワードで検索してください。"):null,
        h("div",{style:"display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,220px),1fr));gap:14px"},this.rows.map(button))
      ]);
    }};
}
