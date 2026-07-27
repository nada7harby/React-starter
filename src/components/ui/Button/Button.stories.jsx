import { Button } from './Button';
import { Download } from 'lucide-react';

export default {
  title: 'UI/Button',
  component: Button,
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'danger', 'link'],
    },
    size: { control: 'select', options: ['sm', 'md', 'lg'] },
  },
  args: { children: 'Button label', variant: 'primary', size: 'md' },
};

export const Default = {};

export const Variants = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
      {['primary', 'secondary', 'outline', 'ghost', 'danger', 'link'].map((variant) => (
        <Button key={variant} {...args} variant={variant}>
          {variant}
        </Button>
      ))}
    </div>
  ),
};

export const Sizes = {
  render: (args) => (
    <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
      {['sm', 'md', 'lg'].map((size) => (
        <Button key={size} {...args} size={size}>
          {size}
        </Button>
      ))}
    </div>
  ),
};

export const WithIcon = {
  args: { startIcon: <Download size={16} />, children: 'Download' },
};

export const Loading = {
  args: { loading: true, children: 'Saving' },
};

export const Disabled = {
  args: { disabled: true, children: 'Disabled' },
};
