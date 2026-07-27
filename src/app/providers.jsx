import '@/i18n/i18n';
import { ThemeProvider } from '@/core/theme/ThemeProvider';
import { DirectionProvider } from '@/core/direction/DirectionProvider';
import { OverlayRoot } from '@/core/overlays/OverlayRoot';

export function Providers({ children }) {
  return (
    <ThemeProvider>
      <DirectionProvider>
        {children}
        <OverlayRoot />
      </DirectionProvider>
    </ThemeProvider>
  );
}
