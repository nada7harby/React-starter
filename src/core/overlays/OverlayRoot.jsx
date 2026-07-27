import { useOverlayStore } from '@/stores/overlayStore';
import { modalRegistry } from './modalRegistry';
import { drawerRegistry } from './drawerRegistry';
import { ConfirmDialog } from '@/components/feedback/ConfirmDialog';

/* Mounted once at the app root. Renders every open modal/drawer instance
   by resolving its key against the registries, plus the confirm() dialog. */
export function OverlayRoot() {
  const modals = useOverlayStore((s) => s.modals);
  const drawers = useOverlayStore((s) => s.drawers);
  const closeModal = useOverlayStore((s) => s.closeModal);
  const closeDrawer = useOverlayStore((s) => s.closeDrawer);
  const confirmState = useOverlayStore((s) => s.confirmState);
  const resolveConfirm = useOverlayStore((s) => s.resolveConfirm);

  return (
    <>
      {modals.map(({ id, key, props }) => {
        const ModalComponent = modalRegistry[key];
        if (!ModalComponent) return null;
        return <ModalComponent key={id} open onClose={() => closeModal(id)} {...props} />;
      })}

      {drawers.map(({ id, key, props }) => {
        const DrawerComponent = drawerRegistry[key];
        if (!DrawerComponent) return null;
        return <DrawerComponent key={id} open onClose={() => closeDrawer(id)} {...props} />;
      })}

      {confirmState && (
        <ConfirmDialog
          open
          {...confirmState}
          onConfirm={() => resolveConfirm(true)}
          onCancel={() => resolveConfirm(false)}
        />
      )}
    </>
  );
}
