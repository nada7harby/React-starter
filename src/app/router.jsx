import { Suspense } from 'react';
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { routesConfig } from './routes.config';
import { layoutRegistry } from '@/layouts';
import { PageLoader } from '@/components/ui/PageLoader';
import { useOverlayStore } from '@/stores/overlayStore';

const router = createBrowserRouter(
  routesConfig.map(({ path, layout, element: Page }) => {
    const Layout = layoutRegistry[layout];
    return {
      path,
      element: (
        <Layout>
          <Suspense fallback={<PageLoader />}>
            <Page />
          </Suspense>
        </Layout>
      ),
    };
  }),
);

// Overlays (modals/drawers) shouldn't survive a navigation to a new route.
let lastPathname = router.state.location.pathname;
router.subscribe((state) => {
  if (state.location.pathname !== lastPathname) {
    lastPathname = state.location.pathname;
    useOverlayStore.getState().closeAll();
  }
});

export function AppRouter() {
  return <RouterProvider router={router} />;
}
