import { Switch } from './Switch';

export default {
  title: 'UI/Switch',
  component: Switch,
  args: { label: 'Enable notifications' },
};

export const Default = {};
export const Checked = { args: { defaultChecked: true } };
export const Disabled = { args: { disabled: true } };
