import {test} from "node:test";
import assert from "node:assert/strict";
import {selectMp4PlaybackCandidates} from "../src/services/api/siatubeAdapters.js";
import {createMp4PlaybackSession} from "../src/utils/player/mp4PlaybackSession.js";
import {createMp4PairBinding} from "../src/utils/player/mp4PairBinding.js";
const url=id=>"https://media.example/"+id;
const data={
  "streams": {
    "muxed": [
      {
        "streamUrl": "https://media.example/sd.mp4",
        "mediaType": "muxed",
        "height": 360,
        "ext": "mp4"
      },
      {
        "streamUrl": "https://media.example/hd.mp4",
        "mediaType": "muxed",
        "height": 720,
        "ext": "mp4"
      }
    ],
    "videoOnly": [
      {
        "streamUrl": "https://media.example/v.mp4",
        "mediaType": "video_only",
        "height": 720,
        "ext": "mp4",
        "vcodec": "avc1.64001f"
      },
      {
        "streamUrl": "https://media.example/v2.mp4",
        "mediaType": "video_only",
        "height": 720,
        "ext": "mp4"
      },
      {
        "streamUrl": "https://media.example/bad.webm",
        "mediaType": "video_only",
        "height": 720,
        "ext": "webm"
      },
      {
        "streamUrl": "https://media.example/drm.mp4",
        "mediaType": "video_only",
        "height": 720,
        "ext": "mp4",
        "hasDrm": true
      }
    ],
    "audioByLanguage": {
      "ja": {
        "language": {
          "isOriginal": true,
          "isDefault": true
        },
        "streams": [
          {
            "streamUrl": "https://media.example/a.m4a",
            "mediaType": "audio_only",
            "ext": "m4a",
            "acodec": "mp4a.40.2"
          },
          {
            "streamUrl": "https://media.example/a2.webm",
            "mediaType": "audio_only",
            "ext": "webm",
            "acodec": "opus"
          }
        ]
      },
      "en": {
        "streams": [
          {
            "streamUrl": "https://media.example/en.m4a",
            "mediaType": "audio_only",
            "ext": "m4a"
          }
        ]
      }
    }
  }
};
test("muxed HD, separated HD with preferred-language audio, then SD",()=>{
  const auto=selectMp4PlaybackCandidates(data,"auto");
  assert.equal(auto[0].url,url("hd.mp4"));
  assert.equal(auto[1].url,url("v.mp4"));
  assert.equal(auto[1].audioUrl,url("a.m4a"));
  assert.equal(auto[2].audioUrl,url("a2.webm"));
  assert.equal(auto.at(-1).url,url("sd.mp4"));
  assert.equal(selectMp4PlaybackCandidates(data,"720p").length,5);
  assert.equal(selectMp4PlaybackCandidates(data,"360p").length,1);
  const noAudio={streams:{...data.streams,muxed:data.streams.muxed.slice(0,1),audioByLanguage:{}}};
  assert.equal(selectMp4PlaybackCandidates(noAudio,"720p").length,0);
  assert.equal(selectMp4PlaybackCandidates(noAudio,"auto")[0].url,url("sd.mp4"));
});
test("session tracks pair identity and clears audio when falling back to SD",async()=>{
  const session=createMp4PlaybackSession({fetchStream:async()=>data,selectCandidates:selectMp4PlaybackCandidates});
  await session.start("abcdefghijk","auto");
  session.event(session.getState().key,"error");
  assert.equal(session.getState().audioSrc,url("a.m4a"));
  const key=session.getState().key;
  session.event(key,"error");
  assert.equal(session.getState().src,url("v.mp4"));
  assert.equal(session.getState().audioSrc,url("a2.webm"));
  session.event(key,"error");
  assert.equal(session.getState().audioSrc,url("a2.webm"));
  for(let i=0;i<3;i++)session.event(session.getState().key,"error");
  assert.equal(session.getState().src,url("sd.mp4"));assert.equal(session.getState().audioSrc,"");
  session.cancel();
});
test("pair uses a shared controller, reports actual readiness, and disposes both tracks",()=>{
  class Media extends EventTarget {
    constructor(){super();Object.assign(this,{readyState:3,paused:true,seeking:false,duration:120,currentTime:0,playbackRate:1,volume:1,muted:false,ended:false});}
  }
  const video=new Media(),audio=new Media(),events=[];
  let disposed=false, config;
  const binding=createMp4PairBinding({video,audio,videoUrl:url("v.mp4"),audioUrl:url("a.m4a"),
    isCurrent:()=>true,getPercent:()=>null,onEvent:type=>events.push(type),initialTime:37,
    createSyncPlayback:opts=>{config=opts;return {wantsPlay:true,play(){video.paused=audio.paused=false},dispose(){disposed=true},setPlaybackRate(){}}}
  });
  assert.equal(config.initialTime,37);
  assert.equal(config.videoSources[0].url,url("v.mp4"));assert.equal(config.audioSources.url,url("a.m4a"));
  binding.play();binding.inspect();assert.equal(events.at(-1),"playing");
  audio.readyState=2;binding.inspect();assert.equal(events.at(-1),"waiting");
  config.onPlayError({name:"NotAllowedError"});assert.equal(events.at(-1),"manual");
  binding.dispose();assert.equal(disposed,true);
  const count=events.length;audio.dispatchEvent(new Event("error"));assert.equal(events.length,count);
});
test("split MP4 uses audio completion, not the silent video's end event",()=>{
  class Media extends EventTarget{
    constructor(){super();Object.assign(this,{readyState:3,paused:false,seeking:false,ended:false,duration:120,currentTime:0,playbackRate:1});}
  }
  const video=new Media(),audio=new Media();let completed=0;let config;
  const binding=createMp4PairBinding({video,audio,videoUrl:url("v.mp4"),audioUrl:url("a.m4a"),isCurrent:()=>true,getPercent:()=>null,onEvent(){},onEnded(){completed++},
    createSyncPlayback:opts=>{config=opts;return{play(){},dispose(){},setPlaybackRate(){},wantsPlay:true}}});
  assert.equal(config.clockOwner,"mp4");
  video.ended=true;video.dispatchEvent(new Event("ended"));assert.equal(completed,0);
  audio.ended=true;audio.dispatchEvent(new Event("ended"));audio.dispatchEvent(new Event("ended"));assert.equal(completed,1);
  binding.dispose();
});
