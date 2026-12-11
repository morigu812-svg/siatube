import { readFile, writeFile } from "node:fs/promises";

const dist = new URL("../dist/", import.meta.url);
let html = await readFile(new URL("index.html", dist), "utf8");
const scriptPattern = /<script\b[^>]*\bsrc="([^"]+)"[^>]*><\/script>/g;
for (const match of [...html.matchAll(scriptPattern)]) {
  const asset = new URL(match[1], dist);
  if (asset.protocol !== "file:" || asset.host) continue;
  const source = await readFile(asset, "utf8");
  const inline = `<script type="module">${source.replace(/<\/script/gi, "<\\/script")}</script>`;
  if (html.includes('id="kazu-startup"') && /<\/body>/i.test(html)) {
    html = html.replace(match[0], "");
    html = html.replace(/<\/body>/i, () => `${inline}\n</body>`);
  } else {
    html = html.replace(match[0], () => inline);
  }
}
const stylePattern = /<link\b[^>]*\brel="stylesheet"[^>]*\bhref="([^"]+)"[^>]*>/g;
for (const match of [...html.matchAll(stylePattern)]) {
  const asset = new URL(match[1], dist);
  if (asset.protocol !== "file:" || asset.host) continue;
  const source = await readFile(asset, "utf8");
  html = html.replace(match[0], () => `<style>${source}</style>`);
}
await writeFile(new URL("siatube-full.html.txt", dist), html);

// Keep the shared runtime, but mark this independent entry before it starts.
// Only modify the document markup; never rewrite the inlined JavaScript.
const moduleStart=html.indexOf('<script type="module">');
const split=moduleStart<0?html.length:moduleStart;
const markup=html.slice(0,split)
  // Music starts directly at the application; preserve the normal Tube splash.
  .replace(/<style id="kazu-startup-style">[\s\S]*?<\/style>\s*/i, "")
  .replace(/<div id="kazu-startup"[^>]*>[\s\S]*?<\/div>\s*<\/div>\s*(?=<script>)/i, "")
  .replace(/<script>\s*\(function\(\)\{var splash=document\.getElementById\("kazu-startup"\);[\s\S]*?<\/script>\s*/i, "")
  .replace(/<style>#kazu-startup\{display:none!important\}<\/style>\s*/i, "")
  .replace(/<html\b([^>]*)>/i,'<html$1 data-kazu-edition="music">')
  .replace(/<title>[\s\S]*?<\/title>/i,'<title>KazuMusic</title>')
  .replace(/Kazu Tube for LINK BASE/g,'KazuMusic')
  .replace(/Kazu Tube <small>for LINK BASE<\/small>/g,'KazuMusic <small>for LINK BASE</small>')
  .replace(/(<meta\s+name="description"\s+content=")[^"]*(")/i,'$1ミュージックビデオ専用の音楽動画サービス。$2')
  .replace(/(<meta\s+name="keywords"\s+content=")[^"]*(")/i,'$1KazuMusic, ミュージックビデオ, MV$2')
  .replace(/(<meta\s+(?:property|name)="(?:og|twitter):title"\s+content=")[^"]*(")/gi,'$1KazuMusic$2')
  .replace(/(<meta\s+(?:property|name)="(?:og|twitter):description"\s+content=")[^"]*(")/gi,'$1ミュージックビデオ専用の音楽動画サービス。$2')
  .replace(/("description":\s*")[^"]*(")/i,'$1ミュージックビデオ専用の音楽動画サービス。$2');
const musicAudioSessionScript = "<script id=\"kazu-music-audio-session\">\n(function(){\n  // Standard Audio Session API: classify actual music playback, without forcing\n  // playback or overriding browser interruption and autoplay decisions.\n  document.addEventListener(\"play\",function(event){\n    const media=event.target;\n    if(!media||![\"AUDIO\",\"VIDEO\"].includes(media.tagName)||media.muted||media.volume===0)return;\n    try{if(navigator.audioSession)navigator.audioSession.type=\"playback\";}catch{}\n  },true);\n})();\n</script>";
const musicHtml=markup.replace(/<\/head>/i,()=>musicAudioSessionScript+'\n</head>')+html.slice(split);
await writeFile(new URL("kazutube-music-full.html.txt",dist),musicHtml);
