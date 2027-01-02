<script>
import {createVNode as X} from "vue";
import {rankShorts} from "@/services/media/shortsFeed.js";
import VideoList from "@/components/video/VideoList.vue";
import { search as searchSiaTube } from "@/services/api/siatubeApi.js";
import { normalizeSearchItems } from "@/services/api/siatubeAdapters.js";

const recentQueries=new Map();
export default {
 render:function(){
 const h=X, vm=this, busy=vm.loading||vm.retrying;
 return h("div",null,[
h("div",{role:"group","aria-label":"動画の種類",style:"display:flex;gap:8px;padding:12px 8px"},["すべて","ロング","ショート"].map((label,i)=>{
 const kind=["all","long","short"][i],active=vm.kind===kind;
 return h("button",{key:kind,type:"button","aria-pressed":active,onClick:()=>vm.kind=kind,style:"cursor:pointer;border:0;border-radius:10px;padding:8px 16px;font:inherit;font-weight:600;color:"+(active?"var(--bg-primary,#fff)":"var(--text-primary,#111)")+";background:"+(active?"var(--text-primary,#111)":"rgba(128,128,128,.16)")},label)
})), h("div",{style:"display:flex;gap:12px;flex-wrap:wrap;padding:8px"},[
 h("label",null,["最低再生回数 ",h("select",{value:vm.minViews,onChange:e=>vm.minViews=Number(e.target.value)},[[0,"制限なし"],[10000,"1万回以上"],[100000,"10万回以上"],[1000000,"100万回以上"]].map(([value,label])=>h("option",{value},label)))]),
 h("input",{type:"search",value:vm.resultKeyword,"aria-label":"検索結果を絞り込む",placeholder:"結果の動画名・チャンネル名で絞り込み",onInput:e=>vm.resultKeyword=e.target.value})]), busy?h("div",{class:"loading"},vm.retrying?"再読み込み中…":"読み込み中…"):null,
 vm.error?h("div",{class:"error"},[vm.error,h("button",{class:"retry-btn",disabled:vm.retrying,onClick:vm.retry},"再試行")]):null,
 !vm.loading&&!vm.error?(vm.shownRows.length?h(VideoList,{videos:vm.shownRows,title:"検索結果: "+vm.query}):h("div",{class:"no-results"},"検索結果が見つかりませんでした。")):null,
 !vm.loading&&!vm.error&&(vm.continuationToken||vm.loadMoreError)?h("div",{class:"load-more-row"},[h("div",null,[
 vm.continuationToken?h("button",{type:"button",class:"retry-btn",disabled:vm.loadingMore,onClick:vm.loadMore},vm.loadingMore?"さらに読み込み中…":"検索結果をさらに表示"):null,
 vm.loadMoreError?h("p",{class:"error"},vm.loadMoreError):null])]):null]);
},
  components: { VideoList },
  props: {
    query: {
      type: String,
      default: "",
    },
  },
  data() {
    return {
      kind: "all", videos: [], minViews:0, resultKeyword:"",
      loading: false,
      error: null,
      lastQuery: "",
      retrying: false,
      loadingMore: false,
      continuationToken: null,
      loadMoreError: null,
      searchSequence: 0, searchRequest:null,
    };
  },
  beforeUnmount(){this.searchSequence++;this.searchRequest?.abort()},
  computed: {
    shownRows(){
      const rows=this.kind==="all"?this.videos.filter(row=>!row.shortExtra):this.videos.filter(row=>row.type==="video"&&row.shortClip===(this.kind==="short"));
      const word=this.resultKeyword.trim().toLowerCase();
      return rows.filter(row=>(!this.minViews||row.type!=="video"||row.viewCount>=this.minViews)&&(!word||(row.title+" "+row.channel).toLowerCase().includes(word)));
    }
  },
  watch: {
    query: {
      immediate: true,
      handler(newQuery) { this.kind="all";
        document.title = newQuery ? `${newQuery} - 検索` : "検索結果";
        if (newQuery) {
          this.lastQuery = newQuery;
          this.fetchSearchResults(newQuery);
        } else {
          this.searchSequence += 1; this.searchRequest?.abort();
          this.videos = [];
          this.continuationToken = null;
          this.loading = false;
          this.loadingMore = false;
          this.retrying = false;
          this.error = null;
          this.loadMoreError = null;
        }
      },
    },
  },
  methods: {
    async fetchSearchResults(q, { append = false, token = null } = {}) {
      if(append && (this.loading || this.loadingMore))return;
      this.searchRequest?.abort();
      const controller=this.searchRequest=new AbortController();
      const sequence = append ? this.searchSequence : ++this.searchSequence;
      // 通常の検索呼び出しか再試行かでフラグ設定
      if (append) this.loadingMore = true;
      else if (!this.retrying) this.loading = true;
      if (append) this.loadMoreError = null;
      else this.error = null;
      if (!append) {
        this.loadMoreError = null;
        this.videos = [];
        this.continuationToken = null;
      }

      try {
        const hit=!append&&!this.retrying&&recentQueries.get(q.trim());
        const data=hit&&hit.until>Date.now()?JSON.parse(hit.json):await searchSiaTube({ query: token ? "" : q, token, catalog:true },{signal:controller.signal});
        if(!append&&data?.source&&data.items?.length){if(recentQueries.size>=12)recentQueries.delete(recentQueries.keys().next().value);recentQueries.set(q.trim(),{until:Date.now()+60000,json:JSON.stringify(data)});}
        if (sequence !== this.searchSequence) return;

        const ids=new Set((data.items||[]).filter(row=>row.isShort).map(row=>row.videoId));
        const incoming=normalizeSearchItems(data.items).map(row=>({...row,shortClip:ids.has(row.id)}));
        if (append) {
          const seen = new Set(
            this.videos.map((item) => `${item.type}:${item.id}:${item.playlistId || ""}`)
          );
          this.videos.push(
            ...incoming.filter((item) => {
              const key = `${item.type}:${item.id}:${item.playlistId || ""}`;
              if (seen.has(key)) return false;
              seen.add(key);
              return true;
            })
          );
        } else {
          this.videos = incoming;
        }
        this.continuationToken = data?.continuationToken || null;
      } catch (e) {
        if(controller.signal.aborted)return;
        console.warn("fetchSearchResults error:", e);
        if (sequence === this.searchSequence) {
          if (append) {
            this.loadMoreError = e?.connectionFailure
              ? e.message
              : "検索結果の追加取得に失敗しました";
          } else {
            this.error = e?.connectionFailure
              ? e.message
              : "検索APIの取得に失敗しました";
          }
          if (!append) this.videos = [];
        }
      } finally {
        if (sequence === this.searchSequence) {
          this.loading = false;
          this.loadingMore = false;
          this.retrying = false;
        }
      }
    },
    loadMore() {
      if (!this.continuationToken || this.loadingMore) return;
      this.fetchSearchResults(this.lastQuery, {
        append: true,
        token: this.continuationToken,
      });
    },
    retry() {
      if (!this.lastQuery) return;
      this.retrying = true;
      this.fetchSearchResults(this.lastQuery);
    },
  },
};
</script>

<style scoped>
.loading {
  padding: 1rem;
  text-align: center;
  font-weight: bold;
  color: var(--text-primary);
  background-color: var(--bg-primary);
}

.error {
  color: var(--accent-weak);
  padding: 1rem;
  text-align: center;
}

.retry-btn {
  margin-left: 1rem;
  padding: 0.3rem 0.8rem;
  background-color: var(--accent-color);
  color: var(--on-accent);
  border: none;
  border-radius: 4px;
  cursor: pointer;
  transition: background-color 0.3s ease;
}

.retry-btn:disabled {
  background-color: var(--border-color);
  cursor: not-allowed;
  color: var(--text-secondary);
}

.retry-btn:hover:not(:disabled) {
  background-color: var(--accent-dark);
  color: var(--on-accent);
}

.no-results {
  padding: 1rem;
  text-align: center;
  color: var(--text-secondary);
}

.load-more-row {
  display: flex;
  justify-content: center;
  padding: 0 1rem 1.5rem;
}
</style>
