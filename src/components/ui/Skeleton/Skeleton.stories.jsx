import { Skeleton } from './Skeleton';

export default {
  title: 'UI/Skeleton',
  component: Skeleton,
};

export const Text = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8, width: 240 }}>
      <Skeleton variant="text" />
      <Skeleton variant="text" width="80%" />
      <Skeleton variant="text" width="60%" />
    </div>
  ),
};

export const Circle = {
  render: () => <Skeleton variant="circle" width={48} height={48} />,
};

export const Block = {
  render: () => <Skeleton width={240} height={120} />,
};
