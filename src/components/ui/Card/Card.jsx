import { cn } from '@/utils/cn';
import './Card.css';

export function Card({ as: Component = 'div', padding = 'md', interactive = false, className, ...props }) {
  return (
    <Component
      className={cn('card', `card--padding-${padding}`, interactive && 'card--interactive', className)}
      {...props}
    />
  );
}

export function CardHeader({ className, ...props }) {
  return <div className={cn('card-header', className)} {...props} />;
}

export function CardTitle({ as: Component = 'h3', className, ...props }) {
  return <Component className={cn('card-title', className)} {...props} />;
}

export function CardDescription({ className, ...props }) {
  return <p className={cn('card-description', className)} {...props} />;
}

export function CardContent({ className, ...props }) {
  return <div className={cn('card-content', className)} {...props} />;
}

export function CardFooter({ className, ...props }) {
  return <div className={cn('card-footer', className)} {...props} />;
}
