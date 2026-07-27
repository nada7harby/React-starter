import { ArrowLeft, Search, Settings } from 'lucide-react';
import { PageHeader } from '@/layouts/blocks/PageHeader';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { Section, SectionHeader } from '@/layouts/blocks/Section';
import { Card, CardContent } from '@/components/ui/Card';
import { AppIcon } from '@/components/common/AppIcon';
import { LtrContent } from '@/components/common/LtrContent';
import { useDirection } from '@/hooks/useDirection';

export default function RtlLtrExamplePage() {
  const { direction, locale } = useDirection();

  return (
    <>
      <PageHeader breadcrumb={<Breadcrumb />} title="RTL / LTR" description="Direction-aware icons and forced-LTR content." />

      <Section>
        <SectionHeader title={`Current direction: ${direction} (${locale})`} />
        <Card>
          <CardContent style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <AppIcon icon={ArrowLeft} autoFlip />
              <span>Directional icon — flips with autoFlip</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <AppIcon icon={Search} />
              <span>Neutral icon — never flips (search)</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <AppIcon icon={Settings} />
              <span>Neutral icon — never flips (settings)</span>
            </div>
            <div>
              Email (always LTR): <LtrContent>user@example.com</LtrContent>
            </div>
            <div>
              Reference code (always LTR): <LtrContent>REF-2026-00931</LtrContent>
            </div>
          </CardContent>
        </Card>
      </Section>
    </>
  );
}
