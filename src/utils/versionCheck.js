import { isStandaloneMusicEdition } from "./musicEdition.js";
import { APP_VERSION } from "../config/version.js";

export const VERSION_SOURCE_URL =
  "https://raw.githubusercontent.com/morigu812-svg/siatube/refs/heads/main/version.txt";
export const LATEST_BUILD_URL =
  "https://raw.githubusercontent.com/morigu812-svg/siatube/refs/heads/main/dist/" +
  (isStandaloneMusicEdition() ? "kazutube-music-full.html.txt" : "siatube-full.html.txt");

export function normalizeVersion(value) {
  return String(value ?? "")
    .trim()
    .replace(/^["']|["']$/g, "")
    .replace(/^v/i, "")
    .trim();
}

export function compareVersions(left, right) {
  const a = normalizeVersion(left).split(/[.-]/);
  const b = normalizeVersion(right).split(/[.-]/);
  const length = Math.max(a.length, b.length);

  for (let index = 0; index < length; index += 1) {
    const aPart = a[index] ?? "0";
    const bPart = b[index] ?? "0";
    const aNumber = /^\d+$/.test(aPart) ? Number(aPart) : null;
    const bNumber = /^\d+$/.test(bPart) ? Number(bPart) : null;
    const comparison =
      aNumber !== null && bNumber !== null
        ? aNumber - bNumber
        : aPart.localeCompare(bPart, undefined, { numeric: true });
    if (comparison !== 0) return comparison < 0 ? -1 : 1;
  }
  return 0;
}

async function fetchReleaseText(url, accept, timeoutMs) {
  const controller = new AbortController();
  let timer;
  const deadline = new Promise((_, reject) => {
    timer = setTimeout(() => {
      controller.abort();
      reject(new Error("Release request timed out"));
    }, timeoutMs);
  });
  try {
    return await Promise.race([
      (async () => {
        const releaseUrl=isStandaloneMusicEdition()?url+(url.includes("?")?"&":"?")+"refresh="+Date.now():url;
        const response = await fetch(releaseUrl, {
          cache: "no-store", redirect: "follow",
          headers: { Accept: accept }, signal: controller.signal,
        });
        if (!response.ok) throw new Error("Release request failed: " + response.status);
        return await response.text();
      })(),
      deadline,
    ]);
  } finally {
    clearTimeout(timer);
  }
}

async function fetchVersion(url) {
  const version = normalizeVersion(await fetchReleaseText(url, "text/plain", 10000));
  if (!version || !/^\d+(?:\.\d+)*(?:[-.][0-9A-Za-z]+)*$/.test(version)) {
    throw new Error("Invalid version response");
  }
  return version;
}

export async function fetchLatestBuildHtml() {
  // Releases are public static files, not SiaTube API requests.
  const html = await fetchReleaseText(LATEST_BUILD_URL, "text/html,text/plain", 15000);
  if (!/<(?:!doctype\s+html|html)(?:\s|>)/i.test(html)) {
    throw new Error("Invalid latest build response");
  }
  if (isStandaloneMusicEdition() && !/<html\b[^>]*\bdata-kazu-edition="music"/i.test(html)) {
    throw new Error("Invalid Music edition build");
  }
  return html;
}

export function replaceDocumentWithHtml(html) {
  document.open();
  document.write(html);
  document.close();
}

export async function checkForUpdate() {
  const currentVersion = normalizeVersion(APP_VERSION);
  const candidates = [VERSION_SOURCE_URL];

  let latestVersion = "";
  for (const url of [...new Set(candidates)]) {
    try {
      latestVersion = await fetchVersion(url);
      break;
    } catch {
      // Leave the installed version usable if the official source is unavailable.
    }
  }

  return {
    currentVersion,
    latestVersion,
    updateAvailable:
      Boolean(latestVersion) && compareVersions(currentVersion, latestVersion) < 0,
  };
}
