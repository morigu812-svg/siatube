import { createApp } from "vue";
import App from "./App.vue";
import router from "./router/index.js";
import "./styles/global.css";
import { installThumbnailDisplay } from "./services/media/thumbnailDisplay.js";
import { setEmbeddedThumbnailPreference } from "./services/api/siatubeApi.js";

if (typeof console !== 'undefined') {
	['log', 'warn', 'error', 'info', 'debug'].forEach((m) => {
		try {
			console[m] = () => {};
		} catch (e) {}
	});
}

setEmbeddedThumbnailPreference(true);
installThumbnailDisplay();
createApp(App).use(router).mount("#app");
