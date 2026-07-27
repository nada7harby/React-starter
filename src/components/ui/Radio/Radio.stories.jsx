import { Radio } from './Radio';

export default {
  title: 'UI/Radio',
  component: Radio,
  args: { label: 'Monthly plan', name: 'plan' },
};

export const Default = {};
export const Checked = { args: { defaultChecked: true } };
export const Disabled = { args: { disabled: true } };
