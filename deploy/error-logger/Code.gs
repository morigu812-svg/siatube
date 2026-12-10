const KAZU_DIAGNOSTIC_VERSION="2.2.38";
const KAZU_DIAG_PAGES=["home","search","watch","channel","playlist","subscriptions","playlists","history","settings","other"];
const KAZU_DIAG_OPS=["search","suggest","video","stream","comments","channel","playlist","trending","guard","api","runtime","vue","media","test"];
const KAZU_DIAG_CODES=["HTTP_ERROR","API_ERROR","SIATUBE_API_ERROR","NETWORK_ERROR","INVALID_JSON","TIMEOUT","RATE_LIMITED","CHALLENGE_REQUIRED","CHALLENGE_FAILED","VERIFY_FAILED","GUARD_NETWORK_ERROR","INVALID_VERIFY_RESPONSE","POW_FAILED","CHALLENGE_EXPIRED","INTERNAL_GUARD_ERROR","UNAVAILABLE","members_only","private","deleted","copyright_removed","account_terminated","unavailable","premiere_scheduled","TypeError","ReferenceError","SyntaxError","RangeError","SecurityError","NotSupportedError","Error","MEDIA_NETWORK","MEDIA_DECODE","MEDIA_UNSUPPORTED","MEDIA_ERROR","TEST"];
const KAZU_DIAG_TRANSPORTS=["direct","fetch","jsonp","none"];
function kazuDiagEnum(v,allowed,fallback){return allowed.includes(v)?v:fallback;}
const KAZU_LOG_HEADERS=["記録日時（JST）","バージョン","画面","処理","エラー分類","HTTPステータス","エラー内容","通信方式","発生回数"];
function setupErrorLogger(){
 const book=SpreadsheetApp.getActiveSpreadsheet();if(!book)throw new Error("Open Apps Script from the error-log spreadsheet.");
 const sheet=book.getSheetByName("Errors");if(!sheet||JSON.stringify(sheet.getRange(1,1,1,9).getValues()[0])!==JSON.stringify(KAZU_LOG_HEADERS))throw new Error("Unexpected log headers.");
 PropertiesService.getScriptProperties().setProperty("KAZU_ERROR_SHEET_ID",book.getId());
}
function kazuLogResult(v){return ContentService.createTextOutput(JSON.stringify(v)).setMimeType(ContentService.MimeType.JSON);}
function doGet(){return kazuLogResult({service:"KazuTube error logger",ready:!!PropertiesService.getScriptProperties().getProperty("KAZU_ERROR_SHEET_ID")});}
function kazuLogRow(e,now){
 if(!e||typeof e!=="object"||Array.isArray(e)||Object.keys(e).some(k=>!["version","page","operation","code","status","transport","count"].includes(k)))return null;
 if(typeof e.version!=="string"||!/^\d{1,3}\.\d{1,3}\.\d{1,3}$/.test(e.version))return null;
 if(!KAZU_DIAG_PAGES.includes(e.page)||!KAZU_DIAG_OPS.includes(e.operation)||!KAZU_DIAG_CODES.includes(e.code)||!KAZU_DIAG_TRANSPORTS.includes(e.transport))return null;
 if(!Number.isInteger(e.status)||(e.status!==0&&(e.status<400||e.status>599))||!Number.isInteger(e.count)||e.count<1||e.count>1000)return null;
 const descriptions={HTTP_ERROR:"API request failed",NETWORK_ERROR:"API network error",INVALID_JSON:"Invalid API JSON",TIMEOUT:"API request timed out",RATE_LIMITED:"Rate limited",CHALLENGE_REQUIRED:"Authentication required",MEDIA_NETWORK:"Media network error",MEDIA_DECODE:"Media decoding failed",MEDIA_UNSUPPORTED:"Media format not supported",MEDIA_ERROR:"Media playback failed",TEST:"Operator test"};
 const message=(e.status?"HTTP "+e.status+" / ":"")+(descriptions[e.code]||e.code);
 return [now,e.version,e.page,e.operation,e.code,e.status||"",message,e.transport,e.count];
}
function doPost(e){
 const raw=e&&e.postData&&e.postData.contents;if(typeof raw!=="string"||raw.length>8192)return kazuLogResult({ok:false,error:"invalid_payload"});
 let body;try{body=JSON.parse(raw);}catch{return kazuLogResult({ok:false,error:"invalid_json"});}
 if(body?.schema!==1||!Array.isArray(body.events)||body.events.length<1||body.events.length>10)return kazuLogResult({ok:false,error:"invalid_batch"});
 const now=new Date(),rows=body.events.map(event=>kazuLogRow(event,now));if(rows.some(r=>!r))return kazuLogResult({ok:false,error:"invalid_event"});
 const lock=LockService.getScriptLock();if(!lock.tryLock(3000))return kazuLogResult({ok:false,error:"busy"});
 try{
 const props=PropertiesService.getScriptProperties(),id=props.getProperty("KAZU_ERROR_SHEET_ID");if(!id)return kazuLogResult({ok:false,error:"not_configured"});
 const minute=Math.floor(now.getTime()/60000),day=Utilities.formatDate(now,"Asia/Tokyo","yyyy-MM-dd");let rate;try{rate=JSON.parse(props.getProperty("KAZU_ERROR_RATE")||"{}");}catch{rate={};}
 const mc=rate.minute===minute?Number(rate.minuteCount)||0:0,dc=rate.day===day?Number(rate.dayCount)||0:0;
 if(mc+rows.length>100||dc+rows.length>3000)return kazuLogResult({ok:false,error:"rate_limited"});
 const sheet=SpreadsheetApp.openById(id).getSheetByName("Errors");if(!sheet)return kazuLogResult({ok:false,error:"missing_sheet"});
 const start=sheet.getLastRow()+1;if(start<2||start+rows.length-1>20001)return kazuLogResult({ok:false,error:"sheet_limit"});
 if(start+rows.length-1>sheet.getMaxRows())sheet.insertRowsAfter(sheet.getMaxRows(),Math.max(100,start+rows.length-1-sheet.getMaxRows()));
 sheet.getRange(start,1,rows.length,9).setValues(rows);sheet.getRange(start,1,rows.length,1).setNumberFormat("yyyy/mm/dd hh:mm:ss");sheet.getRange(start,7,rows.length,1).setWrap(true);
 props.setProperty("KAZU_ERROR_RATE",JSON.stringify({minute,day,minuteCount:mc+rows.length,dayCount:dc+rows.length}));
 return kazuLogResult({ok:true,saved:rows.length});
 }catch{return kazuLogResult({ok:false,error:"write_failed"});}finally{lock.releaseLock();}
}
function testErrorLogger(){const r=doPost({postData:{contents:JSON.stringify({schema:1,events:[{version:KAZU_DIAGNOSTIC_VERSION,page:"other",operation:"test",code:"TEST",status:0,transport:"none",count:1}]})}});const parsed=JSON.parse(r.getContent());if(!parsed.ok)throw new Error(parsed.error);return parsed;}
