# React Starter

A production-ready, reusable React foundation for websites, landing pages, admin dashboards, and
auth flows. Built with React, Vite, Tailwind CSS, React Router, Storybook, and TanStack Table —
JavaScript/JSX only, no TypeScript.

## Stack

- **React 19** + **Vite** — build tooling
- **Tailwind CSS v4** — utility styling, driven by CSS custom-property design tokens
- **Plain CSS files** — complex/component-specific styling, animations, logical-property rules
- **React Router v7** — routing, driven by a central `routes.config.js`
- **Storybook 10** — component playground/documentation
- **TanStack Table** — headless table logic behind a fully custom `DataTable`
- **Lucide React** — icons
- **Zustand** — the only global state (theme, locale/direction, overlay stacks)
- **react-i18next** — Arabic/English translations

## Getting started

```bash
npm install
npm run dev              # start the app at http://localhost:5173
npm run storybook        # start the component playground at http://localhost:6006
```

Other scripts:

```bash
npm run build             # production build
npm run preview           # preview the production build
npm run lint / lint:fix   # ESLint
npm run format             # Prettier
npm run build-storybook   # static Storybook build
```

## Folder structure

```text
src/
├── app/            # App.jsx, router.jsx, providers.jsx, routes.config.js
├── assets/         # fonts, icons, images, videos
├── components/
│   ├── ui/            # Button, Input, Card, Modal, Dropdown, ... (base kit)
│   ├── forms/         # form-specific composites (extend here as needed)
│   ├── feedback/      # Modal, Drawer, ConfirmDialog
│   ├── data-display/  # DataTable, Status* components
│   ├── navigation/    # Header, Sidebar, Breadcrumb, switches, UserMenu
│   └── common/        # AppIcon, LtrContent, Show, Container, ResponsiveGrid, AppImage
├── core/
│   ├── direction/     # DirectionProvider (i18n + RTL/LTR)
│   ├── responsive/     # breakpoints + hooks barrel
│   ├── theme/          # ThemeProvider (light/dark/system)
│   ├── overlays/       # modal/drawer registries, OverlayRoot, useOverlay
│   └── table/          # useDataTable (TanStack Table wrapper)
├── layouts/         # PublicLayout, DashboardLayout, AuthLayout, BlankLayout, FullScreenLayout
├── pages/           # home, dashboard, auth, examples, errors
├── config/          # app/navigation/responsive/status/theme config
├── hooks/           # useMediaQuery, useBreakpoint, useTheme, useDirection, ...
├── services/        # API clients (add as needed)
├── stores/          # zustand stores: theme, locale, overlay
├── constants/       # cross-cutting constants (add as needed)
├── utils/           # cn() and other small helpers
├── i18n/            # i18next setup + ar/en locale files
├── styles/          # tokens.css, base.css, fonts.css, utilities.css, responsive.css, index.css
└── main.jsx

.storybook/          # Storybook config (theme/direction/viewport toolbar)
stories/             # cross-cutting docs stories (design tokens)
```

See `ARCHITECTURE.md` for what each folder is responsible for.

## Adding a page

1. Create `src/pages/<area>/MyPage.jsx` with a default export.
2. Register it in `src/app/routes.config.js`:

```js
const MyPage = lazy(() => import('@/pages/area/MyPage'));

export const routesConfig = [
  // ...
  { path: '/my-page', layout: 'dashboard', element: MyPage },
];
```

`layout` must be one of the keys in `src/layouts/index.js` (`public`, `dashboard`, `auth`, `blank`,
`fullscreen`).

## Adding a route to the sidebar

Edit `src/config/navigation.config.js` — the same entries drive the sidebar, mobile drawer, and
active-route highlighting.

## Creating a component

Follow the isolated-folder pattern used everywhere in `components/`:

```text
components/ui/MyComponent/
├── MyComponent.jsx
├── MyComponent.css
├── MyComponent.stories.jsx
└── index.js
```

Use the `cn()` utility (`src/utils/cn.js`) for conditional class names, and reach for the CSS
custom properties in `src/styles/tokens.css` instead of hardcoding colors/spacing/radii.

## Arabic & English translations

Add keys to both `src/i18n/locales/en/common.json` and `src/i18n/locales/ar/common.json`, then use
`useTranslation()` from `react-i18next`. `src/config/status.config.js` and
`src/config/navigation.config.js` hold their own `{ ar, en }` label maps for the status system and
navigation.

## RTL / LTR

- Direction is derived from the active locale (`src/stores/localeStore.js`) and applied to
  `<html dir>` / `<html lang>` automatically — you never need to set `dir` manually.
- Write CSS with logical properties (`margin-inline-start`, `padding-block`, `inset-inline-end`,
  `text-align: start`, …) instead of `left`/`right`.
- Wrap directional icons (arrows, chevrons used for navigation) with
  `<AppIcon icon={ArrowLeft} autoFlip />`. Neutral icons (search, close, settings, calendar, …)
  should not use `autoFlip`.
- Wrap content that must never mirror (emails, phone numbers, URLs, codes) with `<LtrContent>`.

## Theme (Light / Dark / System)

- `useTheme()` (or `useThemeContext()`) exposes `{ mode, resolvedTheme, setMode, toggle }`.
- Theme is persisted to `localStorage` and applied via `data-theme` on `<html>` before React
  mounts (see the inline script in `index.html`) — no flash of the wrong theme.
- To customize the palette, edit `src/styles/tokens.css` — both the `:root` (light) and
  `:root[data-theme='dark']` blocks. Every component reads these tokens; none hardcode colors.

## Creating a layout

Layouts live in `src/layouts/<Name>Layout/` and compose the building blocks in
`src/layouts/blocks/` (`PageContainer`, `PageHeader`, `Section`, `SectionHeader`) plus navigation
components (`Header`, `Sidebar`, `Footer`). Register a new layout in `src/layouts/index.js`'s
`layoutRegistry` so `routes.config.js` can reference it by key.

## Creating a table

```jsx
import { DataTable } from '@/components/data-display/DataTable';
import { StatusBadge } from '@/components/data-display/StatusBadge';

const columns = [
  { accessorKey: 'name', header: 'Name', mobileLabel: 'Name' },
  {
    accessorKey: 'status',
    header: 'Status',
    cell: ({ row }) => <StatusBadge status={row.original.status} />,
  },
];

<DataTable columns={columns} data={data} mobileView="cards" enableRowSelection />;
```

Pass `manualPagination`/`manualSorting` + `pagination`/`sorting` state and their `onXChange`
callbacks for server-side data. See `src/pages/examples/TableExamplePage.jsx` for a full example.

## Adding a status

Add an entry to `src/config/status.config.js`:

```js
shipped: {
  label: { ar: 'تم الشحن', en: 'Shipped' },
  variant: 'info',
  icon: Truck,
},
```

`StatusBadge`, `StatusDot`, `StatusIcon`, `StatusLabel`, and `StatusCard` all read from this single
registry — no component hardcodes a status color.

## Opening a global modal / drawer

```js
// register once, near where the modal/drawer is defined
import { registerModal } from '@/core/overlays/modalRegistry';
registerModal('delete-user', DeleteUserModal);

// trigger from anywhere
import { useOverlay } from '@/core/overlays/useOverlay';
const { openModal, openDrawer, confirm } = useOverlay();

openModal('delete-user', { userId: 10 });

const confirmed = await confirm({
  title: 'Delete user',
  description: 'This action cannot be undone.',
  variant: 'danger',
});
```

## Using the smart image component

```jsx
<AppImage src="/images/product.webp" alt="Product" aspectRatio="4/3" variant="landscape" lazy />

<AppImage
  sources={{ mobile: '/images/hero-mobile.webp', desktop: '/images/hero-desktop.webp' }}
  alt="Hero image"
  priority
/>
```

## Testing across states

Verified manually via a real browser + Storybook on this build: all example routes, RTL/LTR
switching, light/dark mode, overlays (Escape/backdrop/focus-trap), the data table (sort, search,
mobile card mode), and mobile breakpoints down to 375px with no horizontal overflow.
