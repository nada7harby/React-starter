import { DataTable } from './DataTable';
import { StatusBadge } from '@/components/data-display/StatusBadge';

const sampleData = Array.from({ length: 24 }).map((_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  status: ['active', 'pending', 'rejected'][i % 3],
}));

const columns = [
  { accessorKey: 'name', header: 'Name', mobileLabel: 'Name' },
  { accessorKey: 'email', header: 'Email', mobileLabel: 'Email' },
  {
    accessorKey: 'status',
    header: 'Status',
    mobileLabel: 'Status',
    cell: ({ getValue }) => <StatusBadge status={getValue()} />,
  },
];

export default {
  title: 'Data Display/DataTable',
  parameters: { layout: 'padded' },
};

export const Default = {
  render: () => <DataTable columns={columns} data={sampleData} />,
};

export const Loading = {
  render: () => <DataTable columns={columns} data={[]} loading />,
};

export const Empty = {
  render: () => <DataTable columns={columns} data={[]} />,
};

export const ErrorState = {
  render: () => <DataTable columns={columns} data={[]} error onRetry={() => {}} />,
};

export const RowSelection = {
  render: () => <DataTable columns={columns} data={sampleData} enableRowSelection />,
};

export const MobileCards = {
  parameters: { viewport: { defaultViewport: 'mobile' } },
  render: () => <DataTable columns={columns} data={sampleData} mobileView="cards" />,
};
