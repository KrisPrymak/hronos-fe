import { Suspense, useState, useEffect, useId } from "react";

import { MenuOutlined } from "@ant-design/icons";
import { Button, Drawer } from "antd";
import { Outlet } from "react-router-dom";

import { Sidebar } from "./sidebar";

import styles from "./layout.module.scss";

import { Loading } from "$shared/components";

export const Layout = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const menuTitleId = useId();

  useEffect(() => {
    const checkIfMobile = () => {
      // Планшеты и мобильные устройства используют burger menu
      setIsMobile(window.innerWidth < 992);
    };

    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);

    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  const sidebarWidth = sidebarCollapsed ? 80 : 280;

  const handleMenuClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div className={styles.layout}>
      {!isMobile && (
        <Sidebar
          collapsed={sidebarCollapsed}
          onCollapseChange={setSidebarCollapsed}
        />
      )}

      {isMobile && (
        <>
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
          <Drawer
            title={<span id={menuTitleId}>Навигация</span>}
            aria-labelledby={menuTitleId}
            placement="left"
            onClose={handleMenuClick}
            open={mobileMenuOpen}
            width={280}
            classNames={{ body: styles.drawerBody }}
            zIndex={1100}
          >
            <Sidebar onNavigate={handleMenuClick} />
          </Drawer>
        </>
      )}

      <main
        className={styles.mainContent}
        style={{
          marginLeft: isMobile ? 0 : `${sidebarWidth}px`,
          padding: isMobile ? "72px 16px 16px" : "24px",
        }}
      >
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
};
