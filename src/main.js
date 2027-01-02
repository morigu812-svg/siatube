import { createApp } from "vue";
import { finishKazuStartup } from "./utils/startupSplash.js";
import { kazuInstallDiagnostics, kazuRegisterMusicCacheCleanup } from "./services/diagnostics/errorReporter.js";
import { pruneInvalidMusicApiCaches } from "./services/api/siatubeApi.js";
import App from "./App.vue";
import KazuSkeleton from "./components/layout/KazuSkeleton.js";
import router from "./router/index.js";
import "./styles/global.css";
import liquidGlassCss from "./styles/liquid-glass.css?raw";
import youtubeCss from "./styles/youtube-design.css?raw";
import { kazuInstallDesign } from "./services/storage/designManager.js";
import { loadDisplayMode, computeIsDarkFromMode } from "./services/storage/settingsManager.js";
import { configureDefaultRequestProxy, KAZU_DEFAULT_PROXY_URL } from "./services/network/requestProxy.js";

if (typeof console !== 'undefined') {
	['log', 'warn', 'error', 'info', 'debug'].forEach((m) => {
		try {
			console[m] = () => {};
		} catch (e) {}
	});
}

kazuInstallDesign({liquidGlassCss,youtubeCss,getLegacyDark:()=>computeIsDarkFromMode(loadDisplayMode())});
configureDefaultRequestProxy(KAZU_DEFAULT_PROXY_URL);
const kazuApp = createApp(App).use(router).component("KazuSkeleton", KazuSkeleton);
// Trend snapshots and normalized raster/avatar caches contain successful data;
// leave them intact on unrelated failures.
kazuRegisterMusicCacheCleanup([pruneInvalidMusicApiCaches]);
kazuInstallDiagnostics(kazuApp,()=>router.currentRoute.value);
kazuApp.mount("#app");
void router.isReady().then(() => finishKazuStartup(), () => finishKazuStartup());

void router.isReady().then(()=>{
  const initial=params=>{
    if(document.documentElement.getAttribute('data-kazu-edition')==='music')return;
    if(typeof params.q==='string'&&params.q.trim())router.replace({path:'/search',query:{q:params.q.trim()}});
    else if(typeof params.list==='string'&&/^[\w-]{2,128}$/.test(params.list))router.replace({path:'/playlist',query:{list:params.list}});
    else if(typeof params.channel==='string'&&/^UC[\w-]{22}$/.test(params.channel))router.replace({path:'/channel/'+params.channel});
  };
  if(globalThis.google?.script?.url?.getLocation)google.script.url.getLocation(location=>initial(location?.parameter||{}));
  else initial(Object.fromEntries(new URLSearchParams(window.location.search)));
});
