<template>
  <Transition name="kg-sheet">
  <div class="settings-wrapper" v-if="modalIsOpen">
    <div class="settings-modal-overlay" @click.self="closeSettings"></div>
    <div class="settings-modal" @click.stop>
      <!-- ヘッダー -->
      <div class="settings-modal-header">
        <h2>設定</h2>
        <button
          type="button"
          class="close-button"
          @click="closeSettings"
          aria-label="設定を閉じる"
        >
          ✕
        </button>
      </div>

      <!-- コンテンツ -->

      <div class="settings-modal-content">
        <template v-for="section in settingsSectionOrder" :key="section">
        <template v-if="section === 'diagnostics'">
        <section v-if="!musicEdition" class="settings-section"><h3>エラー診断</h3><p style="font-size:.85rem;line-height:1.5">障害調査のため、匿名のエラー診断情報は初期設定で自動送信されます。チェック操作は不要です。検索語、動画ID、認証情報は送信しません。</p><label><input type="checkbox" :checked="!kazuDiagnosticsEnabled()" :disabled="!kazuDiagnosticsConfigured()" @change="kazuSetDiagnosticsEnabled(!$event.target.checked)" /> 匿名エラーログの自動送信を停止</label><small v-if="!kazuDiagnosticsConfigured()" style="display:block">受信APIの設定待ち</small><button type="button" class="proxy-default-button" @click="kazuTestDiagnostics">エラー通信のテスト</button><small style="display:block">GASから保存完了の応答が返るか確認します。</small></section>
        </template>


        <template v-if="section === 'proxy'">
        <!-- リクエストプロキシ -->
        <section class="settings-section">
          <h3>リクエストプロキシ</h3>
          <label :for="requestProxyInputId" class="proxy-url-label">
            プロキシURL:
            <input
              :id="requestProxyInputId"
              type="url"
              class="proxy-url-input"
              :value="requestProxyUrl"
              :disabled="defaultPlaybackMode === 'mp4'"
              placeholder="空欄の場合はプロキシ無効"
              autocomplete="off"
              spellcheck="false"
              :aria-invalid="requestProxyUrlError ? 'true' : 'false'"
              :aria-describedby="requestProxyUrlError
                ? `${requestProxyHelpId} ${requestProxyErrorId}`
                : requestProxyHelpId"
              @input="handleRequestProxyUrlChange($event.target.value)"
              @change="handleRequestProxyUrlCommit($event.target.value)"
              @keydown.enter="$event.target.blur()"
            />
          </label>
          <small :id="requestProxyHelpId" class="proxy-url-help">
            未設定の場合はサイト既定のURLが自動設定されます。<br>API通信は設定したプロキシを経由します。空欄にすると無効になります。
          </small>
          <button
            v-if="!requestProxyJsonpEnabled && requestProxyUrl.trim() !== KAZU_DEFAULT_PROXY_URL"
            type="button"
            class="proxy-default-button"
            @click="handleRequestProxyUrlCommit(KAZU_DEFAULT_PROXY_URL)"
          >
            既定のURLに戻す
          </button>
          <small
            v-if="requestProxyUrlError"
            :id="requestProxyErrorId"
            class="setting-error"
            role="alert"
          >
            {{ requestProxyUrlError }}
          </small>
          <button
            type="button"
            class="proxy-jsonp-toggle"
            :disabled="defaultPlaybackMode === 'mp4'"
            :class="{ 'is-active': requestProxyJsonpEnabled }"
            :aria-pressed="requestProxyJsonpEnabled ? 'true' : 'false'"
            aria-label="JSONPを有効にする"
            @click="handleRequestProxyJsonpToggle"
          >
            <span class="proxy-jsonp-indicator" aria-hidden="true">
              {{ requestProxyJsonpEnabled ? "✓" : "" }}
            </span>
            <span>{{ defaultPlaybackMode === "mp4" ? "JSONP（MP4で自動選択）" : "JSONPを有効にする" }}</span>
          </button>
          <small v-if="requestProxyJsonpEnabled" class="proxy-jsonp-help">
            {{ defaultPlaybackMode === "mp4" ? "MP4再生中はJSONP固定です。通常プロキシは使用できません。" : "JSONPが必要な場合に使用します。信頼できるプロキシのみ設定してください。" }}
          </small>
          <div
            v-if="requestProxyCheckStatus === 'checking'"
            class="proxy-check-status proxy-check-status-checking"
            role="status"
            aria-live="polite"
          >
            <KazuSkeleton variant="menu" :count="1" label="プロキシ接続を確認しています" style="flex:1;min-width:0" />
            <span>{{ requestProxyJsonpEnabled
              ? "JSONPプロキシを確認しています…"
              : "プロキシを確認しています…" }}</span>
          </div>
          <div
            v-else-if="requestProxyCheckStatus === 'success'"
            class="proxy-check-status proxy-check-status-success"
            role="status"
            aria-live="polite"
            tabindex="0"
            :aria-describedby="requestProxyStatusTooltipId"
          >
            <span class="proxy-check-icon" aria-hidden="true">✔</span>
            <strong>プロキシが有効です</strong>
            <span class="proxy-check-info" aria-hidden="true">ⓘ</span>
            <span
              :id="requestProxyStatusTooltipId"
              class="proxy-check-tooltip"
              role="tooltip"
            >
              {{ requestProxySuccessDescription }}
            </span>
          </div>
          <div
            v-else-if="requestProxyCheckStatus === 'error'"
            class="proxy-check-status proxy-check-status-error"
            role="status"
            aria-live="polite"
          >
            <span class="proxy-check-icon" aria-hidden="true">!</span>
            <span>{{ requestProxyJsonpEnabled
              ? "JSONPプロキシを確認できませんでした"
              : "プロキシを確認できませんでした" }}</span>
            <button
              type="button"
              class="proxy-check-retry"
              @click="handleRequestProxyRetry"
            >
              再確認
            </button>
          </div>
        </section>
        </template>

        <template v-if="section === 'playback'">
        <!-- デフォルト再生方式 -->
        <section class="settings-section">
          <h3>デフォルト再生方式</h3>
          <label
            ><input
              type="radio"
              name="kazu-default-playback"
              :checked="defaultPlaybackMode === '1'"
              @change="handlePlaybackModeChange('1')"
            />
            通常</label
          >
          <template v-if="musicEdition">
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin:8px 0">
              <label style="margin:0;flex:1 1 auto;min-width:0">
                <input type="radio" name="kazu-default-playback"
                  :checked="defaultPlaybackMode === '2'" @change="handlePlaybackModeChange('2')" />
                タイプ2
              </label>
              <select class="selector" aria-label="タイプ2優先画質"
                style="width:auto;max-width:100%;min-width:0;flex:0 1 auto"
                :value="preferredQuality" @change="handlePreferredQualityChange($event.target.value)">
                <option v-for="q in preferredQualityOptions" :key="q" :value="q">{{ preferredQualityLabels[q] || q }}</option>
              </select>
            </div>
            <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;margin:8px 0">
              <label style="margin:0;flex:1 1 auto;min-width:0">
                <input type="radio" name="kazu-default-playback"
                  :checked="defaultPlaybackMode === 'mp4'" @change="handlePlaybackModeChange('mp4')" />
                MP4モード
              </label>
              <select class="selector" aria-label="MP4の画質"
                style="width:auto;max-width:100%;min-width:0;flex:0 1 auto"
                :value="mp4Quality" @change="handleMp4QualityChange($event.target.value)">
                <option value="360p">360p（速度優先）</option>
                <option value="720p">720p（画質優先）</option>
                <option value="auto">自動（720p優先）</option>
              </select>
            </div>
          </template>
          <template v-else>
            <label
              ><input
                type="radio"
                name="kazu-default-playback"
                :checked="defaultPlaybackMode === '2'"
                @change="handlePlaybackModeChange('2')"
              />
              タイプ２(ストリームurl)</label
            >
            <label
              ><input
                type="radio"
                name="kazu-default-playback"
                :checked="defaultPlaybackMode === 'mp4'"
                @change="handlePlaybackModeChange('mp4')"
              />
              MP4モード</label
            >
          </template>
        </section>
        </template>

        <template v-if="section === 'mp4Quality'">
        <section v-if="!musicEdition" class="settings-section">
          <h3>MP4モードの画質</h3>
          <label>
            画質:
            <select class="selector" :value="mp4Quality" @change="handleMp4QualityChange($event.target.value)">
              <option value="360p">360p（速度優先）</option>
              <option value="720p">720p（画質優先）</option>
              <option value="auto">自動（720p優先）</option>
            </select>
          </label>
          <small>720pの音声付きMP4がなければ映像と音声を同期再生します。自動では720pが使えない場合に360pを試します。次の動画から適用されます。</small>
        </section>
        </template>

        <template v-if="section === 'shorts'">
        <section v-if="!musicEdition" class="settings-section">
          <h3>ショート動画の最低再生回数</h3>
          <label>
            <input type="number" min="0" step="any" inputmode="decimal"
              :value="shortsMinimumViews / 10000"
              @change="handleShortsMinimumViewsChange($event)"
              style="width:7em;max-width:60%;padding:6px 8px;border:1px solid var(--border-color);border-radius:8px;background:var(--bg-primary);color:var(--text-primary)" />
            万回以上
          </label>
          <small>0＝制限なし。例：10＝10万回以上、100＝100万回以上。設定変更はショートにすぐ適用されます。再生回数不明の動画は、制限ありの場合に除外されます。</small>
        </section>
        </template>

        <template v-if="section === 'type2Quality'">
        <!-- 優先画質 -->
        <section v-if="!musicEdition" class="settings-section">
          <h3>タイプ２優先画質</h3>
          <label>
            画質:
            <select
              class="selector"
              :value="preferredQuality"
              @change="handlePreferredQualityChange($event.target.value)"
            >
              <option v-for="q in preferredQualityOptions" :key="q" :value="q">
                {{ preferredQualityLabels[q] || q }}
              </option>
            </select>
          </label>
          <small>自動、または指定解像度がない場合は自動選択になります</small>
        </section>
        </template>

        <template v-if="section === 'ambient'">
        <!-- アンビエントライト -->
        <section v-if="!musicEdition" class="settings-section">
          <h3><button type="button" @click="handleAmbientHeadingTap" style="appearance:none;border:0;background:transparent;padding:0;color:inherit;font:inherit;cursor:pointer;touch-action:manipulation">アンビエントライト</button></h3>
          <label>
            <input
              type="checkbox"
              :checked="ambientLightEnabled"
              @change="handleAmbientLightChange($event.target.checked)"
            />
            アンビエントライトを有効にする
          </label>
          <small class="ambient-light-help">
            動画の色をプレーヤーの周囲に広げます。タイプ２は再生映像に連動します。通常（タイプ１／YouTube Education）は初期状態でオフです。動画内の再生設定でオンにするたびに「このタブ」の共有許可が必要です。ここでオフにすると共有も終了します。
          </small>
        </section>
        </template>

        <template v-if="section === 'autoplay'">
        <!-- 自動再生設定 -->
        <section class="settings-section">
          <h3>自動再生</h3>
          <div class="autoplay-setting-group">
            <h4>自動再生モード</h4>
            <label>
              <input
                type="checkbox"
                :checked="autoplayEnabled"
                @change="handleAutoplayChange($event.target.checked)"
              />
              自動再生を有効にする
            </label>
            <small>{{ musicEdition ? "対応する再生方式で動画の再生開始を自動化します" : "動画の再生開始と、終了後の次の動画への移動を自動化します" }}</small>
          </div>

          <div v-if="!musicEdition" class="autoplay-setting-group">
            <h4>自動再生フィルタ</h4>
            <label>
              <input
                type="checkbox"
                :checked="shortVideoFilterEnabled"
                @change="handleFilterEnabledChange($event.target.checked)"
              />
              指定時間以下の動画のみ自動再生
            </label>
            <div v-if="shortVideoFilterEnabled" class="filter-time">
              <label>
                制限時間（分）:
                <input
                  type="number"
                  :value="shortVideoFilterMinutes"
                  @change="handleFilterMinutesChange(+$event.target.value)"
                  min="1"
                  max="120"
                  step="1"
                /> </label
              ><br />
              <small
                >{{
                  shortVideoFilterMinutes
                }}分以下の動画のみが自動再生対象になります</small
              >
            </div>
          </div>
        </section>
        </template>

        <template v-if="section === 'display'">
        <section class="settings-section">
          <h3>表示設定</h3>
          <div class="kazu-design-choices" role="radiogroup" aria-label="デザイン">
 <label><input type="radio" name="kazu-design" :checked="designMode === 'liquid-glass'" @change="handleDesignModeChange('liquid-glass')" /> リキッドグラス</label>
 <label><input type="radio" name="kazu-design" :checked="designMode === 'youtube'" @change="handleDesignModeChange('youtube')" /> YouTubeデザイン</label>
</div>
          <small>デザインだけを切り替えます。再生設定などは変わりません。</small>
        </section>
        </template>

        <template v-if="section === 'other'">
        <!-- その他 -->
        <section class="settings-section">
          <h3>その他</h3>
          <label>
            <input
              type="checkbox"
              :checked="disableTimeouts"
              @change="handleDisableTimeoutsChange($event.target.checked)"
            />
            タイムアウトを無効化
          </label>
        </section>
        </template>
        </template>
      </div>

      <!-- フッター -->
      <div class="settings-modal-footer">
        <!--
        <button type="button" class="cancel-button" @click="closeSettings">キャンセル</button>
        -->
      </div>
    </div>

  </div>
  </Transition>
</template>

<script setup>
import { useRouter } from "vue-router";
import { isStandaloneMusicEdition } from "@/utils/musicEdition.js";
const musicEdition=isStandaloneMusicEdition();
const settingsSectionOrder = musicEdition
  ? ["playback","display","autoplay","proxy","other"]
  : ["diagnostics","proxy","playback","mp4Quality","shorts","type2Quality","ambient","autoplay","display","other"];
import { createAmbientTapCounter, enterShortsFromSettings } from "@/router/shortsEntry.js";
import { kazuGetDesign, kazuSetDesign, kazuIsYouTubeDesign } from "@/services/storage/designManager.js";
import { kazuDiagnosticsConfigured, kazuDiagnosticsEnabled, kazuSetDiagnosticsEnabled, kazuTestDiagnostics } from "@/services/diagnostics/errorReporter.js";
import {
  ref,
  onMounted,
  onBeforeUnmount,
  inject,
  watch,
  computed,
  useId,
} from "vue";
import {
  loadDefaultPlayback,
  saveDefaultPlayback,
  loadAutoplay,
  saveAutoplay,
  loadAmbientLight,
  saveAmbientLight,
  AMBIENT_LIGHT_SETTING_EVENT,
  AMBIENT_LIGHT_STORAGE_KEY,
  loadShortVideoFilter,
  saveShortVideoFilter,
  loadDisplayMode,
  computeIsDarkFromMode,
  loadDisableTimeouts,
  saveDisableTimeouts,
  loadPreferredQuality,
  savePreferredQuality,
} from "@/services/storage/settingsManager.js";
import { loadMp4Quality, saveMp4Quality } from "@/services/storage/mp4Quality.js";
import { loadShortsMinimumViews, saveShortsMinimumViews } from "@/services/storage/shortsMinimumViews.js";
import {
  KAZU_DEFAULT_PROXY_URL,
  KAZU_JSONP_PROXY_URL,
  ensureRequestProxyHealth,
  loadRequestProxy,
  loadRequestProxyHealth,
  loadRequestProxyJsonp,
  normalizeRequestProxyUrl,
  REQUEST_PROXY_CONFIG_EVENT,
  REQUEST_PROXY_HEALTH_EVENT,
  requestProxyTransport,
  saveRequestProxy,
  saveRequestProxyJsonp,
} from "@/services/network/requestProxy.js";

// 設定モーダルの状態
const settingsModal = inject("settingsModal", {});
const settingsRouter=useRouter();
const ambientTapCounter=createAmbientTapCounter();
function handleAmbientHeadingTap(){
  if(!modalIsOpen.value||!ambientTapCounter.tap())return;
  closeSettings();
  void enterShortsFromSettings(settingsRouter).catch(()=>{});
}
const settingsViewId = useId();
const requestProxyInputId = `${settingsViewId}-request-proxy-url`;
const requestProxyHelpId = `${settingsViewId}-request-proxy-help`;
const requestProxyErrorId = `${settingsViewId}-request-proxy-error`;
const requestProxyStatusTooltipId = `${settingsViewId}-request-proxy-status-tooltip`;
const requestProxySuccessDescription =
  "プロキシを経由して、正しくしあtubeサーバーに接続ができ有効なレスポンスが返って来ました来ました";

// Settings state
const defaultPlaybackMode = ref(loadDefaultPlayback());
const autoplayEnabled = ref(true);
const ambientLightEnabled = ref(true);
const shortVideoFilterEnabled = ref(false);
const shortVideoFilterMinutes = ref(4);
const displayMode = ref("device");
const designMode = ref(kazuGetDesign());
function handleDesignModeChange(value) { designMode.value = kazuSetDesign(value); }
const disableTimeouts = ref(true);
const preferredQuality = ref("auto");
const mp4Quality = ref(loadMp4Quality());
function handleMp4QualityChange(value) { mp4Quality.value = saveMp4Quality(value); }
const shortsMinimumViews = ref(loadShortsMinimumViews());
function handleShortsMinimumViewsChange(event) {
  shortsMinimumViews.value = saveShortsMinimumViews(Number(event.target.value)*10000);
  event.target.value=String(shortsMinimumViews.value/10000);
}
const requestProxyUrl = ref("");
const requestProxyJsonpEnabled = ref(false);
const requestProxyCheckStatus = ref("idle");
let checkedRequestProxyUrl = "";
let checkedRequestProxyTransport = "fetch";
let requestProxyCheckSequence = 0;
const preferredQualityOptions = [
  "auto",
  "2160p",
  "1440p",
  "1080p",
  "720p",
  "480p",
  "360p",
  "240p",
  "144p",
  "audio",
];
const preferredQualityLabels = {
  auto: "自動",
  audio: "音声のみ",
};

// Backup state (for cancel functionality)
const backupState = ref({});

// localStorage キー
const STORAGE_KEY = "youtube_settings";

onMounted(() => {
  loadSettings();
  if (typeof window !== "undefined") {
    window.addEventListener(REQUEST_PROXY_HEALTH_EVENT, handleRequestProxyHealthEvent);
    window.addEventListener(REQUEST_PROXY_CONFIG_EVENT, handleRequestProxyConfigEvent);
    window.addEventListener(AMBIENT_LIGHT_SETTING_EVENT, handleAmbientLightSettingEvent);
    window.addEventListener('kazu-playback-mode-changed',syncPlaybackSetting);
    window.addEventListener("storage", handleAmbientLightStorageEvent);
  }
  restoreRequestProxyCheck();
  // apply current display mode to document
  try {
    applyDisplayMode(displayMode.value);
  } catch (e) {}
  saveBackup();

  // 設定をlocalStorageに保存するwatcher
  watch(
    [
      defaultPlaybackMode,
      autoplayEnabled,
      ambientLightEnabled,
      shortVideoFilterEnabled,
      shortVideoFilterMinutes,
      displayMode,
      disableTimeouts,
      preferredQuality,
    ],
    () => {
      saveToLocalStorage();
    },
    { deep: true }
  );
});

// computed boolean for template v-if — explicitly unwrap the ref value
const modalIsOpen = computed(() => {
  try {
    if (
      settingsModal &&
      settingsModal.isOpen &&
      typeof settingsModal.isOpen.value !== "undefined"
    ) {
      return !!settingsModal.isOpen.value;
    }
    // Fallback to localStorage if injected ref is missing
    const stored = localStorage.getItem("settingsModalOpen");
    return stored === "true";
  } catch (e) {
    return false;
  }
});

const requestProxyUrlError = computed(() => {
  if (!requestProxyUrl.value.trim()) return "";
  try {
    normalizeRequestProxyUrl(requestProxyUrl.value);
    return "";
  } catch {
    return "http:// または https:// で始まり、認証情報・クエリ・ハッシュを含まないURLを入力してください。この値はまだ適用されていません。";
  }
});

// モーダルを開いた時点の状態をバックアップ
watch(modalIsOpen, (open) => {
  ambientTapCounter.reset();
  if (open) {
    defaultPlaybackMode.value = loadDefaultPlayback();
    designMode.value = kazuGetDesign();
    shortsMinimumViews.value = loadShortsMinimumViews();
    autoplayEnabled.value = loadAutoplay();
    ambientLightEnabled.value = loadAmbientLight();
    const savedProxyUrl = loadRequestProxy().url;
    requestProxyJsonpEnabled.value = loadRequestProxyJsonp();
    requestProxyUrl.value = savedProxyUrl;
    restoreRequestProxyCheck(savedProxyUrl);
    saveBackup();
  }
});

// Watch displayMode so changes from elsewhere also apply immediately
watch(displayMode, (v) => {
  try {
    applyDisplayMode(v);
  } catch (e) {}
});

const loadSettings = () => {
  requestProxyUrl.value = loadRequestProxy().url;
  requestProxyJsonpEnabled.value = loadRequestProxyJsonp();
  autoplayEnabled.value = loadAutoplay();
  ambientLightEnabled.value = loadAmbientLight();

  // First try to load from localStorage
  try {
    const savedSettings = loadFromLocalStorage();
    if (savedSettings) {
      defaultPlaybackMode.value = loadDefaultPlayback();
      shortVideoFilterEnabled.value =
        savedSettings.shortVideoFilterEnabled || false;
      shortVideoFilterMinutes.value =
        savedSettings.shortVideoFilterMinutes || 4;
      saveShortVideoFilter(
        shortVideoFilterEnabled.value,
        shortVideoFilterMinutes.value,
      );
      displayMode.value = savedSettings.displayMode || "device";
      preferredQuality.value = savedSettings.preferredQuality || "auto";
      return;
    }
  } catch (e) {}

  // Load default playback mode
  defaultPlaybackMode.value = loadDefaultPlayback();

  // Load short video filter
  const filter = loadShortVideoFilter();
  shortVideoFilterEnabled.value = filter.enabled;
  shortVideoFilterMinutes.value = filter.minutes;

  // Load display mode (device/light/dark)
  try {
    displayMode.value = loadDisplayMode();
  } catch (e) {
    displayMode.value = "device";
  }
  // Load preferred quality
  try {
    preferredQuality.value = loadPreferredQuality();
  } catch (e) {
    preferredQuality.value = "auto";
  }

  // タイムアウト無効化設定を読み込み
  try {
    disableTimeouts.value = loadDisableTimeouts();
  } catch (e) {
    disableTimeouts.value = true;
  }
};

const saveBackup = () => {
  backupState.value = {
    defaultPlaybackMode: defaultPlaybackMode.value,
    autoplayEnabled: autoplayEnabled.value,
    ambientLightEnabled: ambientLightEnabled.value,
    shortVideoFilterEnabled: shortVideoFilterEnabled.value,
    shortVideoFilterMinutes: shortVideoFilterMinutes.value,
    displayMode: displayMode.value,
    preferredQuality: preferredQuality.value,
    requestProxyUrl: requestProxyUrl.value,
    requestProxyJsonpEnabled: requestProxyJsonpEnabled.value,
  };
};

const closeSettings = () => {
  ambientTapCounter.reset();
  // 変更は watcher で保存済み
  if (settingsModal?.closeSettingsModal) {
    settingsModal.closeSettingsModal();
  }
};

// Event handlers
function syncPlaybackSetting(event){
  const mode=event?.detail?.mode;
  defaultPlaybackMode.value=['1','2','3','mp4'].includes(mode)?mode:loadDefaultPlayback();
  requestProxyUrl.value = loadRequestProxy().url;
  requestProxyJsonpEnabled.value = loadRequestProxyJsonp();
  restoreRequestProxyCheck();
}
const handlePlaybackModeChange = (newMode) => {
  defaultPlaybackMode.value = newMode;
  saveDefaultPlayback(newMode);
  if (requestProxyUrl.value !== loadRequestProxy().url || requestProxyJsonpEnabled.value !== loadRequestProxyJsonp()) syncPlaybackSetting();
};

const handleAutoplayChange = (enabled) => {
  autoplayEnabled.value = !!enabled;
  saveAutoplay(autoplayEnabled.value);
};

const handleAmbientLightChange = (enabled) => {
  ambientLightEnabled.value = !!enabled;
  saveAmbientLight(ambientLightEnabled.value);
};

const handleAmbientLightSettingEvent = (event) => {
  ambientLightEnabled.value = typeof event?.detail?.enabled === "boolean"
    ? event.detail.enabled
    : loadAmbientLight();
};

const handleAmbientLightStorageEvent = (event) => {
  if (event.key === AMBIENT_LIGHT_STORAGE_KEY || event.key === null) {
    ambientLightEnabled.value = loadAmbientLight();
  }
};

const handleFilterEnabledChange = (enabled) => {
  shortVideoFilterEnabled.value = enabled;
  saveShortVideoFilter(enabled, shortVideoFilterMinutes.value);
};

const handleFilterMinutesChange = (minutes) => {
  shortVideoFilterMinutes.value = minutes;
  saveShortVideoFilter(shortVideoFilterEnabled.value, minutes);
};

const handlePreferredQualityChange = (quality) => {
  preferredQuality.value = quality;
  try {
    savePreferredQuality(quality);
  } catch (e) {}
};

const applyDisplayMode = (mode) => {
  if (kazuIsYouTubeDesign()) return;
  try {
    const isDark = computeIsDarkFromMode(mode);
    if (isDark) document.documentElement.classList.add("dark-mode");
    else document.documentElement.classList.remove("dark-mode");
    // do NOT set darkMode here to avoid legacy key conflicts
    // displayMode is the source of truth, darkMode is only for legacy compatibility
  } catch (e) {}
};

const handleDisableTimeoutsChange = (enabled) => {
  disableTimeouts.value = !!enabled;
  try {
    saveDisableTimeouts(!!enabled);
  } catch (e) {}
};

const handleRequestProxyUrlChange = (url) => {
  if (loadDefaultPlayback() === "mp4") return;
  requestProxyUrl.value = url;
  try {
    const normalizedProxyUrl = saveRequestProxy(url);
    if (
      normalizedProxyUrl !== checkedRequestProxyUrl ||
      currentRequestProxyTransport() !== checkedRequestProxyTransport
    ) {
      resetRequestProxyCheck();
    }
  } catch {
    // Keep showing the draft, but continue using the last valid saved URL.
    resetRequestProxyCheck();
  }
};

const resetRequestProxyCheck = () => {
  requestProxyCheckSequence += 1;
  checkedRequestProxyUrl = "";
  checkedRequestProxyTransport = "fetch";
  requestProxyCheckStatus.value = "idle";
};

const currentRequestProxyTransport = () => requestProxyTransport(
  requestProxyJsonpEnabled.value,
);

const currentDraftRequestProxyUrl = () => {
  try {
    return normalizeRequestProxyUrl(requestProxyUrl.value);
  } catch {
    return null;
  }
};

const applyRequestProxyHealthState = (state) => {
  if (!state || !["checking", "success", "error"].includes(state.status)) return false;
  if (
    state.url !== loadRequestProxy().url ||
    state.url !== currentDraftRequestProxyUrl() ||
    state.transport !== currentRequestProxyTransport()
  ) {
    return false;
  }
  checkedRequestProxyUrl = state.url;
  checkedRequestProxyTransport = state.transport;
  requestProxyCheckStatus.value = state.status;
  return true;
};

const handleRequestProxyHealthEvent = (event) => {
  applyRequestProxyHealthState(event?.detail);
};

const handleRequestProxyConfigEvent = () => {
  const savedJsonpEnabled = loadRequestProxyJsonp();
  if (savedJsonpEnabled === requestProxyJsonpEnabled.value) return;
  requestProxyJsonpEnabled.value = savedJsonpEnabled;
  restoreRequestProxyCheck();
};

const runRequestProxyCheck = async (
  proxyUrl,
  reason = "settings",
  { force = false } = {},
) => {
  resetRequestProxyCheck();
  const transport = currentRequestProxyTransport();
  checkedRequestProxyUrl = proxyUrl;
  checkedRequestProxyTransport = transport;
  requestProxyCheckStatus.value = "checking";

  const sequence = requestProxyCheckSequence;

  try {
    const state = await ensureRequestProxyHealth(proxyUrl, {
      reason,
      transport,
      force,
    });
    if (sequence !== requestProxyCheckSequence) return;
    applyRequestProxyHealthState(state);
  } catch {
    if (sequence !== requestProxyCheckSequence) return;
    requestProxyCheckStatus.value = "error";
  }
};

const restoreRequestProxyCheck = (proxyUrl = loadRequestProxy().url) => {
  resetRequestProxyCheck();
  if (!proxyUrl) return;

  const transport = currentRequestProxyTransport();
  const cached = loadRequestProxyHealth(proxyUrl, { transport });
  if (cached) {
    applyRequestProxyHealthState(cached);
    return;
  }
  runRequestProxyCheck(proxyUrl, "restore");
};

const handleRequestProxyJsonpToggle = () => {
  if (loadDefaultPlayback() === "mp4") return;
  requestProxyJsonpEnabled.value = !requestProxyJsonpEnabled.value;
  requestProxyUrl.value = saveRequestProxy(
    requestProxyJsonpEnabled.value
      ? KAZU_JSONP_PROXY_URL
      : KAZU_DEFAULT_PROXY_URL,
  );
  saveRequestProxyJsonp(requestProxyJsonpEnabled.value);
  restoreRequestProxyCheck();
};

const handleRequestProxyRetry = () => {
  const proxyUrl = currentDraftRequestProxyUrl();
  if (!proxyUrl || proxyUrl !== loadRequestProxy().url) {
    resetRequestProxyCheck();
    return;
  }
  runRequestProxyCheck(proxyUrl, "manual-retry", { force: true });
};

const handleRequestProxyUrlCommit = (url) => {
  if (loadDefaultPlayback() === "mp4") return;
  requestProxyUrl.value = url;
  let normalizedProxyUrl;
  try {
    normalizedProxyUrl = saveRequestProxy(url);
  } catch {
    resetRequestProxyCheck();
    return;
  }

  if (!normalizedProxyUrl) {
    resetRequestProxyCheck();
    return;
  }

  runRequestProxyCheck(normalizedProxyUrl, "settings");
};

onBeforeUnmount(() => {
  resetRequestProxyCheck();
  if (typeof window !== "undefined") {
    window.removeEventListener(REQUEST_PROXY_HEALTH_EVENT, handleRequestProxyHealthEvent);
    window.removeEventListener(REQUEST_PROXY_CONFIG_EVENT, handleRequestProxyConfigEvent);
    window.removeEventListener(AMBIENT_LIGHT_SETTING_EVENT, handleAmbientLightSettingEvent);
    window.removeEventListener('kazu-playback-mode-changed',syncPlaybackSetting);
    window.removeEventListener("storage", handleAmbientLightStorageEvent);
  }
});

// localStorage関連の関数
const saveToLocalStorage = () => {
  try {
    const settingsData = {
      defaultPlaybackMode: defaultPlaybackMode.value,
      autoplayEnabled: autoplayEnabled.value,
      ambientLightEnabled: ambientLightEnabled.value,
      shortVideoFilterEnabled: shortVideoFilterEnabled.value,
      shortVideoFilterMinutes: shortVideoFilterMinutes.value,
      disableTimeouts: disableTimeouts.value,
      displayMode: displayMode.value,
      preferredQuality: preferredQuality.value,
      timestamp: Date.now(),
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(settingsData));
  } catch (e) {}
};

const loadFromLocalStorage = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const data = JSON.parse(stored);
      if (typeof data.disableTimeouts !== "undefined")
        disableTimeouts.value = !!data.disableTimeouts;
      return data;
    }
  } catch (e) {}
  return null;
};

const clearLocalStorage = () => {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (e) {}
};
</script>

<style scoped>
.settings-wrapper {
  /* 廃止 */
}

.settings-modal-overlay {
  position: fixed;
  top: 52px;
  left: var(--sidebar-offset, 250px);
  right: 0;
  bottom: 0;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 9998;
  animation: fadeIn 0.3s ease;
  pointer-events: auto;
}

@keyframes fadeIn {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}

.settings-modal {
  position: fixed;
  top: 52px;
  left: var(
    --sidebar-offset,
    250px
  ); /* CSS variable を使ってサイドバー幅に追従 */
  bottom: 0;
  width: 380px;
  max-width: none;
  background-color: var(--bg-primary);
  border-right: 1px solid var(--border-color);
  z-index: 9999;
  display: flex;
  flex-direction: column;
  animation: slideInLeft 0.3s ease;
  transition: background-color 0.3s ease, border-color 0.3s ease;
  box-shadow: 2px 0 10px rgba(0, 0, 0, 0.1);
}

@keyframes slideInLeft {
  from {
    transform: translateX(-100%);
  }
  to {
    transform: translateX(0);
  }
}

.settings-modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 20px;
  border-bottom: 1px solid var(--border-color);
}

.settings-modal-header h2 {
  margin: 0;
  font-size: 1.3rem;
  color: var(--text-primary);
}

.close-button {
  background: none;
  border: none;
  font-size: 24px;
  cursor: pointer;
  color: var(--text-primary);
  padding: 0;
  width: 32px;
  height: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.2s ease;
  border-radius: 4px;
}

.close-button:hover {
  background-color: var(--hover-bg);
}

.settings-modal-content {
  flex: 1;
  overflow-y: auto;
  padding: 16px 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
}

.settings-section {
  background-color: var(--bg-secondary);
  border: 1px solid var(--border-color);
  padding: 16px;
  border-radius: 8px;
  transition: background-color 0.3s ease, border-color 0.3s ease;
}

.settings-section h3 {
  margin: 0 0 12px 0;
  font-size: 1rem;
  color: var(--text-primary);
}

.autoplay-setting-group {
  display: grid;
  gap: 6px;
}

.autoplay-setting-group + .autoplay-setting-group {
  margin-top: 14px;
  padding-top: 14px;
  border-top: 1px solid var(--border-color);
}

.autoplay-setting-group h4 {
  margin: 0;
  color: var(--text-primary);
  font-size: 0.9rem;
}

.autoplay-setting-group > small {
  color: var(--text-secondary);
  line-height: 1.45;
}

.ambient-light-help {
  display: block;
  color: var(--text-secondary);
  line-height: 1.45;
}

.settings-section input.proxy-url-input {
  box-sizing: border-box;
  width: 100%;
  margin-top: 6px;
  margin-right: 0;
  padding: 8px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  background: var(--bg-primary);
  color: var(--text-primary);
  cursor: text;
}

.settings-section input.proxy-url-input[aria-invalid="true"] {
  border-color: var(--danger);
}

.setting-error {
  display: block;
  margin-top: 8px;
  color: var(--danger);
}

.proxy-jsonp-toggle {
  box-sizing: border-box;
  display: inline-flex;
  align-items: center;
  justify-content: flex-start;
  gap: 5px;
  width: fit-content;
  max-width: 100%;
  margin-top: 8px;
  padding: 3px 6px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  color: var(--text-secondary);
  background: transparent;
  font: inherit;
  font-size: 0.78rem;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s ease, border-color 0.2s ease,
    color 0.2s ease;
}

.proxy-jsonp-toggle:hover {
  color: var(--text-primary);
  background: var(--hover-bg);
}

.proxy-jsonp-toggle:focus-visible {
  outline: 2px solid var(--accent-color);
  outline-offset: 2px;
}

.proxy-jsonp-toggle.is-active {
  color: #17652b;
  border-color: #17652b;
  background: transparent;
}

.proxy-jsonp-indicator {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 14px;
  height: 14px;
  border: 1px solid currentColor;
  border-radius: 3px;
  font-size: 9px;
  line-height: 1;
}

.proxy-jsonp-help {
  display: block;
  margin-top: 4px;
  color: var(--text-secondary);
  font-size: 0.75rem;
  line-height: 1.45;
}

.proxy-check-status {
  position: relative;
  box-sizing: border-box;
  display: flex;
  align-items: center;
  gap: 8px;
  width: fit-content;
  max-width: 100%;
  margin-top: 10px;
  padding: 9px 12px;
  border: 1px solid transparent;
  border-radius: 8px;
  font-size: 0.85rem;
  line-height: 1.35;
}

.proxy-check-status-checking {
  color: var(--text-primary);
  background: var(--bg-primary);
  border-color: var(--border-color);
}

.proxy-check-status-success {
  color: #17652b;
  background: rgba(42, 138, 42, 0.12);
  border-color: #17652b;
  cursor: help;
}

.proxy-check-status-success:focus-visible {
  outline: 2px solid #17652b;
  outline-offset: 2px;
}

.proxy-check-status-error {
  color: var(--danger);
  background: rgba(204, 0, 0, 0.08);
  border-color: var(--danger);
}

.proxy-check-retry {
  flex: 0 0 auto;
  margin-left: 2px;
  padding: 3px 7px;
  border: 1px solid currentColor;
  border-radius: 4px;
  color: inherit;
  background: transparent;
  font: inherit;
  font-size: 0.76rem;
  font-weight: 600;
  line-height: 1.25;
  cursor: pointer;
}

.proxy-check-retry:hover {
  background: rgba(204, 0, 0, 0.08);
}

.proxy-check-retry:focus-visible {
  outline: 2px solid currentColor;
  outline-offset: 2px;
}

.proxy-check-icon {
  display: inline-flex;
  flex: 0 0 auto;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  color: var(--on-accent);
  background: #17652b;
  font-size: 0;
}

.proxy-check-icon::after {
  color: var(--on-accent);
  font-size: 12px;
  font-weight: 800;
  content: "✓";
}

.proxy-check-status-error .proxy-check-icon::after {
  content: "!";
}

.proxy-check-status-error .proxy-check-icon {
  background: var(--danger);
}

.proxy-check-spinner {
  box-sizing: border-box;
  width: 19px;
  height: 19px;
  border: 2px solid var(--border-color);
  border-top-color: var(--accent-color);
  border-radius: 50%;
  animation: proxyCheckSpin 0.8s linear infinite;
}

.proxy-check-info {
  flex: 0 0 auto;
  margin-left: 2px;
  font-size: 0.95rem;
  opacity: 0.85;
}

.proxy-check-tooltip {
  position: absolute;
  bottom: calc(100% + 8px);
  left: 0;
  z-index: 20;
  box-sizing: border-box;
  width: min(290px, calc(100vw - 56px));
  padding: 10px 12px;
  border-radius: 6px;
  color: #fff;
  background: var(--ui-dark);
  box-shadow: 0 4px 14px rgba(0, 0, 0, 0.3);
  font-size: 0.78rem;
  font-weight: 400;
  line-height: 1.55;
  text-align: left;
  opacity: 0;
  visibility: hidden;
  transform: translateY(4px);
  transition: opacity 0.15s ease, transform 0.15s ease, visibility 0.15s ease;
  pointer-events: none;
}

.proxy-check-status-success:hover .proxy-check-tooltip,
.proxy-check-status-success:focus .proxy-check-tooltip,
.proxy-check-status-success:focus-within .proxy-check-tooltip {
  opacity: 1;
  visibility: visible;
  transform: translateY(0);
}

.proxy-url-help {
  display: block;
}

.proxy-default-button {
  padding: 6px 10px;
  border: 1px solid var(--accent-color);
  border-radius: 4px;
  color: var(--accent-color);
  background: transparent;
  font: inherit;
  font-size: 0.82rem;
  font-weight: 600;
  cursor: pointer;
}

.proxy-default-button:hover {
  background: var(--hover-bg);
}

.proxy-default-button:focus-visible {
  outline: 2px solid var(--accent-color);
  outline-offset: 2px;
}

:global(html.dark-mode) .proxy-check-status-success {
  color: #91e59e;
  background: rgba(77, 180, 92, 0.14);
  border-color: #91e59e;
}

:global(html.dark-mode) .proxy-jsonp-toggle.is-active {
  color: #91e59e;
  border-color: #91e59e;
  background: transparent;
}

:global(html.dark-mode) .proxy-check-status-success:focus-visible {
  outline-color: #91e59e;
}

:global(html.dark-mode) .proxy-check-status-error {
  color: var(--danger-weak);
  background: rgba(255, 102, 102, 0.12);
  border-color: var(--danger-weak);
}

@keyframes proxyCheckSpin {
  to {
    transform: rotate(360deg);
  }
}

@media (prefers-reduced-motion: reduce) {
  .proxy-check-spinner {
    animation: none;
  }

  .proxy-check-tooltip {
    transition: none;
  }
}

:global(html.dark-mode) .setting-error {
  color: var(--danger-weak);
}

.mode-group label,
.settings-section label {
  display: block;
  margin-bottom: 8px;
  font-size: 0.9rem;
  color: var(--text-primary);
  cursor: pointer;
  user-select: none;
}

.mode-group label input,
.settings-section label input {
  margin-right: 8px;
  accent-color: var(--accent-color);
  cursor: pointer;
}

.filter-time {
  margin-top: 12px;
  padding: 12px;
  background-color: var(--bg-primary);
  border-radius: 4px;
  border-left: 3px solid var(--accent-color);
}

.filter-time label {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 8px;
}

.filter-time input[type="number"] {
  width: 80px;
  padding: 6px;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  background-color: var(--bg-primary);
  color: var(--text-primary);
}

.filter-time small {
  color: var(--text-secondary);
  font-size: 0.8rem;
}

.custom-list {
  max-height: 200px;
  overflow-y: auto;
  padding: 0;
  margin: 0 0 12px 0;
  list-style: none;
}

.custom-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px;
  margin-bottom: 4px;
  background-color: var(--bg-primary);
  border-radius: 4px;
  border: 1px solid var(--border-color);
  font-size: 0.85rem;
}

.endpoint-text {
  word-break: break-all;
  margin-right: 8px;
  flex: 1;
  color: var(--text-primary);
}

.remove-btn {
  background: var(--danger-weak);
  border: none;
  color: var(--danger-text);
  padding: 4px 8px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.8rem;
  white-space: nowrap;
  transition: opacity 0.2s ease;
}

.remove-btn:hover {
  opacity: 0.8;
}

.add-row {
  display: flex;
  gap: 8px;
}

.add-row input[type="text"] {
  flex: 1;
  padding: 8px;
  font-size: 0.85rem;
  border: 1px solid var(--border-color);
  border-radius: 4px;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  transition: background-color 0.3s ease, color 0.3s ease,
    border-color 0.3s ease;
}

.add-row input[type="text"]:focus {
  outline: none;
  border-color: var(--accent-color);
}

.add-row button {
  padding: 8px 12px;
  cursor: pointer;
  background-color: var(--accent-color);
  color: var(--on-accent);
  border: none;
  border-radius: 4px;
  font-weight: 500;
  font-size: 0.85rem;
  white-space: nowrap;
  transition: opacity 0.2s ease;
}

.add-row button:hover {
  opacity: 0.8;
}

.settings-modal-footer {
  display: flex;
  justify-content: flex-end;
  gap: 8px;
  padding: 16px 20px;
  border-top: 1px solid var(--border-color);
  background-color: var(--bg-secondary);
}

.cancel-button {
  padding: 8px 16px;
  cursor: pointer;
  background-color: var(--bg-primary);
  color: var(--text-primary);
  border: 1px solid var(--border-color);
  border-radius: 4px;
  font-weight: 500;
  transition: background-color 0.2s ease;
}

.cancel-button:hover {
  background-color: var(--hover-bg);
}

@media (max-width: 768px) {
  .settings-modal {
    left: 0;
    width: 100%;
  }
}

@media (max-width: 1314px) and (min-width: 790px) {
  .settings-modal {
    left: var(--sidebar-offset, 250px);
  }
}

:deep(body.sidebar-compact) .settings-modal {
  left: 70px !important;
  width: 380px !important;
}

:deep(body.sidebar-hidden) .settings-modal {
  left: 0 !important;
  width: 367px !important;
}

/* Ensure fallback CSS variable exists on body for non-JS environments */
:deep(html) {
  --sidebar-offset: 250px;
}

@media (max-width: 789px) {
  .settings-modal {
    top: 64px;
    left: 0 !important;
    width: 100% !important;
    max-width: 100vw;
    box-sizing: border-box;
    padding-bottom: env(safe-area-inset-bottom, 0px);
  }
  .settings-modal-content { min-height: 0; }
  .settings-modal input, .settings-modal select, .settings-modal textarea { min-width: 0; font-size: 16px; }
  .settings-modal button { min-height: 44px; }
}

</style>
