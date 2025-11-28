import { Suspense, useState, useEffect } from "react";

import { MenuOutlined } from "@ant-design/icons";
import { Button, Drawer } from "antd";
import { Outlet } from "react-router-dom";

import { Sidebar } from "./sidebar";

import { Loading } from "$shared/components";

export const Layout = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkIfMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkIfMobile();
    window.addEventListener("resize", checkIfMobile);

    return () => window.removeEventListener("resize", checkIfMobile);
  }, []);

  const sidebarWidth = sidebarCollapsed ? 80 : 280;

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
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
            style={{
              position: "fixed",
              top: 16,
              left: 16,
              zIndex: 1000,
            }}
          />
          <Drawer
            placement="left"
            onClose={() => setMobileMenuOpen(false)}
            open={mobileMenuOpen}
            width={280}
            styles={{ body: { padding: 0 } }}
          >
            <Sidebar
              collapsed={false}
              onCollapseChange={() => setMobileMenuOpen(false)}
            />
          </Drawer>
        </>
      )}

      <main
        style={{
          flex: 1,
          marginLeft: isMobile ? 0 : `${sidebarWidth}px`,
          padding: isMobile ? "72px 16px 16px" : "24px",
          transition: "margin-left 0.3s ease",
          width: "100%",
          maxWidth: "100vw",
          overflow: "hidden",
        }}
      >
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
};
