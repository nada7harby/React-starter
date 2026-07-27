import { Users, ShoppingCart, TrendingUp, Activity } from 'lucide-react';
import { PageHeader } from '@/layouts/blocks/PageHeader';
import { ResponsiveGrid } from '@/components/common/ResponsiveGrid';
import { Card, CardContent } from '@/components/ui/Card';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';

const stats = [
  { icon: Users, label: 'Active users', value: '2,431' },
  { icon: ShoppingCart, label: 'Orders today', value: '186' },
  { icon: TrendingUp, label: 'Revenue', value: '$12,940' },
  { icon: Activity, label: 'Uptime', value: '99.98%' },
];

export default function DashboardPage() {
  return (
    <>
      <PageHeader
        breadcrumb={<Breadcrumb />}
        title="Dashboard"
        description="Overview of your application's key metrics."
      />
      <ResponsiveGrid columns={{ mobile: 1, tablet: 2, desktop: 4 }} gap="md">
        {stats.map(({ icon: Icon, label, value }) => (
          <Card key={label}>
            <CardContent style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
              <span
                style={{
                  display: 'inline-flex',
                  padding: 'var(--space-3)',
                  borderRadius: 'var(--radius-md)',
                  background: 'var(--color-primary-muted)',
                  color: 'var(--color-primary)',
                }}
              >
                <Icon size={22} aria-hidden="true" />
              </span>
              <div>
                <p style={{ fontSize: 'var(--font-size-xl)', fontWeight: 'var(--font-weight-bold)' }}>{value}</p>
                <p style={{ fontSize: 'var(--font-size-sm)', color: 'var(--text-secondary)' }}>{label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </ResponsiveGrid>
    </>
  );
}
