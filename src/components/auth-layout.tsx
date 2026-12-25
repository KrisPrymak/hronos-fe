import { Outlet } from "react-router-dom";

import { ThemeToggle } from "./theme-toggle";

import styles from "./auth-layout.module.scss";

export function AuthLayout() {
  return (
    <div className={styles.authLayout}>
      <header className={styles.toolbar}>
        <ThemeToggle />
      </header>
      <Outlet />
    </div>
  );
}
