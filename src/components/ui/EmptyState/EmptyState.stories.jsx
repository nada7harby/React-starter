import { EmptyState } from './EmptyState';
import { Button } from '@/components/ui/Button';

export default {
  title: 'UI/States/EmptyState',
  component: EmptyState,
  args: { title: 'No items yet', description: 'Create your first item to get started.' },
};

export const Default = {};
export const WithAction = { args: { action: <Button size="sm">Create item</Button> } };
