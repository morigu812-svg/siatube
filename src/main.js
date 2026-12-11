import { createApp } from "vue";
import { finishKazuStartup } from "./utils/startupSplash.js";
import { kazuInstallDiagnostics, kazuRegisterMusicCacheCleanup } from "./services/diagnostics/errorReporter.js";
import { clearApiResponseCache, clearStreamCache } from "./services/api/siatubeApi.js";
import { clearKazuTrendCache } from "./services/media/sharedTrendData.js";
import { clearKazuRasterCache } from "./services/media/thumbnailDisplay.js";
import { clearKazuMusicAvatarCache } from "./services/media/musicMode.js";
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
kazuRegisterMusicCacheCleanup([clearApiResponseCache,clearStreamCache,clearKazuTrendCache,clearKazuRasterCache,clearKazuMusicAvatarCache]);
kazuInstallDiagnostics(kazuApp,()=>router.currentRoute.value);
kazuApp.mount("#app");
void router.isReady().then(() => finishKazuStartup(), () => finishKazuStartup());
