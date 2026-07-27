import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from './Card';
import { Button } from '@/components/ui/Button';

export default {
  title: 'UI/Card',
  component: Card,
};

export const Default = {
  render: () => (
    <Card style={{ maxWidth: 360 }}>
      <CardHeader>
        <CardTitle>Card title</CardTitle>
        <CardDescription>A short supporting description for this card.</CardDescription>
      </CardHeader>
      <CardContent>Card body content goes here.</CardContent>
      <CardFooter>
        <Button size="sm">Confirm</Button>
        <Button size="sm" variant="outline">
          Cancel
        </Button>
      </CardFooter>
    </Card>
  ),
};

export const Interactive = {
  render: () => (
    <Card interactive style={{ maxWidth: 360 }}>
      <CardHeader>
        <CardTitle>Interactive card</CardTitle>
        <CardDescription>Hover to see the elevation change.</CardDescription>
      </CardHeader>
    </Card>
  ),
};
