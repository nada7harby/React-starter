import { Badge } from './Badge';

export default {
  title: 'UI/Badge',
  component: Badge,
  args: { children: 'Badge' },
};

export const Default = {};

export const Variants = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
      {['neutral', 'info', 'success', 'warning', 'danger', 'processing'].map((variant) => (
        <Badge key={variant} {...args} variant={variant}>
          {variant}
        </Badge>
      ))}
    </div>
  ),
};

export const Sizes = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
      <Badge {...args} size="sm">
        Small
      </Badge>
      <Badge {...args} size="md">
        Medium
      </Badge>
    </div>
  ),
};
