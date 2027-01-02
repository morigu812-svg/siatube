import { createVNode } from "vue";
import { createKazuMusicView } from "@/services/media/musicMode.js";
import { search, channel, video } from "@/services/api/siatubeApi.js";
import { loadSharedTrendData } from "@/services/media/sharedTrendData.js";
import StreamPlayer from "@/components/player/StreamPlayer.vue";
import { createRouter, createWebHistory } from "vue-router";
import { isStandaloneMusicEdition, guardMusicEdition, createMusicMemoryHistory } from "@/utils/musicEdition.js";
import { guardShortsEntry } from "./shortsEntry.js";
import HomeView from "@/views/HomeView.vue";
import ShortsView from "@/views/ShortsView.vue";
import VideoPlayer from "@/views/VideoPlayer.vue";
import SearchView from "@/views/SearchView.vue";
import ChannelView from "@/views/ChannelView.vue";
import Playlist from "@/components/playlist/Playlist.vue";
import SubscriptionsView from "@/views/SubscriptionsView.vue";
import PlaylistsView from "@/views/PlaylistsView.vue";
import HistoryView from "@/views/HistoryView.vue";
import LiveChat from "@/components/player/LiveChat.vue";
import OfflineSaveButton from "@/components/video/OfflineSaveButton.vue";
import DownloadsView from "@/views/DownloadsView.vue";
import SettingsView from "@/views/SettingsView.vue";

const routes = [
  ...(isStandaloneMusicEdition() ? [{ path: '/music', name: 'Music', component: createKazuMusicView(createVNode, search, loadSharedTrendData, StreamPlayer, channel, video, OfflineSaveButton, DownloadsView, LiveChat), props: route => ({ query: route.query.q || '', videoId: route.query.v || '', section: route.query.section || '' }) }] : []),
  {
    path: "/", 
    name: "Home",
    component: HomeView,
  },
  {
    path: "/shorts",
    name: "Shorts",
    component: ShortsView,
  },
  {
    path: "/watch",
    name: "VideoPlayer",
    component: VideoPlayer,
    props: (route) => ({ videoId: route.query.v }),
  },
  {
    path: "/search",
    name: "Search",
    component: SearchView,
    props: (route) => ({ query: route.query.q || "" }),
  },
  {
    path: "/channel/:id",
    name: "Channel",
    component: ChannelView,
    props: (route) => ({ channelId: route.params.id }),
  },
  {
    path: "/playlist", 
    name: "Playlist",
    component: Playlist,
    props: (route) => ({
      playlistId: route.query.list || "", 
    }),
  },
  {
    path: "/subscriptions",
    name: "Subscriptions",
    component: SubscriptionsView,
  },
  {
    path: "/playlists",
    name: "Playlists",
    component: PlaylistsView,
  },
  {
    path: "/history",
    name: "History",
    component: HistoryView,
  },
  {
    path: "/downloads",
    name: "Downloads",
    component: DownloadsView,
  },
  {
    path: "/settings",
    name: "Settings",
    component: SettingsView,
  },
  {
    path: "/:pathMatch(.*)*",
    name: "NotFound",
    redirect: "/",
  },
];

const router = createRouter({
  history: isStandaloneMusicEdition() ? createMusicMemoryHistory() : createWebHistory(),
  routes,
});

router.beforeEach(to => {
  const edition=guardMusicEdition(to);
  return edition===true?guardShortsEntry(to):edition;
});

export default router;
