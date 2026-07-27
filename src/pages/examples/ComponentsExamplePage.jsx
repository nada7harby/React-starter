import { useState } from 'react';
import { Download, Settings, Trash2 } from 'lucide-react';
import { PageHeader } from '@/layouts/blocks/PageHeader';
import { Breadcrumb } from '@/components/navigation/Breadcrumb';
import { Section, SectionHeader } from '@/layouts/blocks/Section';
import { Button } from '@/components/ui/Button';
import { IconButton } from '@/components/ui/IconButton';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Input } from '@/components/ui/Input';
import { SearchInput } from '@/components/ui/SearchInput';
import { PasswordInput } from '@/components/ui/PasswordInput';
import { Select } from '@/components/ui/Select';
import { Checkbox } from '@/components/ui/Checkbox';
import { Radio } from '@/components/ui/Radio';
import { Switch } from '@/components/ui/Switch';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from '@/components/ui/Accordion';
import { Tooltip } from '@/components/ui/Tooltip';
import { Dropdown } from '@/components/ui/Dropdown';
import { Pagination } from '@/components/ui/Pagination';
import { Alert } from '@/components/ui/Alert';
import { EmptyState } from '@/components/ui/EmptyState';
import { ErrorState } from '@/components/ui/ErrorState';
import { NoResults } from '@/components/ui/NoResults';

export default function ComponentsExamplePage() {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  return (
    <>
      <PageHeader breadcrumb={<Breadcrumb />} title="Components" description="Base UI kit showcase." />

      <Section>
        <SectionHeader title="Buttons & badges" />
        <div style={{ display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap', alignItems: 'center' }}>
          <Button>Primary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="danger" startIcon={<Trash2 size={16} />}>
            Delete
          </Button>
          <IconButton icon={Download} label="Download" />
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Avatar name="Sara Ahmed" size="md" />
        </div>
      </Section>

      <Section>
        <SectionHeader title="Form controls" />
        <div style={{ display: 'grid', gap: 'var(--space-4)', maxWidth: 420 }}>
          <Input label="Full name" placeholder="Jane Doe" />
          <SearchInput value={search} onChange={(e) => setSearch(e.target.value)} onClear={() => setSearch('')} />
          <PasswordInput label="Password" />
          <Select label="Role" placeholder="Select a role" options={[{ value: 'admin', label: 'Admin' }, { value: 'editor', label: 'Editor' }]} />
          <Checkbox label="I agree to the terms" />
          <Radio name="plan" label="Monthly plan" defaultChecked />
          <Radio name="plan" label="Annual plan" />
          <Switch label="Enable notifications" />
        </div>
      </Section>

      <Section>
        <SectionHeader title="Tabs & accordion" />
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="details">Details</TabsTrigger>
          </TabsList>
          <TabsContent value="overview">Overview panel content.</TabsContent>
          <TabsContent value="details">Details panel content.</TabsContent>
        </Tabs>

        <Accordion type="single" defaultValue="item-1">
          <AccordionItem value="item-1">
            <AccordionTrigger>What is this starter?</AccordionTrigger>
            <AccordionContent>A reusable React foundation for future projects.</AccordionContent>
          </AccordionItem>
          <AccordionItem value="item-2">
            <AccordionTrigger>Does it support RTL?</AccordionTrigger>
            <AccordionContent>Yes, fully, via CSS logical properties.</AccordionContent>
          </AccordionItem>
        </Accordion>
      </Section>

      <Section>
        <SectionHeader title="Tooltip, dropdown & pagination" />
        <div style={{ display: 'flex', gap: 'var(--space-4)', alignItems: 'center', flexWrap: 'wrap' }}>
          <Tooltip content="Settings">
            <IconButton icon={Settings} label="Settings" />
          </Tooltip>
          <Dropdown
            items={[
              { key: 'a', label: 'Action one', onSelect: () => {} },
              { key: 'b', label: 'Action two', onSelect: () => {} },
            ]}
            trigger={(props) => <Button variant="outline" {...props}>Menu</Button>}
          />
        </div>
        <Pagination page={page} pageCount={8} onPageChange={setPage} />
      </Section>

      <Section>
        <SectionHeader title="Alerts & states" />
        <div style={{ display: 'grid', gap: 'var(--space-3)' }}>
          <Alert variant="success" title="Saved successfully">Your changes have been saved.</Alert>
          <Alert variant="warning" title="Heads up">Please review before continuing.</Alert>
          <EmptyState title="No items yet" description="Create your first item to get started." />
          <NoResults title="No results found" description="Try a different search term." />
          <ErrorState title="Failed to load" description="Please try again." onRetry={() => {}} />
        </div>
      </Section>
    </>
  );
}
