import { Container } from '@/components/common/Container';
import { appConfig } from '@/config/app.config';
import './Footer.css';

export function Footer() {
  return (
    <footer className="app-footer">
      <Container size="xl" className="app-footer-inner">
        <p className="app-footer-copy">
          © {new Date().getFullYear()} {appConfig.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
