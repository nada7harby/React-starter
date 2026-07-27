import { Spinner } from '@/components/ui/Spinner';
import './PageLoader.css';

export function PageLoader({ label = 'Loading...' }) {
  return (
    <div className="page-loader" role="status">
      <Spinner size={28} />
      <span className="page-loader-label">{label}</span>
    </div>
  );
}
