import { PageHeader } from '@/layouts/blocks/PageHeader';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { Section, SectionHeader } from '@/layouts/blocks/Section';
import { statusConfig } from '@/config/status.config';
import { StatusBadge } from '@/components/data-display/StatusBadge';
import { StatusDot } from '@/components/data-display/StatusDot';
import { StatusIcon } from '@/components/data-display/StatusIcon';
import { StatusCard } from '@/components/data-display/StatusCard';
import { ResponsiveGrid } from '@/components/common/ResponsiveGrid';

const keys = Object.keys(statusConfig);

export default function StatusExamplePage() {
  return (
    <>
      <PageHeader breadcrumb={<Breadcrumb />} title="Status system" description="One semantic registry driving every status representation." />

      <Section>
        <SectionHeader title="Badges" />
        <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}>
          {keys.map((key) => (
            <StatusBadge key={key} status={key} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader title="Dots" />
        <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
          {keys.map((key) => (
            <StatusDot key={key} status={key} withLabel />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader title="Icons" />
        <div style={{ display: 'flex', gap: 'var(--space-4)', flexWrap: 'wrap' }}>
          {keys.map((key) => (
            <StatusIcon key={key} status={key} size={22} />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeader title="Cards" />
        <ResponsiveGrid columns={{ mobile: 1, tablet: 2, desktop: 3 }} gap="md">
          {keys.map((key) => (
            <StatusCard key={key} status={key} description="Example description text." />
          ))}
        </ResponsiveGrid>
      </Section>
    </>
  );
}
