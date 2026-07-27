import { createContext, useContext, useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/utils/cn';
import './Accordion.css';

const AccordionContext = createContext(null);
const ItemContext = createContext(null);

export function Accordion({ type = 'single', defaultValue, children, className }) {
  const [openValues, setOpenValues] = useState(
    new Set(defaultValue ? [].concat(defaultValue) : []),
  );

  const toggle = (value) => {
    setOpenValues((prev) => {
      const next = type === 'single' ? new Set() : new Set(prev);
      if (prev.has(value)) {
        if (type === 'single') return new Set();
        next.delete(value);
      } else {
        next.add(value);
      }
      return next;
    });
  };

  return (
    <AccordionContext.Provider value={{ openValues, toggle }}>
      <div className={cn('accordion', className)}>{children}</div>
    </AccordionContext.Provider>
  );
}

export function AccordionItem({ value, children, className }) {
  return (
    <ItemContext.Provider value={value}>
      <div className={cn('accordion-item', className)}>{children}</div>
    </ItemContext.Provider>
  );
}

export function AccordionTrigger({ children, className }) {
  const { openValues, toggle } = useContext(AccordionContext);
  const value = useContext(ItemContext);
  const id = useId();
  const isOpen = openValues.has(value);

  return (
    <h3 className="accordion-heading">
      <button
        type="button"
        id={`${id}-trigger`}
        aria-expanded={isOpen}
        aria-controls={`${id}-panel`}
        className={cn('accordion-trigger', className)}
        onClick={() => toggle(value)}
      >
        <span>{children}</span>
        <ChevronDown size={16} className={cn('accordion-chevron', isOpen && 'accordion-chevron--open')} />
      </button>
    </h3>
  );
}

export function AccordionContent({ children, className }) {
  const { openValues } = useContext(AccordionContext);
  const value = useContext(ItemContext);
  const isOpen = openValues.has(value);
  if (!isOpen) return null;

  return <div className={cn('accordion-content', className)}>{children}</div>;
}
