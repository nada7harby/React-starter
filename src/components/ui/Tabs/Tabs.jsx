import { createContext, useContext, useId, useState } from 'react';
import { cn } from '@/utils/cn';
import './Tabs.css';

const TabsContext = createContext(null);

export function Tabs({ defaultValue, value, onValueChange, children, className }) {
  const [internalValue, setInternalValue] = useState(defaultValue);
  const activeValue = value ?? internalValue;
  const setValue = onValueChange ?? setInternalValue;
  const baseId = useId();

  return (
    <TabsContext.Provider value={{ activeValue, setValue, baseId }}>
      <div className={cn('tabs', className)}>{children}</div>
    </TabsContext.Provider>
  );
}

export function TabsList({ children, className, ...props }) {
  return (
    <div role="tablist" className={cn('tabs-list', className)} {...props}>
      {children}
    </div>
  );
}

export function TabsTrigger({ value, children, className }) {
  const { activeValue, setValue, baseId } = useContext(TabsContext);
  const isActive = activeValue === value;

  return (
    <button
      type="button"
      role="tab"
      id={`${baseId}-tab-${value}`}
      aria-selected={isActive}
      aria-controls={`${baseId}-panel-${value}`}
      tabIndex={isActive ? 0 : -1}
      className={cn('tabs-trigger', isActive && 'tabs-trigger--active', className)}
      onClick={() => setValue(value)}
    >
      {children}
    </button>
  );
}

export function TabsContent({ value, children, className }) {
  const { activeValue, baseId } = useContext(TabsContext);
  if (activeValue !== value) return null;

  return (
    <div
      role="tabpanel"
      id={`${baseId}-panel-${value}`}
      aria-labelledby={`${baseId}-tab-${value}`}
      className={cn('tabs-content', className)}
    >
      {children}
    </div>
  );
}
