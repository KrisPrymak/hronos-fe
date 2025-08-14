import { Suspense } from "react";

import { Outlet } from "react-router-dom";

import { Sidebar } from "../sidebar";

import styles from "./main-layout.module.scss";

import { Loading } from "$shared/components";

export const MainLayout = () => {
  return (
    <div className={styles.mainLayout}>
      <div className={styles.mainLayoutSidebar}>
        <Sidebar />
      </div>

      <main className={styles.mainLayoutContent}>
        <div className={styles.mainLayoutContentWrapper}>
          <Suspense fallback={<Loading />}>
            <Outlet />
          </Suspense>
        </div>
      </main>
    </div>
  );
};
