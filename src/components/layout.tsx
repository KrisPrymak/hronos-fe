import { Suspense, useState, useEffect } from "react";

import { MenuOutlined } from "@ant-design/icons";
import { Button, Drawer } from "antd";
import { Outlet } from "react-router-dom";

import { Sidebar } from "./sidebar";

import { Loading } from "$shared/components";

import styles from "./layout.module.scss";

export const Layout = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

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
    // Закрываем мобильное меню после клика на пункт
    if (isMobile) {
      setMobileMenuOpen(false);
    }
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
            onClick={() => setMobileMenuOpen(true)}
            className={styles.burgerButton}
          >
            <span>Меню</span>
          </Button>
          <Drawer
            placement="left"
            onClose={() => setMobileMenuOpen(false)}
            open={mobileMenuOpen}
            width={280}
            styles={{ 
              body: { 
                padding: 0, 
                background: "#fff",
                height: "100vh",
                overflow: "auto"
              } 
            }}
          >
            <div onClick={handleMenuClick}>
              <Sidebar
                collapsed={false}
                onCollapseChange={() => {}}
              />
            </div>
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
