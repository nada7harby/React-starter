import { useState } from 'react';
import { Sidebar } from '@/components/navigation/Sidebar';
import { MobileSidebar } from '@/components/navigation/MobileSidebar';
import { Header } from '@/components/navigation/Header';
import { PageContainer } from '@/layouts/blocks/PageContainer';
import './DashboardLayout.css';

/* Configurable dashboard shell:
   <DashboardLayout sidebar={{ enabled, collapsible }} header={{ sticky }} content={{ size }}> */
export function DashboardLayout({
  sidebar = { enabled: true, collapsible: true },
  header = { sticky: true },
  content = { size: 'full' },
  children,
}) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="dashboard-shell">
      {sidebar.enabled && (
        <>
          <div className="dashboard-shell-sidebar-desktop">
            <Sidebar collapsed={collapsed} onToggleCollapse={sidebar.collapsible ? () => setCollapsed((v) => !v) : undefined} />
          </div>
          <MobileSidebar open={mobileOpen} onClose={() => setMobileOpen(false)} />
        </>
      )}

      <div className="dashboard-shell-main">
        <Header
          variant={header.sticky ? 'sticky' : 'dashboard'}
          onMenuClick={() => setMobileOpen(true)}
          showUserMenu
        />
        <main id="main-content" className="dashboard-shell-content">
          <PageContainer size={content.size}>{children}</PageContainer>
        </main>
      </div>
    </div>
  );
}
