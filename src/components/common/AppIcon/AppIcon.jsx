import { cn } from '@/utils/cn';

/* Wrap directional icons (arrows, chevrons used for navigation/back) with
   autoFlip so they mirror correctly in RTL. Neutral icons (search, close,
   settings, calendar...) should be rendered without autoFlip. */
export function AppIcon({ icon: Icon, autoFlip = false, className, size = 20, ...props }) {
  if (!Icon) return null;
  return <Icon size={size} className={cn(autoFlip && 'icon-flip', className)} {...props} />;
}
