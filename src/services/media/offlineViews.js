import {saveLocalOfflineVideo,listLocalOfflineVideos,readLocalOfflineVideo,deleteLocalOfflineVideo} from "../storage/offlineVideos.js";
import {kazuOfflineQueue,offlineDownloadActive} from "./offlineDownloadQueue.js";
export function createOfflineSaveButton(h){
  return {name:"OfflineSaveButton",props:{videoId:{type:String,default:""},title:{type:String,default:""},author:{type:String,default:""},denied:{type:Boolean,default:false}},
    data(){return{jobs:[],busy:false,message:"",failed:false,disposed:false,stopQueue:null}},
    mounted(){this.stopQueue=kazuOfflineQueue.subscribe(rows=>{this.jobs=rows})},
    beforeUnmount(){this.disposed=true;this.stopQueue?.()},
    computed:{job(){return this.jobs.find(job=>job.id===this.videoId)},running(){return offlineDownloadActive(this.job)}},
    methods:{
      choose(){if(this.busy||this.running)return;this.message="";this.failed=false;
        if(!this.videoId){this.$refs.file?.click();return}
        try{kazuOfflineQueue.enqueue({videoId:this.videoId,title:this.title,author:this.author,denied:this.denied})}catch(error){this.failed=true;this.message=error.message}
      },
      async importFile(event){
        const file=event.target.files?.[0];event.target.value="";if(!file||this.busy)return;
        this.busy=true;this.failed=false;this.message="端末に保存中…";
        try{await saveLocalOfflineVideo(file);if(!this.disposed)this.message="保存しました。ダウンロードから再生できます。"}
        catch(error){if(!this.disposed){this.failed=true;this.message=error?.name==="QuotaExceededError"?"端末の保存容量が不足しています。":error?.message||"保存に失敗しました。"}}
        finally{if(!this.disposed)this.busy=false}
      }
    },
    render(){return h("div",{class:"offline-save"},[
      h("button",{type:"button",class:"offline-action",disabled:this.busy||this.running||this.denied,title:this.videoId?"保存可能な標準MP4を端末に保存":"保存が許可された動画ファイルを選択",onClick:this.choose},this.running?"保存処理中…":this.busy?"保存中…":this.videoId?"↓ オフライン用に保存":"＋ 動画ファイルを追加"),
      !this.videoId?h("input",{ref:"file",type:"file",accept:"video/mp4,video/webm,video/quicktime,video/ogg,.mp4,.m4v,.webm,.mov,.ogv",style:{display:"none"},onChange:this.importFile}):null,
      (this.message||this.job?.error||this.job?.state==="done")?h("small",{role:this.failed||this.job?.error?"alert":"status",class:"offline-status"},this.message||this.job?.error||"端末に保存しました。ダウンロード一覧から再生できます。"):null
    ])}
  };
}
export function createOfflineDownloadStatus(h){
  return {name:"OfflineDownloadStatus",data(){return{jobs:[],stopQueue:null}},
    mounted(){this.stopQueue=kazuOfflineQueue.subscribe(rows=>{this.jobs=rows})},
    beforeUnmount(){this.stopQueue?.()},
    methods:{
      openLibrary(){void this.$router.push(this.$route.name==="Music"?{name:"Music",query:{section:"downloads"}}:{name:"Downloads"}).catch(()=>{})}
    },
    render(){
      if(!this.jobs.length)return null;
      const active=this.jobs.filter(offlineDownloadActive),finished=this.jobs.filter(job=>!offlineDownloadActive(job)).slice(0,4);
      const label=job=>({queued:"ダウンロード待機中",requesting:"ダウンロード準備中",downloading:"ダウンロード中",saving:"端末に保存中",done:"ダウンロード完了",error:"ダウンロード失敗",cancelled:"中止済み"})[job.state];
      const mb=bytes=>(bytes/1048576).toFixed(1)+" MB";
      return h("aside",{class:"offline-download-status","aria-label":"ダウンロード状況"},[
        h("div",{class:"offline-download-header"},[h("strong",null,active.length?"ダウンロード中 · "+active.length+"件":"ダウンロード"),h("button",{type:"button",onClick:this.openLibrary},"一覧")]),
        h("div",{class:"offline-download-jobs"},[...active,...finished].map(job=>{
          const percent=job.total>0?Math.min(100,Math.floor(job.received/job.total*100)):null;
          const cancellable=offlineDownloadActive(job)&&job.state!=="saving";
          return h("div",{key:job.id,class:"offline-download-job"},[
            h("div",{class:"offline-download-title"},[h("strong",{title:job.title},job.title),h("span",null,label(job))]),
            job.state==="downloading"?h("progress",{max:100,value:percent??undefined,"aria-label":job.title+"の進捗"}):null,
            job.received>0?h("small",null,mb(job.received)+(job.total?" / "+mb(job.total)+(job.state==="downloading"?" · "+percent+"%":""):"")):null,
            job.error?h("small",{role:"alert",class:"offline-download-error"},job.error):null,
            job.errorCode==="MEDIA_NETWORK"?h("small",null,"自動保存できない場合は、保存が許可された手元の動画ファイルを一覧の「動画ファイルを追加」から登録できます。"):null,
            h("div",{class:"offline-download-buttons"},[
              cancellable?h("button",{type:"button",onClick:()=>kazuOfflineQueue.cancel(job.id)},"中止"):null,
              job.state==="error"&&job.errorCode!=="DENIED"?h("button",{type:"button",onClick:()=>kazuOfflineQueue.enqueue(job)},"再試行"):null,
              !offlineDownloadActive(job)?h("button",{type:"button",onClick:()=>kazuOfflineQueue.dismiss(job.id)},"閉じる"):null
            ])
          ])
        }))
      ])
    }
  };
}
export function createDownloadsView(h,SaveButton){
  return {name:"DownloadsView",data(){return{rows:[],busy:true,error:"",selected:null,mediaUrl:"",playSequence:0,loadSequence:0,disposed:false}},
    mounted(){document.title="ダウンロード - Kazu Tube for LINK BASE";window.addEventListener("kazu-offline-library-changed",this.refresh);void this.refresh()},
    beforeUnmount(){this.disposed=true;this.playSequence++;this.loadSequence++;window.removeEventListener("kazu-offline-library-changed",this.refresh);this.closePlayer()},
    methods:{
      async refresh(){const seq=++this.loadSequence;this.error="";this.busy=true;try{const rows=await listLocalOfflineVideos();if(!this.disposed&&seq===this.loadSequence)this.rows=rows}catch(error){if(!this.disposed&&seq===this.loadSequence)this.error=error?.message||"保存動画を読み込めませんでした。"}finally{if(!this.disposed&&seq===this.loadSequence)this.busy=false}},
      closePlayer(){this.playSequence++;if(this.mediaUrl)URL.revokeObjectURL(this.mediaUrl);this.mediaUrl="";this.selected=null},
      async play(row){this.closePlayer();const seq=++this.playSequence;this.error="";try{const blob=await readLocalOfflineVideo(row.id);if(this.disposed||seq!==this.playSequence)return;if(!blob?.size)throw Error("保存したファイルが見つかりません。");this.mediaUrl=URL.createObjectURL(blob);this.selected=row}catch(error){if(!this.disposed&&seq===this.playSequence)this.error=error.message}},
      async remove(row){if(!window.confirm("この端末から保存動画を削除しますか？"))return;try{if(this.selected?.id===row.id)this.closePlayer();await deleteLocalOfflineVideo(row.id);await this.refresh()}catch(error){this.error=error?.message||"削除に失敗しました。"}}
    },
    render(){
      const bytes=this.rows.reduce((sum,row)=>sum+(row.size||0),0);
      const mb=value=>(value/1048576).toLocaleString("ja-JP",{maximumFractionDigits:1})+" MB";
      return h("section",{class:"offline-library","aria-label":"ダウンロード"},[
        h("header",{class:"offline-library-header"},[h("div",null,[h("h1",null,"ダウンロード"),h("small",null,this.rows.length+"件 · "+mb(bytes))]),h(SaveButton)]),
        h("p",{class:"offline-help"},"再生画面から保存した動画や追加した動画ファイルを、この端末で通信なしで再生できます。"),
        this.error?h("p",{role:"alert"},this.error):null,
        this.selected?h("div",{class:"offline-player"},[h("div",{class:"offline-library-header"},[h("strong",null,this.selected.title),h("button",{type:"button",class:"offline-action",onClick:this.closePlayer},"閉じる")]),h("video",{key:this.mediaUrl,src:this.mediaUrl,controls:true,playsinline:true,autoplay:true,onError:()=>{this.error="この端末で再生できない動画形式です。"}})]):null,
        this.busy?h("p",{role:"status"},"保存動画を読み込み中…"):!this.rows.length?h("p",null,"保存した動画はありません。"):null,
        h("div",{class:"offline-list"},this.rows.map(row=>h("article",{key:row.id,class:"offline-row"},[
          h("button",{type:"button",class:"offline-play",onClick:()=>void this.play(row)},[h("span",{class:"offline-play-icon","aria-hidden":"true"},"▶"),h("span",null,[h("strong",null,row.title),h("small",null,[row.author,mb(row.size),new Date(row.savedAt).toLocaleDateString("ja-JP")].filter(Boolean).join(" · "))])]),
          h("button",{type:"button",class:"offline-action",onClick:()=>void this.remove(row),"aria-label":row.title+"を削除"},"削除")
        ])))
      ])
    }
  };
}
