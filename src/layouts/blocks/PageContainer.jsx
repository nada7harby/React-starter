import { Container } from '@/components/common/Container';
import { cn } from '@/utils/cn';
import './blocks.css';

export function PageContainer({ size = 'xl', className, children }) {
  return (
    <Container size={size} className={cn('page-container', className)}>
      {children}
    </Container>
  );
}
