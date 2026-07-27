import { ErrorState } from './ErrorState';

export default {
  title: 'UI/States/ErrorState',
  component: ErrorState,
  args: { title: 'Failed to load', description: 'Please try again.', onRetry: () => {} },
};

export const Default = {};
