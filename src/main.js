import { createApp } from "vue";
import App from "./App.vue";
import KazuSkeleton from "./components/layout/KazuSkeleton.js";
import router from "./router/index.js";
import "./styles/global.css";
import { installThumbnailDisplay } from "./services/media/thumbnailDisplay.js";
import { setEmbeddedThumbnailPreference } from "./services/api/siatubeApi.js";
import { configureDefaultRequestProxy, KAZU_DEFAULT_PROXY_URL } from "./services/network/requestProxy.js";

if (typeof console !== 'undefined') {
	['log', 'warn', 'error', 'info', 'debug'].forEach((m) => {
		try {
			console[m] = () => {};
		} catch (e) {}
	});
}

configureDefaultRequestProxy(KAZU_DEFAULT_PROXY_URL);
setEmbeddedThumbnailPreference(true);
installThumbnailDisplay();
createApp(App).use(router).component("KazuSkeleton", KazuSkeleton).mount("#app");
