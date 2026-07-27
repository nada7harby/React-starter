import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from './Accordion';

export default {
  title: 'UI/Accordion',
};

export const Default = {
  render: () => (
    <Accordion type="single" defaultValue="item-1" style={{ maxWidth: 480 }}>
      <AccordionItem value="item-1">
        <AccordionTrigger>What is this starter?</AccordionTrigger>
        <AccordionContent>A reusable React foundation for future projects.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-2">
        <AccordionTrigger>Does it support RTL?</AccordionTrigger>
        <AccordionContent>Yes, fully, via CSS logical properties.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="item-3">
        <AccordionTrigger>Can I customize the theme?</AccordionTrigger>
        <AccordionContent>Yes — edit the CSS variables in tokens.css.</AccordionContent>
      </AccordionItem>
    </Accordion>
  ),
};
