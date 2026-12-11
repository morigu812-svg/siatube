<script>
import { createVNode } from "vue";
import { search, stream, youtubeEducationStream, getJson, video } from "@/services/api/siatubeApi.js";
import { loadDefaultPlayback } from "@/services/storage/settingsManager.js";
import StreamPlayer from "@/components/player/StreamPlayer.vue";
import { createKazuShortsView } from "@/services/media/shortsRuntime.js";
export default createKazuShortsView(createVNode,search,StreamPlayer,loadDefaultPlayback,{"1":youtubeEducationStream,"2":(id,options)=>stream(id,{...options,origin:"siatube"}),mp4:(id,options)=>getJson("/api/stream/"+encodeURIComponent(id),{...options,cache:"no-store",disableProxy:true})},video);
</script>
