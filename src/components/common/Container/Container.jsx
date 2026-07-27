import { cn } from '@/utils/cn';
import './Container.css';

export function Container({ as: Component = 'div', size = 'xl', className, ...props }) {
  return <Component className={cn('container', `container--${size}`, className)} {...props} />;
}
