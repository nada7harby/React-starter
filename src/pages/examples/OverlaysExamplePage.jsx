import { PageHeader } from '@/layouts/blocks/PageHeader';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Modal } from '@/components/feedback/Modal';
import { Drawer } from '@/components/feedback/Drawer';
import { registerModal } from '@/core/overlays/modalRegistry';
import { registerDrawer } from '@/core/overlays/drawerRegistry';
import { useOverlay } from '@/core/overlays/useOverlay';

function DemoModal({ open, onClose }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Delete user"
      description="This action cannot be undone."
      size="sm"
      footer={
        <>
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button variant="danger" onClick={onClose}>
            Delete
          </Button>
        </>
      }
    >
      <p>Registered via the global modal registry and opened with openModal(&quot;demo-delete-user&quot;).</p>
    </Modal>
  );
}

function DemoDrawer({ open, onClose }) {
  return (
    <Drawer open={open} onClose={onClose} title="Edit user" description="Update the user's details.">
      <p>Registered via the global drawer registry and opened with openDrawer(&quot;demo-edit-user&quot;).</p>
    </Drawer>
  );
}

registerModal('demo-delete-user', DemoModal);
registerDrawer('demo-edit-user', DemoDrawer);

export default function OverlaysExamplePage() {
  const { openModal, openDrawer, confirm } = useOverlay();

  const handleConfirm = async () => {
    const confirmed = await confirm({
      title: 'Discard changes?',
      description: 'Your unsaved changes will be lost.',
      confirmText: 'Discard',
      cancelText: 'Keep editing',
      variant: 'danger',
    });
    console.log('confirmed:', confirmed);
  };

  return (
    <>
      <PageHeader breadcrumb={<Breadcrumb />} title="Modals & Drawers" description="Global overlay management system." />
      <Card>
        <CardHeader>
          <CardTitle>Trigger overlays</CardTitle>
          <CardDescription>Every overlay is registry-driven, stacked, and portal-rendered.</CardDescription>
        </CardHeader>
        <CardContent style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
          <Button onClick={() => openModal('demo-delete-user')}>Open modal</Button>
          <Button variant="outline" onClick={() => openDrawer('demo-edit-user')}>
            Open drawer
          </Button>
          <Button variant="ghost" onClick={handleConfirm}>
            Async confirm
          </Button>
        </CardContent>
      </Card>
    </>
  );
}
