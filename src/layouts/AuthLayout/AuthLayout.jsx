import { LanguageSwitcher } from '@/components/navigation/LanguageSwitcher';
import { ThemeSwitcher } from '@/components/navigation/ThemeSwitcher';
import { appConfig } from '@/config/app.config';
import './AuthLayout.css';

export function AuthLayout({ children }) {
  return (
    <div className="auth-shell">
      <div className="auth-shell-topbar">
        <span className="auth-shell-brand">{appConfig.name}</span>
        <div className="auth-shell-controls">
          <LanguageSwitcher />
          <ThemeSwitcher />
        </div>
      </div>
      <main id="main-content" className="auth-shell-content">
        <div className="auth-shell-card">{children}</div>
      </main>
    </div>
  );
}
