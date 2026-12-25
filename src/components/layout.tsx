import { Suspense, useState, useEffect, useId } from "react";

import { MenuOutlined } from "@ant-design/icons";
import { Button, Drawer } from "antd";
import { Outlet } from "react-router-dom";

import { Sidebar } from "./sidebar";

import styles from "./layout.module.scss";

import { Loading } from "$shared/components";
import { useMediaQuery } from "$shared/hooks/use-media-query";

export const Layout = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isMobile = useMediaQuery("(width < 992px)");
  const menuTitleId = useId();

  useEffect(() => {
    if (!isMobile) setMobileMenuOpen(false);
  }, [isMobile]);

  const handleMenuClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div className={sidebarCollapsed ? styles.collapsedLayout : styles.layout}>
      {!isMobile && (
        <Sidebar
          collapsed={sidebarCollapsed}
          onCollapseChange={setSidebarCollapsed}
        />
      )}

      {isMobile && (
        <>
          <div className={styles.mobileToolbar}>
            <Button
              type="primary"
              icon={<MenuOutlined />}
              aria-label="Меню"
              aria-expanded={mobileMenuOpen}
              aria-haspopup="dialog"
              onClick={() => setMobileMenuOpen(true)}
              className={styles.burgerButton}
            >
              <span className={styles.burgerLabel}>Меню</span>
            </Button>
          </div>
          <Drawer
            title={<span id={menuTitleId}>Навигация</span>}
            aria-labelledby={menuTitleId}
            placement="left"
            onClose={handleMenuClick}
            open={mobileMenuOpen}
            width="min(280px, 100vw)"
            classNames={{ body: styles.drawerBody }}
            zIndex={1100}
          >
            <Sidebar onNavigate={handleMenuClick} />
          </Drawer>
        </>
      )}

      <main className={styles.mainContent}>
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
};
