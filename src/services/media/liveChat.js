export function liveChatLinks(id, hostname) {
  if (!/^[\w-]{11}$/.test(id)) return null;
  const youtube = 'https://www.youtube.com/';
  const watch = youtube + 'watch?v=' + id;
  const params = new URLSearchParams({v:id,embed_domain:hostname,hl:'ja'});
  return {watch, embed:hostname ? youtube+'live_chat?'+params : ''};
}

export function liveNow(data) {
  if (!data || data.liveBroadcastDetails?.endTimestamp || data.isUpcoming) return false;
  return data.isLive === true || data.isLiveNow === true || data.streamStatus === 'live' ||
    data.liveBroadcastDetails?.isLiveNow === true || data.videoDetails?.isLive === true;
}

// Only public chat. Keep credentials out of URLs, logs and persistent storage.
export async function readLiveChat(videoId,key,signal,onRows,fetcher=fetch,delay=waitForChat){
  if(!/^[\w-]{11}$/.test(videoId)||!key.trim())throw Error('動画IDまたはAPIキーを確認してください。');
  async function get(path,params){
    let response;
    try{
      response=await fetcher('https://youtube.googleapis.com/youtube/v3/'+path+'?'+new URLSearchParams(params),{
        headers:{'X-Goog-Api-Key':key.trim()},credentials:'omit',redirect:'error',cache:'no-store',signal
      });
    }catch{throw Error('チャットに接続できません。通信環境を確認してください。')}
    const data=await response.json().catch(()=>null);
    if(!response.ok||!data){
      const reason=data?.error?.errors?.[0]?.reason;
      if(reason==='liveChatEnded'||reason==='liveChatDisabled')throw Error('チャットは終了したか無効になっています。');
      if(response.status===429||/quotaExceeded|rateLimitExceeded/.test(reason))throw Error('APIの利用上限に達しました。時間をおいてください。');
      throw Error('公開チャットを取得できません。APIキーと配信の公開設定を確認してください。');
    }
    return data;
  }
  const video=await get('videos',{part:'liveStreamingDetails',id:videoId});
  const liveChatId=video.items?.[0]?.liveStreamingDetails?.activeLiveChatId;
  if(!liveChatId)throw Error('この動画には現在利用できる公開チャットがありません。');
  let pageToken='';
  const rows=new Map();
  while(!signal.aborted){
    const page=await get('liveChat/messages',{part:'id,snippet,authorDetails',liveChatId,...(pageToken?{pageToken}:{})});
    if(signal.aborted)return;
    for(const item of page.items||[]){
      const s=item.snippet||{};
      if(s.messageDeletedDetails)rows.delete(s.messageDeletedDetails.deletedMessageId);
      if(s.messageRetractedDetails)rows.delete(s.messageRetractedDetails.retractedMessageId);
      if(s.type==='tombstone')rows.delete(item.id);
      if(s.userBannedDetails?.bannedUserDetails?.channelId){
        for(const [id,row] of rows)if(row.channel===s.userBannedDetails.bannedUserDetails.channelId)rows.delete(id);
      }
      if(item.id&&s.displayMessage)rows.set(item.id,{id:item.id,channel:item.authorDetails?.channelId,name:item.authorDetails?.displayName||'',text:s.displayMessage});
    }
    while(rows.size>150)rows.delete(rows.keys().next().value);
    onRows([...rows.values()]);
    pageToken=page.nextPageToken;
    if(page.offlineAt||!pageToken)return;
    await delay(Math.max(5000,Number(page.pollingIntervalMillis)||0),signal);
  }
}
function waitForChat(ms,signal){
  return new Promise(resolve=>{
    const done=()=>{clearTimeout(timer);signal.removeEventListener('abort',done);resolve()};
    const timer=setTimeout(done,ms);
    signal.addEventListener('abort',done,{once:true});
    if(signal.aborted)done();
  });
}
