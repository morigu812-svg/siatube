import { kazuClearMusicCachesOnError } from "./errorReporter.js";

export function kazuUserErrorMessage(error, operation="load"){
  kazuClearMusicCachesOnError(error);
  const code=String(error?.code||error?.name||"").toUpperCase();
  const raw=String(error?.message??(typeof error==="string"?error:""));
  const status=Number(error?.status)||Number(raw.match(/(?:HTTP|status)\s*[:=]?\s*([45]\d\d)\b/i)?.[1])||0;
  const task=({music:"曲",search:"検索結果",ai:"プレイリストの候補",video:"動画情報",play:"再生データ",home:"ホームの動画",shorts:"ショート動画",bgm:"音源",save:"保存用データ"})[operation]||"データ";
  const playback=operation==="play"||operation==="bgm";
  if(code==="MEMBERS_ONLY")return "メンバー限定の動画です。視聴資格のある公式サービスで確認するか、公開されている別の曲を選んでください。";
  if(code==="PRIVATE")return "非公開の動画です。投稿者に公開状況を確認するか、別の曲を選んでください。";
  if(code==="DELETED"||code==="COPYRIGHT_REMOVED"||code==="ACCOUNT_TERMINATED"||code==="YT_100")return "この動画は削除・非公開などにより利用できない可能性があります。別の公開動画を検索してください。";
  if(code==="PREMIERE_SCHEDULED")return "この動画はまだ公開されていません。公開予定時刻を過ぎてから再度開いてください。";
  if(code==="YT_101"||code==="YT_150"||code==="YT_152"||code==="YT_153"||/\b152\s*-\s*2\b/.test(raw))return "この動画は埋め込みプレーヤーで再生できないか、再生が許可されていません。配信元の視聴条件を確認し、視聴可能な公式ページまたは別の動画を利用してください。";
  if(code==="UNAVAILABLE"||error?.unavailable===true||status===404||status===410)return playback||operation==="video"?"この動画は現在利用できません。公開状態を確認するか、別の曲を選んでください。":"取得先が見つかりません。検索語を変えて再試行し、続く場合は運営者へ連絡してください。";
  if(status===429||code==="RATE_LIMITED"||/too many requests|rate.limit|通信制限/i.test(raw)){
    const wait=Number(raw.match(/約(\d+)秒後に再試行/)?.[1]);
    return "短時間にアクセスが集中したため、配信元が通信を一時制限しています。"+(wait>0?"約"+wait+"秒以上":"少し時間を")+"おいて再試行してください。連続でボタンを押す必要はありません。";
  }
  if(/CHALLENGE|VERIFY|POW_FAILED/.test(code))return "接続の確認が完了しませんでした。ページを一度再読み込みし、改善しなければ利用権限や接続状況を運営者に確認してください。";
  if(status===401||status===403||/^(?:UNAUTHORIZED|FORBIDDEN|DENIED|ACCESS_DENIED|PERMISSION_DENIED)$/.test(code)){
    const route=error?.proxyUsed===true?(error.proxyTransport==="jsonp"?"JSONP中継経由":"中継サーバー経由"):error?.proxyUsed===false?"APIへの直接接続":"接続処理";
    const detail=status===401||status===403?"（"+status+"）":"";
    if(status===401||code==="UNAUTHORIZED")return route+"の"+task+"取得で認証エラーが発生しました"+detail+"。利用権限・ログイン状態を確認し、続く場合は運営者へ連絡してください。";
    return route+"の"+task+"取得が拒否されました"+detail+"。この応答だけでは中継・API側の拒否か動画の視聴制限かを特定できません。接続先の状態・利用権限を運営者に確認してください。";
  }
  if(status===400||code==="VALIDATION_ERROR"||code==="YT_2")return "入力内容または動画の指定が正しくありません。曲名や歌手名を確認し、一覧から選び直してください。";
  if(code==="TIMEOUT"||code==="ABORTERROR"||status===408||status===504||/timed?\s*out|タイムアウト/i.test(raw))return task+"の取得に時間がかかっています。通信が安定していることを確認し、少し時間をおいて再試行してください。";
  if(code==="NOTALLOWEDERROR")return "ブラウザが自動再生を停止しました。再生ボタンを手動で押してください。";
  if(code==="MEDIA_DECODE"||code==="YT_5")return "この動画の映像や音声を端末で読み取れませんでした。再取得し、改善しなければ対応する画質に変更するか別の曲を選んでください。";
  if(code==="MEDIA_UNSUPPORTED"||code==="NOTSUPPORTEDERROR")return "この端末は現在の動画形式に対応していません。対応する画質で再試行するか、別の曲を選んでください。";
  if(code==="QUOTAEXCEEDEDERROR")return "端末の保存容量が不足しています。不要な保存データを削除してから再試行してください。";
  if(code==="INVALID_JSON"||code==="INVALID_VERIFY_RESPONSE"||/invalid json|形式が不正/i.test(raw))return "配信元から正常なデータを取得できませんでした。少し時間をおいて再試行してください。繰り返す場合は運営者へ連絡してください。";
  if(code==="NETWORK_ERROR"||code==="GUARD_NETWORK_ERROR"||code==="MEDIA_NETWORK"||error?.connectionFailure||/failed to fetch|network error|load failed|接続できません|通信が中断/i.test(raw))return task+"を取得するための通信が途切れたか、接続先に到達できませんでした。インターネット接続と利用可能な接続設定を確認し、再試行してください。";
  if(status>=500)return "配信サーバーが一時的に正常な応答を返せません。少し時間をおいて再試行してください。繰り返す場合は運営者へ連絡してください。";
  if(playback)return "再生を開始できませんでした。再取得し、改善しなければ別の曲を試してください。ほかの曲も再生できない場合は運営者へ連絡してください。";
  return task+"を取得できませんでした。もう一度操作し、改善しなければページを再読み込みしてください。繰り返す場合は運営者へ連絡してください。";
}
