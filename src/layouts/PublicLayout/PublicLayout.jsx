import { Header } from '@/components/navigation/Header';
import { Footer } from '@/components/navigation/Footer';
import { Link } from 'react-router-dom';
import { appConfig } from '@/config/app.config';
import './PublicLayout.css';

export function PublicLayout({ header = { sticky: true }, children }) {
  return (
    <div className="public-shell">
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>
      <Header
        variant={header.sticky ? 'sticky' : 'default'}
        brand={
          <Link to="/" className="public-shell-brand">
            {appConfig.name}
          </Link>
        }
      />
      <main id="main-content" className="public-shell-content">
        {children}
      </main>
      <Footer />
    </div>
  );
}
