import { cn } from '@/utils/cn';

/* Forces LTR rendering for content that must never mirror in RTL contexts:
   emails, phone numbers, URLs, codes, reference numbers. */
export function LtrContent({ as: Component = 'span', className, children, ...props }) {
  return (
    <Component className={cn('ltr-content', className)} dir="ltr" {...props}>
      {children}
    </Component>
  );
}
