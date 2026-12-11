<script>
import {createVNode} from "vue";
import OfflineSaveButton from "@/components/video/OfflineSaveButton.vue";
import {createDownloadsView} from "@/services/media/offlineViews.js";
export default createDownloadsView(createVNode,OfflineSaveButton);
</script>
