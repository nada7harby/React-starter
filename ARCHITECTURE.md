# Architecture

A short reference for what each top-level folder under `src/` is responsible for, and how the
systems fit together.

## `app/`

The composition root. `App.jsx` renders `Providers` around `AppRouter`. `providers.jsx` mounts
`ThemeProvider`, `DirectionProvider`, and the global `OverlayRoot` once. `router.jsx` builds a
`createBrowserRouter` instance from `routes.config.js`, wrapping each route's page in its resolved
layout and a `Suspense`/`PageLoader` boundary, and closes any open overlay on navigation.
`routes.config.js` is the single source of truth for path → layout → page.

## `components/`

Grouped by responsibility, not by feature:

- `ui/` — generic, app-agnostic building blocks (Button, Input, Card, Modal primitives are in
  `feedback/` instead, Tabs, Dropdown, Pagination, states, …). Safe to copy into any project.
- `forms/` — reserved for form-specific composites built from `ui/` primitives as a project grows.
- `feedback/` — Modal, Drawer, ConfirmDialog: the visual overlay primitives rendered by the core
  overlay system.
- `data-display/` — DataTable and the Status* family. These know about business concepts (status,
  tabular data) but not about any specific page.
- `navigation/` — Header, Sidebar, Footer, Breadcrumb, NavItem/NavGroup, and the two switchers
  (language/theme) plus UserMenu. Driven by `config/navigation.config.js`.
- `common/` — cross-cutting utilities that are still components: `AppIcon` (directional-icon
  flipping), `LtrContent` (force-LTR spans), `Show`/`Container`/`ResponsiveGrid` (responsive
  layout primitives), `AppImage` (smart image).

Every component folder is self-contained: `Component.jsx`, `Component.css`, `Component.stories.jsx`,
`index.js`. No component reaches into another's internal files.

## `core/`

The systems that make the rest of the app "just work," independent of any one page:

- `direction/` — `DirectionProvider` keeps `<html lang>`/`<html dir>`, i18next's active language,
  and the persisted locale store in sync.
- `theme/` — `ThemeProvider` resolves `light`/`dark`/`system`, applies `data-theme`, and reacts to
  OS-level scheme changes.
- `responsive/` — barrel re-exporting the breakpoint config and hooks so consumers only need one
  import path.
- `overlays/` — `modalRegistry`/`drawerRegistry` (key → component maps), `OverlayRoot` (renders
  every open instance via a portal), and `useOverlay()` (the `openModal`/`openDrawer`/`confirm`
  API). Feature code registers its own modals/drawers next to where they're defined.
- `table/` — `useDataTable`, a thin wrapper around TanStack Table's `useReactTable` that wires up
  sorting/filtering/pagination/row-selection with client- and server-side defaults, keeping
  `DataTable`'s markup fully custom.

## `layouts/`

`PublicLayout`, `DashboardLayout`, `AuthLayout`, `BlankLayout`, `FullScreenLayout` — one per page
archetype. Each composes the shared building blocks in `layouts/blocks/` (`PageContainer`,
`PageHeader`, `Section`, `SectionHeader`) and the navigation components, so no page repeats
Header/Sidebar/Footer markup. `layouts/index.js` exports `layoutRegistry`, the map `routes.config.js`
uses to resolve a route's `layout` key to its component.

## `pages/`

Route-level components only. A page composes layouts/blocks/components/hooks — it should not
define new low-level UI. Organized by area: `home/`, `dashboard/`, `auth/`, `examples/` (one page
per reusable system, for manual QA and reference), `errors/` (403/404/500).

## `config/`

Plain data, no components: `app.config.js` (app name, supported locales), `navigation.config.js`
(nav tree, used by sidebar/mobile-nav/breadcrumb/active-route detection), `responsive.config.js`
(breakpoint pixel values, mirrored in `styles/tokens.css`), `status.config.js` (the status
registry: label/variant/icon per status key), `theme.config.js` (theme mode constants/storage key).

## `hooks/`

Reusable behavior extracted out of components: `useMediaQuery`, `useBreakpoint` (+
`useIsMobile`/`useIsTablet`/`useIsDesktop`), `useTheme`, `useDirection`, `useFocusTrap`,
`useScrollLock`, `useClickOutside`.

## `stores/`

The only global state in the app, kept intentionally small: `themeStore`, `localeStore` (both
zustand + `persist`), and `overlayStore` (modal/drawer stacks + the async confirm() state — not
persisted, since overlays shouldn't survive a reload).

## `i18n/`

`i18n.js` initializes `react-i18next` with the `en`/`ar` resources in `locales/`. Add new keys to
both locale files together.

## `styles/`

- `tokens.css` — every design token (color, typography, spacing, radius, shadow, layout, z-index,
  motion) as CSS custom properties, with a `:root[data-theme='dark']` override block. Also feeds
  a subset into Tailwind's `@theme inline` so utilities like `bg-primary` stay in sync.
- `base.css` — resets, focus rings, skip-link, reduced-motion handling.
- `fonts.css` — centralized font-family loading.
- `utilities.css` — small reusable classes that aren't worth a Tailwind utility (`.surface`,
  `.ltr-content`, `.icon-flip`, `.custom-scrollbar`, `.scroll-locked`, fluid type helpers).
- `responsive.css` — app-wide overflow/image-safety rules.
- `index.css` — the single entry point importing all of the above plus Tailwind, in the order
  required for `@import` validity.

## `utils/`

Small, dependency-light helpers. Currently just `cn()` (safe class-name merging via `clsx`).
