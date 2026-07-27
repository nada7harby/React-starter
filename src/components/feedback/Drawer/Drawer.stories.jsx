import { useState } from 'react';
import { Drawer } from './Drawer';
import { Button } from '@/components/ui/Button';

export default {
  title: 'Feedback/Drawer',
  parameters: { layout: 'centered' },
};

function DrawerDemo(props) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>Open drawer</Button>
      <Drawer {...props} open={open} onClose={() => setOpen(false)}>
        <p>Drawer body content. Opens from the logical side based on direction.</p>
      </Drawer>
    </>
  );
}

export const Default = {
  render: () => <DrawerDemo title="Drawer title" description="A short supporting description." />,
};

export const StartSide = {
  render: () => <DrawerDemo title="Start-side drawer" side="start" />,
};

export const FullScreenMobile = {
  render: () => <DrawerDemo title="Full-size drawer" size="full" />,
};
