import { Input } from './Input';

export default {
  title: 'UI/Input',
  component: Input,
  args: { label: 'Full name', placeholder: 'Jane Doe' },
};

export const Default = {};

export const Required = { args: { required: true } };

export const WithHelperText = { args: { helperText: 'This will be visible on your profile.' } };

export const WithError = { args: { error: 'This field is required.' } };

export const Disabled = { args: { disabled: true, value: 'Jane Doe' } };

export const Sizes = {
  render: (args) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 320 }}>
      <Input {...args} size="sm" label="Small" />
      <Input {...args} size="md" label="Medium" />
      <Input {...args} size="lg" label="Large" />
    </div>
  ),
};
