import { PageHeader } from '@/layouts/blocks/PageHeader';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { Section, SectionHeader } from '@/layouts/blocks/Section';
import { Show } from '@/components/common/Show';
import { ResponsiveGrid } from '@/components/common/ResponsiveGrid';
import { Card, CardContent } from '@/components/ui/Card';
import { useIsMobile, useIsTablet, useIsDesktop } from '@/hooks/useBreakpoint';

export default function ResponsiveExamplePage() {
  const isMobile = useIsMobile();
  const isTablet = useIsTablet();
  const isDesktop = useIsDesktop();

  return (
    <>
      <PageHeader breadcrumb={<Breadcrumb />} title="Responsive layout" description="Breakpoint hooks and the Show / ResponsiveGrid components." />

      <Section>
        <SectionHeader title="Current viewport" />
        <Card>
          <CardContent>
            <p>Mobile: {String(isMobile)}</p>
            <p>Tablet: {String(isTablet)}</p>
            <p>Desktop: {String(isDesktop)}</p>
          </CardContent>
        </Card>
      </Section>

      <Section>
        <SectionHeader title="Show above / below" />
        <Show above="lg">
          <Card>
            <CardContent>Visible only at lg and above.</CardContent>
          </Card>
        </Show>
        <Show below="lg">
          <Card>
            <CardContent>Visible only below lg (mobile/tablet).</CardContent>
          </Card>
        </Show>
      </Section>

      <Section>
        <SectionHeader title="ResponsiveGrid" />
        <ResponsiveGrid columns={{ mobile: 1, tablet: 2, desktop: 3, wide: 4 }} gap="md">
          {Array.from({ length: 8 }).map((_, i) => (
            <Card key={i}>
              <CardContent>Item {i + 1}</CardContent>
            </Card>
          ))}
        </ResponsiveGrid>
      </Section>
    </>
  );
}
