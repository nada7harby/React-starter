import { Select } from './Select';

const options = [
  { value: 'admin', label: 'Admin' },
  { value: 'editor', label: 'Editor' },
  { value: 'viewer', label: 'Viewer' },
];

export default {
  title: 'UI/Select',
  component: Select,
  args: { label: 'Role', placeholder: 'Select a role', options },
};

export const Default = {};
export const WithError = { args: { error: 'Please select a role.' } };
export const Disabled = { args: { disabled: true } };
