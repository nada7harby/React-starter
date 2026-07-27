import { Link } from 'react-router-dom';
import { LayoutDashboard, Palette, Languages, Table2 } from 'lucide-react';
import { Container } from '@/components/common/Container';
import { ResponsiveGrid } from '@/components/common/ResponsiveGrid';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Section, SectionHeader } from '@/layouts/blocks/Section';
import './HomePage.css';

const features = [
  {
    icon: Palette,
    title: 'Design tokens & theming',
    description: 'Light/Dark mode with semantic tokens driving every component.',
  },
  {
    icon: Languages,
    title: 'Arabic, English & RTL/LTR',
    description: 'Centralized direction system built on CSS logical properties.',
  },
  {
    icon: LayoutDashboard,
    title: 'Layout builder',
    description: 'Composable Public, Dashboard, Auth, Blank and FullScreen layouts.',
  },
  {
    icon: Table2,
    title: 'Unified data table',
    description: 'TanStack Table powered DataTable with a fully custom look.',
  },
];

export default function HomePage() {
  return (
    <>
      <section className="hero-section">
        <Container size="lg">
          <h1 className="fluid-heading" style={{ textAlign: 'center' }}>
            A production-ready React starter
          </h1>
          <p className="fluid-subheading" style={{ textAlign: 'center', maxWidth: '40rem', margin: '0 auto' }}>
            Reusable systems for theming, i18n, layouts, tables, and overlays — so your next
            project starts from a real foundation, not a blank page.
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-3)', marginTop: 'var(--space-6)' }}>
            <Button as={Link} to="/dashboard" size="lg">
              View dashboard
            </Button>
            <Button as={Link} to="/examples/components" variant="outline" size="lg">
              Browse components
            </Button>
          </div>
        </Container>
      </section>

      <Container size="xl">
        <Section spacing="lg">
          <SectionHeader title="Built-in systems" description="Everything you'd otherwise rebuild for every new project." />
          <ResponsiveGrid columns={{ mobile: 1, tablet: 2, desktop: 4 }} gap="lg">
            {features.map(({ icon: Icon, title, description }) => (
              <Card key={title}>
                <CardHeader>
                  <Icon size={24} style={{ color: 'var(--color-primary)' }} />
                  <CardTitle as="h3">{title}</CardTitle>
                  <CardDescription>{description}</CardDescription>
                </CardHeader>
              </Card>
            ))}
          </ResponsiveGrid>
        </Section>
      </Container>
    </>
  );
}
