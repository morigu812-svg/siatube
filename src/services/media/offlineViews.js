import {saveLocalOfflineVideo,listLocalOfflineVideos,readLocalOfflineVideo,deleteLocalOfflineVideo} from "../storage/offlineVideos.js";
export function createOfflineSaveButton(h){
  return {name:"OfflineSaveButton",props:{videoId:{type:String,default:""},title:{type:String,default:""},author:{type:String,default:""}},
    data(){return{busy:false,message:"",failed:false,selectedMetadata:null,disposed:false}},
    beforeUnmount(){this.disposed=true},
    methods:{
      choose(){if(this.busy)return;this.message="";this.failed=false;this.selectedMetadata={videoId:this.videoId,title:this.title,author:this.author};this.$refs.file?.click()},
      async importFile(event){
        const file=event.target.files?.[0];event.target.value="";if(!file||this.busy)return;
        this.busy=true;this.failed=false;this.message="端末に保存中…";
        try{await saveLocalOfflineVideo(file,this.selectedMetadata||{});if(!this.disposed)this.message="保存しました。ダウンロードから再生できます。"}
        catch(error){if(!this.disposed){this.failed=true;this.message=error?.name==="QuotaExceededError"?"端末の保存容量が不足しています。":error?.message||"保存に失敗しました。"}}
        finally{if(!this.disposed)this.busy=false}
      }
    },
    render(){return h("div",{class:"offline-save"},[
      h("button",{type:"button",class:"offline-action",disabled:this.busy,title:"保存が許可された動画ファイルを選択",onClick:this.choose},this.busy?"保存中…":"↓ オフライン用に保存"),
      h("input",{ref:"file",type:"file",accept:"video/mp4,video/webm,video/quicktime,video/ogg,.mp4,.m4v,.webm,.mov,.ogv",style:{display:"none"},onChange:this.importFile}),
      this.message?h("small",{role:this.failed?"alert":"status",class:"offline-status"},this.message):null
    ])}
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
        h("p",{class:"offline-help"},"保存が許可された動画ファイルを追加すると、この端末で通信なしで再生できます。"),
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
