import { createApp } from "vue";
import { finishKazuStartup } from "./utils/startupSplash.js";
import { kazuInstallDiagnostics } from "./services/diagnostics/errorReporter.js";
import App from "./App.vue";
import KazuSkeleton from "./components/layout/KazuSkeleton.js";
import router from "./router/index.js";
import "./styles/global.css";
import { configureDefaultRequestProxy, KAZU_DEFAULT_PROXY_URL } from "./services/network/requestProxy.js";

if (typeof console !== 'undefined') {
	['log', 'warn', 'error', 'info', 'debug'].forEach((m) => {
		try {
			console[m] = () => {};
		} catch (e) {}
	});
}

configureDefaultRequestProxy(KAZU_DEFAULT_PROXY_URL);
const kazuApp = createApp(App).use(router).component("KazuSkeleton", KazuSkeleton);
kazuInstallDiagnostics(kazuApp);
kazuApp.mount("#app");
void router.isReady().then(() => finishKazuStartup(), () => finishKazuStartup());
