import { Checkbox } from './Checkbox';

export default {
  title: 'UI/Checkbox',
  component: Checkbox,
  args: { label: 'Accept terms and conditions' },
};

export const Default = {};
export const Checked = { args: { defaultChecked: true } };
export const Indeterminate = { args: { indeterminate: true } };
export const Disabled = { args: { disabled: true } };
