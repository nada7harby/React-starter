import { useOverlayStore } from '@/stores/overlayStore';

/* Public API for the global overlay system.
   openModal("delete-user", { userId }) / openDrawer("edit-user", { userId })
   confirm({ title, description, confirmText, cancelText, variant }) -> Promise<boolean> */
export function useOverlay() {
  const openModal = useOverlayStore((s) => s.openModal);
  const closeModal = useOverlayStore((s) => s.closeModal);
  const openDrawer = useOverlayStore((s) => s.openDrawer);
  const closeDrawer = useOverlayStore((s) => s.closeDrawer);
  const requestConfirm = useOverlayStore((s) => s.requestConfirm);

  const confirm = (options) => requestConfirm(options).then((result) => Boolean(result));

  return { openModal, closeModal, openDrawer, closeDrawer, confirm };
}

/* Non-hook variants for calling from outside React (services, utils). */
export const overlay = {
  openModal: (key, props) => useOverlayStore.getState().openModal(key, props),
  closeModal: (id) => useOverlayStore.getState().closeModal(id),
  openDrawer: (key, props) => useOverlayStore.getState().openDrawer(key, props),
  closeDrawer: (id) => useOverlayStore.getState().closeDrawer(id),
  confirm: (options) =>
    useOverlayStore
      .getState()
      .requestConfirm(options)
      .then((result) => Boolean(result)),
};
