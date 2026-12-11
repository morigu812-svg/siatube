import { rankShorts, nextShortsSearch, updateShortsSearch, qualifyShorts, normalizeShortsKeyword, shortsQueriesFor, matchesShortsKeyword } from "./shortsFeed.js";
import { createShortsPreloader } from "./shortsPreload.js";
import { loadShortsMinimumViews, normalizeShortsMinimumViews } from "../storage/shortsMinimumViews.js";
export function resolveShortsPlaybackMode(loadDefaultPlayback) {
  const mode=String(loadDefaultPlayback() || "1");
  return ["1","2","mp4"].includes(mode) ? mode : "1";
}
export function createKazuShortsView(h, search, StreamPlayer, loadDefaultPlayback, preloadFetchers = {}, readVideo = null) {
  const labels={"1":"通常","2":"タイプ2","mp4":"MP4モード"};
  return {
    name:"ShortsView",
    data(){return {
      keyword:"", keywordDraft:"", queries:shortsQueriesFor(""), items:[], seen:new Set(), tokens:new Set(), positions:shortsQueriesFor("").map(()=>({token:"",done:false})), nextQuery:0, viewCountCache:new Map(), checkedShorts:0, missingCounts:0,
      active:0, loading:false, error:"", disposed:false, controller:null, scrollFrame:null, preloadTimer:null, preloader:createShortsPreloader(preloadFetchers),
      playbackMode:resolveShortsPlaybackMode(loadDefaultPlayback), minimumViews:loadShortsMinimumViews(), visible:true, retryKey:0
    }},
    computed:{exhausted(){return nextShortsSearch(this.positions,this.nextQuery)===-1}},
    mounted(){
      document.title="Kazu Tube for LINK BASE - ショート";
      this.visible=!document.hidden;
      this.syncMode();
      document.addEventListener("visibilitychange",this.onVisibility);
      window.addEventListener("kazu-playback-mode-changed",this.syncMode);
      window.addEventListener("kazu-shorts-minimum-views-changed",this.syncMinimumViews);
      window.addEventListener("storage",this.onStorage);
      void this.loadMore();
    },
    beforeUnmount(){
      this.disposed=true;this.controller?.abort();if(this.scrollFrame!==null)cancelAnimationFrame(this.scrollFrame);clearTimeout(this.preloadTimer);this.preloader.clear();
      document.removeEventListener("visibilitychange",this.onVisibility);
      window.removeEventListener("kazu-playback-mode-changed",this.syncMode);
      window.removeEventListener("kazu-shorts-minimum-views-changed",this.syncMinimumViews);
      window.removeEventListener("storage",this.onStorage);
    },
    methods:{
      syncMode(){const mode=resolveShortsPlaybackMode(loadDefaultPlayback);if(mode!==this.playbackMode){this.preloader.clear();this.playbackMode=mode;this.queuePreload()}},
      queuePreload(){clearTimeout(this.preloadTimer);const next=this.items[this.active+1]?.id;if(this.disposed||!this.visible||!next){this.preloader.clear();return}const mode=this.playbackMode;this.preloadTimer=setTimeout(()=>{if(!this.disposed&&this.visible&&this.items[this.active+1]?.id===next&&this.playbackMode===mode)this.preloader.prime(mode,next)},350)},
      onStorage(event){if(event.key==="defaultPlaybackMode"||event.key===null)this.syncMode();if(event.key==="kazuShortsMinimumViews"||event.key===null)this.syncMinimumViews()},
      syncMinimumViews(event){
        const next=event?.detail?.value!==undefined?normalizeShortsMinimumViews(event.detail.value):loadShortsMinimumViews();
        if(this.disposed||next===this.minimumViews)return;
        this.minimumViews=next;
        this.resetFeed();
      },
      submitKeyword(value=this.keywordDraft){
        const keyword=normalizeShortsKeyword(value);this.keywordDraft=keyword;
        if(keyword===this.keyword)return;
        this.keyword=keyword;this.queries=shortsQueriesFor(keyword);this.resetFeed();
      },
      resetFeed(){
        if(this.disposed)return;
        this.controller?.abort();this.controller=null;this.loading=false;
        if(this.scrollFrame!==null){cancelAnimationFrame(this.scrollFrame);this.scrollFrame=null}
        clearTimeout(this.preloadTimer);this.preloader.clear();
        this.positions=this.queries.map(()=>({token:"",done:false}));this.nextQuery=0;this.tokens.clear();this.seen.clear();this.checkedShorts=0;this.missingCounts=0;
        this.items=[];this.active=0;this.error="";
        void this.loadMore();
      },
      onVisibility(){this.visible=!document.hidden;if(this.visible)this.syncMode();this.queuePreload()},
      async loadMore(){
        if(this.disposed||this.loading||this.exhausted)return false;
        const req=new AbortController();this.controller=req;this.loading=true;this.error="";
        let added=0;
        const budget={remaining:4};
        try{
          for(let i=0;i<4&&!this.exhausted&&!added;i++){
            const index=nextShortsSearch(this.positions,this.nextQuery);
            if(index<0)break;
            const token=this.positions[index].token;
            const data=await search({q:token?"":this.queries[index],token},{signal:req.signal,retries:0,timeout:15000});
            if(this.disposed||req.signal.aborted)return false;
            const candidates=rankShorts(data,this.seen).filter(item=>matchesShortsKeyword(item,this.keyword));
            this.checkedShorts+=candidates.length;
            this.missingCounts+=candidates.filter(item=>!item.views).length;
            // Save the continuation only after qualification succeeds.
            const batch=await qualifyShorts(candidates,this.minimumViews,readVideo,this.viewCountCache,budget,req.signal);
            if(this.disposed||req.signal.aborted)return false;
            batch.forEach(item=>this.seen.add(item.id));this.items.push(...batch);added+=batch.length;
            updateShortsSearch(this.positions,index,data?.continuationToken||data?.nextToken,this.tokens);
            this.nextQuery=(index+1)%this.queries.length;
          }
          return added>0;
        }catch(e){
          if(!this.disposed&&!req.signal.aborted)this.error=e?.status===429?"アクセスが集中しています。時間をおいて再試行してください。":"ショートの取得に失敗しました。再試行してください。";
          return false;
        }finally{if(this.controller===req){this.controller=null;this.loading=false;if(!this.disposed)this.queuePreload()}}
      },
      go(index){
        const feed=this.$refs.feed;
        if(!feed||!this.items.length||this.disposed)return;
        const target=Math.max(0,Math.min(index,this.items.length-1));
        const slide=feed.children[target];if(!slide)return;
        const reduced=window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
        feed.scrollTo({top:slide.offsetTop,behavior:reduced?"auto":"smooth"});
      },
      async goNext(index){
        if(index+1<this.items.length){this.go(index+1);return}
        if(await this.loadMore()){await this.$nextTick();this.go(index+1)}
      },
      settle(){
        const feed=this.$refs.feed;if(!feed||!this.items.length||this.disposed)return;
        const next=Math.max(0,Math.min(this.items.length-1,Math.round(feed.scrollTop/Math.max(1,feed.clientHeight))));
        if(next===this.active)return;
        this.active=next;this.syncMode();this.queuePreload();
        if(next>=this.items.length-2&&!this.error)void this.loadMore();
      },
      onScroll(){if(this.scrollFrame!==null)return;this.scrollFrame=requestAnimationFrame(()=>{this.scrollFrame=null;this.settle()})},
      onKey(event){
        if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||event.target?.matches?.("button,a,input,textarea,video"))return;
        if(event.key==="ArrowDown"||event.key==="PageDown"){event.preventDefault();void this.goNext(this.active)}
        if(event.key==="ArrowUp"||event.key==="PageUp"){event.preventDefault();this.go(this.active-1)}
      }
    },
    render(){
      const button=(text,aria,handler,disabled=false)=>h("button",{type:"button","aria-label":aria,onClick:handler,disabled},text);
      const heading=h("header",{class:"shorts-topic-header"},[
        h("form",{class:"shorts-topic-form",onSubmit:event=>{event.preventDefault();event.currentTarget?.querySelector("input")?.blur();this.submitKeyword()}},[
          h("input",{type:"search",value:this.keywordDraft,placeholder:"ショートのキーワード","aria-label":"ショートのキーワード",maxlength:120,onInput:event=>{this.keywordDraft=event.target.value}}),
          h("button",{type:"submit"},"検索"),
          this.keyword||this.keywordDraft?h("button",{type:"button",onClick:()=>this.submitKeyword(""),"aria-label":"キーワードを解除"},"×"):null
        ])
      ]);
      if(!this.items.length){
        const topic=this.keyword?`「${this.keyword}」の`:"";
        const condition=topic+(this.minimumViews>0?`${new Intl.NumberFormat("ja-JP",{maximumFractionDigits:4}).format(this.minimumViews/10000)}万回以上のショート`:"ショート動画");
        const message=this.loading?`${condition}を取得中…`:this.error||(this.exhausted?`${condition}が見つかりませんでした。`:this.minimumViews>0?`この検索範囲に${condition}がありません。さらに探すか、設定で最低再生回数を変更してください。`:"ショート動画を探す");
        return h("section",{class:"shorts-page","aria-label":"ショート"},[heading,h("div",{class:"shorts-empty",role:"status"},[h("p",null,message),!this.loading&&this.checkedShorts>0?h("small",null,`確認したショート: ${this.checkedShorts}件（検索結果で再生回数不明: ${this.missingCounts}件）`):null,!this.loading&&!this.exhausted?button(this.error?"再試行":"さらに探す","ショートを取得",()=>void this.loadMore()):null])]);
      }
      const slides=this.items.map((item,index)=>{
        const isActive=index===this.active;
        const player=isActive&&this.visible?h(StreamPlayer,{
          key:item.id+":"+this.playbackMode+":"+this.retryKey,
          videoId:item.id,videoTitle:item.title,videoArtist:item.channel,
          streamType:this.playbackMode,shortsMode:true,shortsPrefetch:this.preloader.take
        }):index===this.active+1&&this.visible?h("img",{class:"shorts-preview",src:"https://i.ytimg.com/vi/"+item.id+"/mqdefault.jpg",alt:"",decoding:"async"}):h("div",{class:"shorts-placeholder","aria-hidden":"true"});
        return h("article",{class:"shorts-slide",key:item.id,"aria-label":item.title},[
          h("div",{class:"shorts-card"},[
            h("div",{class:"shorts-stage"},[player]),
            h("div",{class:"shorts-controls"},[
              button("↑","前のショート",()=>this.go(index-1),index===0),
              button("↓","次のショート",()=>void this.goNext(index),index===this.items.length-1&&(this.loading||this.exhausted)),
              isActive?button("↻","動画を再取得",()=>{this.syncMode();this.preloader.clear();this.retryKey++;this.queuePreload()}):null,
              h("a",{href:"https://www.youtube.com/shorts/"+item.id,target:"_blank",rel:"noopener noreferrer","aria-label":"YouTubeで開く"},"↗")
            ])
          ])
        ]);
      });
      if(this.loading||this.error||this.exhausted||this.active>=this.items.length-2){
        const text=this.loading?"次のショートを取得中…":this.error||(this.exhausted?"条件に合う候補をすべて表示しました":"");
        slides.push(h("footer",{class:"shorts-tail",key:"tail","aria-live":"polite"},[h("span",null,text),!this.loading&&!this.exhausted?button(this.error?"再試行":"次のショートを取得","ショートを取得",()=>void this.loadMore()):null]));
      }
      return h("section",{class:"shorts-page","aria-label":"ショート"},[heading,h("div",{class:"shorts-feed",ref:"feed",tabindex:0,"aria-label":"動画の横をスワイプ、または上下キーで切り替え",onScrollPassive:this.onScroll,onKeydown:this.onKey},slides)]);
    }
  };
}
