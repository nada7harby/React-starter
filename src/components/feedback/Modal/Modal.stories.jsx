import { useState } from 'react';
import { Modal } from './Modal';
import { Button } from '@/components/ui/Button';

export default {
  title: 'Feedback/Modal',
  parameters: { layout: 'centered' },
};

function ModalDemo(props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open modal</Button>
      <Modal
        {...props}
        open={open}
        onClose={() => setOpen(false)}
        footer={
          <>
            <Button variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button onClick={() => setOpen(false)}>Confirm</Button>
          </>
        }
      >
        <p>Modal body content. Press Escape or click the backdrop to close.</p>
      </Modal>
    </>
  );
}

export const Default = {
  render: () => <ModalDemo title="Modal title" description="A short supporting description." size="md" />,
};

export const Sizes = {
  render: () => (
    <div style={{ display: 'flex', gap: 12 }}>
      {['sm', 'md', 'lg', 'xl'].map((size) => (
        <ModalDemo key={size} title={`${size} modal`} size={size} />
      ))}
    </div>
  ),
};
