<script>
import { createVNode } from "vue";
import { search } from "@/services/api/siatubeApi.js";
import { createKazuShortsView } from "@/services/media/shortsRuntime.js";
export default createKazuShortsView(createVNode,search);
</script>
