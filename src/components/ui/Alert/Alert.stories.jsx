import { Alert } from './Alert';

export default {
  title: 'UI/Alert',
  component: Alert,
  args: { title: 'Heads up', children: 'This is an alert description.' },
};

export const Default = {};

export const Variants = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, maxWidth: 480 }}>
      {['info', 'success', 'warning', 'danger'].map((variant) => (
        <Alert key={variant} {...args} variant={variant} title={variant} />
      ))}
    </div>
  ),
};

export const Dismissible = { args: { onDismiss: () => {} } };
