import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Input } from '@/components/ui/Input';
import { PasswordInput } from '@/components/ui/PasswordInput';
import { Checkbox } from '@/components/ui/Checkbox';
import { Button } from '@/components/ui/Button';

export default function LoginPage() {
  const { t } = useTranslation();
  const [loading, setLoading] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 1200);
  };

  return (
    <div>
      <h1 style={{ fontSize: 'var(--font-size-2xl)', fontWeight: 'var(--font-weight-bold)' }}>
        {t('auth.loginTitle')}
      </h1>
      <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--space-1)', marginBottom: 'var(--space-6)' }}>
        {t('auth.loginSubtitle')}
      </p>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        <Input label={t('auth.email')} type="email" name="email" required autoComplete="email" />
        <PasswordInput label={t('auth.password')} name="password" required autoComplete="current-password" />

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Checkbox label={t('auth.rememberMe')} name="remember" />
          <a href="#forgot-password" style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-primary)' }}>
            {t('auth.forgotPassword')}
          </a>
        </div>

        <Button type="submit" fullWidth loading={loading}>
          {t('actions.login')}
        </Button>
      </form>
    </div>
  );
}
