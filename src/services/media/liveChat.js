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
