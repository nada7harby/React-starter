import { useMemo, useState } from 'react';
import { Pencil, Trash2 } from 'lucide-react';
import { PageHeader } from '@/layouts/blocks/PageHeader';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { DataTable, RowActions } from '@/components/data-display/DataTable';
import { StatusBadge } from '@/components/data-display/StatusBadge';
import { LtrContent } from '@/components/common/LtrContent';
import { Button } from '@/components/ui/Button';
import { Tabs, TabsList, TabsTrigger } from '@/components/ui/Tabs';
import { useOverlay } from '@/core/overlays/useOverlay';

const STATUSES = ['active', 'pending', 'rejected', 'inactive', 'processing'];

const rows = Array.from({ length: 47 }).map((_, i) => ({
  id: i + 1,
  name: `User ${i + 1}`,
  email: `user${i + 1}@example.com`,
  status: STATUSES[i % STATUSES.length],
}));

export default function TableExamplePage() {
  const [mobileView, setMobileView] = useState('scroll');
  const { confirm } = useOverlay();

  const columns = useMemo(
    () => [
      { accessorKey: 'name', header: 'Name', mobileLabel: 'Name' },
      {
        accessorKey: 'email',
        header: 'Email',
        mobileLabel: 'Email',
        cell: ({ getValue }) => <LtrContent>{getValue()}</LtrContent>,
      },
      {
        accessorKey: 'status',
        header: 'Status',
        mobileLabel: 'Status',
        cell: ({ getValue }) => <StatusBadge status={getValue()} />,
      },
    ],
    [],
  );

  const handleDelete = async (row) => {
    const confirmed = await confirm({
      title: `Delete ${row.name}?`,
      description: 'This action cannot be undone.',
      confirmText: 'Delete',
      variant: 'danger',
    });
    if (confirmed) console.log('deleted', row.id);
  };

  return (
    <>
      <PageHeader breadcrumb={<Breadcrumb />} title="Data table" description="TanStack Table logic with a fully custom design." />

      <div style={{ marginBottom: 'var(--space-4)' }}>
        <Tabs value={mobileView} onValueChange={setMobileView}>
          <TabsList>
            <TabsTrigger value="scroll">Mobile: scroll</TabsTrigger>
            <TabsTrigger value="cards">Mobile: cards</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <DataTable
        columns={columns}
        data={rows}
        mobileView={mobileView}
        enableRowSelection
        bulkActions={
          <Button size="sm" variant="danger">
            Delete selected
          </Button>
        }
        rowActions={(row) => (
          <RowActions
            items={[
              { key: 'edit', label: 'Edit', icon: Pencil, onSelect: () => {} },
              { key: 'delete', label: 'Delete', icon: Trash2, danger: true, onSelect: () => handleDelete(row) },
            ]}
          />
        )}
      />
    </>
  );
}
