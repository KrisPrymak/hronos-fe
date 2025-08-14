import { Suspense, useState } from "react";

import { Outlet } from "react-router-dom";

import { Sidebar } from "./sidebar";

import { Loading } from "$shared/components";

export const Layout = () => {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const sidebarWidth = sidebarCollapsed ? 80 : 280;

  return (
    <div style={{ display: "flex", minHeight: "100vh" }}>
      <Sidebar
        collapsed={sidebarCollapsed}
        onCollapseChange={setSidebarCollapsed}
      />
      <main
        style={{
          flex: 1,
          marginLeft: `${sidebarWidth}px`,
          padding: "24px",
          transition: "margin-left 0.3s ease",
        }}
      >
        <Suspense fallback={<Loading />}>
          <Outlet />
        </Suspense>
      </main>
    </div>
  );
};
