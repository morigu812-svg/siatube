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
