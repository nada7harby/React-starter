import { lazy } from 'react';

const HomePage = lazy(() => import('@/pages/home/HomePage'));
const DashboardPage = lazy(() => import('@/pages/dashboard/DashboardPage'));
const LoginPage = lazy(() => import('@/pages/auth/LoginPage'));
const ComponentsExamplePage = lazy(() => import('@/pages/examples/ComponentsExamplePage'));
const TableExamplePage = lazy(() => import('@/pages/examples/TableExamplePage'));
const RtlLtrExamplePage = lazy(() => import('@/pages/examples/RtlLtrExamplePage'));
const OverlaysExamplePage = lazy(() => import('@/pages/examples/OverlaysExamplePage'));
const StatusExamplePage = lazy(() => import('@/pages/examples/StatusExamplePage'));
const ResponsiveExamplePage = lazy(() => import('@/pages/examples/ResponsiveExamplePage'));
const ForbiddenPage = lazy(() => import('@/pages/errors/ForbiddenPage'));
const NotFoundPage = lazy(() => import('@/pages/errors/NotFoundPage'));
const ServerErrorPage = lazy(() => import('@/pages/errors/ServerErrorPage'));

/* Single source of truth for routing: path, layout key (resolved via
   layoutRegistry), and the page element. */
export const routesConfig = [
  { path: '/', layout: 'public', element: HomePage },
  { path: '/dashboard', layout: 'dashboard', element: DashboardPage },
  { path: '/login', layout: 'auth', element: LoginPage },
  { path: '/examples/components', layout: 'dashboard', element: ComponentsExamplePage },
  { path: '/examples/table', layout: 'dashboard', element: TableExamplePage },
  { path: '/examples/rtl-ltr', layout: 'dashboard', element: RtlLtrExamplePage },
  { path: '/examples/overlays', layout: 'dashboard', element: OverlaysExamplePage },
  { path: '/examples/status', layout: 'dashboard', element: StatusExamplePage },
  { path: '/examples/responsive', layout: 'dashboard', element: ResponsiveExamplePage },
  { path: '/403', layout: 'blank', element: ForbiddenPage },
  { path: '/500', layout: 'blank', element: ServerErrorPage },
  { path: '*', layout: 'blank', element: NotFoundPage },
];
