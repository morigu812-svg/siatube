<script>
import { createVNode } from "vue";
import { search } from "@/services/api/siatubeApi.js";
import { loadDefaultPlayback } from "@/services/storage/settingsManager.js";
import StreamPlayer from "@/components/player/StreamPlayer.vue";
import { createKazuShortsView } from "@/services/media/shortsRuntime.js";
export default createKazuShortsView(createVNode,search,StreamPlayer,loadDefaultPlayback);
</script>
