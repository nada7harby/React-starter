import { PublicLayout } from './PublicLayout';
import { DashboardLayout } from './DashboardLayout';
import { AuthLayout } from './AuthLayout';
import { BlankLayout } from './BlankLayout';
import { FullScreenLayout } from './FullScreenLayout';

export { PublicLayout, DashboardLayout, AuthLayout, BlankLayout, FullScreenLayout };

/* Maps the `layout` key used in routes.config.js to its component. */
export const layoutRegistry = {
  public: PublicLayout,
  dashboard: DashboardLayout,
  auth: AuthLayout,
  blank: BlankLayout,
  fullscreen: FullScreenLayout,
};
