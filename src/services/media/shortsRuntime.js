import { rankShorts, advanceShortCursor } from "./shortsFeed.js";
export function createKazuShortsView(h,search){
 return {name:"ShortsView",render(){return h("div",{ref:"shortsRoot"})},mounted(){this.stopShorts=mountKazuShorts(this.$refs.shortsRoot,search)},beforeUnmount(){this.stopShorts?.()}};
}
export function mountKazuShorts(root,search){
 const doc=root.ownerDocument,win=doc.defaultView,queries=["人気 ショート #shorts","急上昇 ショート #shorts","話題 ショート #shorts"],items=[],rows=[],seen=new Set(),tokens=new Set();
 let cursor={queryIndex:0,token:""},active=0,loading=false,disposed=false,error="",controller=null,timer=null,player=null,current=-1,preview=-1;
 const el=(tag,cls="",text="")=>{const n=doc.createElement(tag);n.className=cls;n.textContent=text;return n};
 const btn=(label,aria,fn)=>{const n=el("button","",label);n.type="button";n.setAttribute("aria-label",aria);n.addEventListener("click",fn);return n};
 const page=el("section","shorts-page"),header=el("header","shorts-heading"),counter=el("span"),empty=el("div","shorts-empty"),emptyText=el("p"),feed=el("div","shorts-feed"),tail=el("footer","shorts-tail"),msg=el("span");
 const retry=btn("さらに探す","ショートを取得",()=>void load()),more=btn("次のショートを取得","次のショートを取得",()=>void load());
 page.setAttribute("aria-label","ショート");counter.setAttribute("aria-live","polite");tail.setAttribute("aria-live","polite");
 header.append(el("h1","","ショート"),counter);empty.append(emptyText,retry);tail.append(msg,more);feed.append(tail);page.append(header,empty,feed);root.replaceChildren(page);
 feed.tabIndex=0;feed.setAttribute("aria-label","上下キー、または動画の横をスワイプして切り替え");
 const done=()=>cursor.queryIndex>=queries.length;
 function status(){
  counter.textContent=items.length?(active+1)+" / "+items.length:"";empty.hidden=!!items.length;feed.hidden=!items.length;
  const text=loading?"ショートを取得中…":error||(done()?"これ以上の候補はありません。":"");
  emptyText.textContent=text||"ショート動画を探す";msg.textContent=text;
  retry.hidden=more.hidden=loading||done();retry.textContent=error?"再試行":"さらに探す";more.textContent=error?"再試行":"次のショートを取得";tail.hidden=!(loading||error||done()||active>=items.length-2);
  rows.forEach((r,i)=>{r.next.disabled=i===rows.length-1&&(loading||done())});
 }
 function updatePlayers(){
  const target=items.length&&!doc.hidden?active:-1;
  if(current!==target){
   if(player){player.remove();player=null}if(current>=0)rows[current].stage.replaceChildren();current=target;
   if(target>=0){const item=items[target],frame=el("iframe");frame.src="https://www.youtube.com/embed/"+item.id+"?autoplay=1&mute=1&playsinline=1&loop=1&playlist="+item.id;frame.title=item.title;frame.allow="autoplay; encrypted-media; picture-in-picture; fullscreen";frame.referrerPolicy="strict-origin-when-cross-origin";frame.allowFullscreen=true;rows[target].stage.replaceChildren(frame);player=frame}
  }
  const next=target>=0&&target+1<items.length?target+1:-1;
  if(preview!==next){
   if(preview>=0&&preview!==current)rows[preview].stage.replaceChildren();preview=next;
   if(next>=0){const img=el("img");img.alt="";img.decoding="async";img.src="https://i.ytimg.com/vi/"+items[next].id+"/mqdefault.jpg";rows[next].stage.replaceChildren(img)}
  }
 }
 function append(item){
  const i=items.length;items.push(item);seen.add(item.id);
  const slide=el("article","shorts-slide"),card=el("div","shorts-card"),stage=el("div","shorts-stage"),controls=el("div","shorts-controls"),meta=el("div","shorts-meta");
  slide.setAttribute("aria-label",item.title);
  const prev=btn("↑","前のショート",()=>go(i-1)),next=btn("↓","次のショート",()=>void goNext(i)),link=el("a","","↗");
  prev.disabled=i===0;link.href="https://www.youtube.com/shorts/"+item.id;link.target="_blank";link.rel="noopener noreferrer";link.setAttribute("aria-label","YouTubeで開く");controls.append(prev,next,link);
  meta.append(el("strong","",item.title),el("span","",[item.channel,item.views?new Intl.NumberFormat("ja-JP").format(Math.round(item.views))+" 回視聴":""].filter(Boolean).join(" · ")),el("small","","動画の横をスワイプ · 自動再生はミュート"));
  card.append(stage,controls,meta);slide.append(card);feed.insertBefore(slide,tail);rows.push({slide,stage,next});
 }
 async function load(){
  if(disposed||loading||done())return false;const req=new AbortController();controller=req;loading=true;error="";status();let added=0;
  try{for(let i=0;i<3&&!done()&&!added;i++){const pos={...cursor},data=await search({q:pos.token?"":queries[pos.queryIndex],token:pos.token},{signal:req.signal,retries:0,timeout:15000});if(disposed||req.signal.aborted)return false;const batch=rankShorts(data?.items,seen);batch.forEach(append);added+=batch.length;cursor=advanceShortCursor(pos,data?.continuationToken,tokens,queries.length)}return added>0}
  catch(e){if(!disposed&&!req.signal.aborted)error=e?.status===429?"アクセスが集中しています。時間をおいて再試行してください。":"ショートの取得に失敗しました。再試行してください。";return false}
  finally{if(controller===req){controller=null;loading=false;if(!disposed){status();updatePlayers()}}}
 }
 function go(i){if(!items.length||disposed)return;const target=Math.max(0,Math.min(i,items.length-1));feed.scrollTo({top:rows[target].slide.offsetTop,behavior:win.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches?"auto":"smooth"})}
 async function goNext(i){if(i+1<items.length){go(i+1);return}if(await load())go(i+1)}
 function settle(){if(disposed||!items.length)return;const i=Math.max(0,Math.min(items.length-1,Math.round(feed.scrollTop/Math.max(1,feed.clientHeight))));const changed=active!==i;active=i;status();updatePlayers();if(changed&&active>=items.length-2&&!error)void load()}
 function scroll(){win.clearTimeout(timer);timer=win.setTimeout(settle,100)}
 function key(e){if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey||e.target?.matches?.("button,a,input,textarea"))return;if(e.key==="ArrowDown"||e.key==="PageDown"){e.preventDefault();void goNext(active)}if(e.key==="ArrowUp"||e.key==="PageUp"){e.preventDefault();go(active-1)}}
 feed.addEventListener("scroll",scroll,{passive:true});feed.addEventListener("keydown",key);doc.addEventListener("visibilitychange",updatePlayers);doc.title="Kazu Tube for LINK BASE - ショート";status();void load();
 return ()=>{disposed=true;controller?.abort();win.clearTimeout(timer);doc.removeEventListener("visibilitychange",updatePlayers);feed.removeEventListener("scroll",scroll);feed.removeEventListener("keydown",key);player?.remove();root.replaceChildren()};
}
