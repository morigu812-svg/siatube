import { onBeforeUnmount, provide, ref } from "vue";

export function useSettingsModal() {
  const isOpen = ref(false);
  const hasOpened = ref(false);
  // Dialog visibility belongs to this tab only; never synchronize via localStorage.
  function apply(value) {
    if (value) hasOpened.value = true;
    isOpen.value = value;
    try { document.body.classList.toggle("settings-modal-open", value); } catch {}
  }
  function openSettingsModal() { apply(true); }
  function closeSettingsModal() { apply(false); }
  onBeforeUnmount(() => {
    try { document.body.classList.remove("settings-modal-open"); } catch {}
  });
  const settingsModal = { isOpen, hasOpened, openSettingsModal, closeSettingsModal };
  provide("settingsModal", settingsModal);
  return settingsModal;
}
