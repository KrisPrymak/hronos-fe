import { useMemo } from "react";

import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  LogoutOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Menu, Button, Avatar } from "antd";
import classNames from "classnames";
import { useLocation, useNavigate } from "react-router-dom";

import { SIDEBAR_ITEMS } from "./sidebar/model";
import { ThemeToggle } from "./theme-toggle";

import styles from "./sidebar/sidebar.module.scss";

import type { MenuItem } from "./sidebar/model/types";
import type { MenuProps } from "antd";

import { BaseUrl } from "@/shared/api/base-url";
import { useUserByIdQuery } from "@/shared/api/users-api-service";
import {
  clearAuthTokens,
  getUserId,
} from "@/shared/helpers/utils/get-auth-token";
import { getUserRole, hasRole } from "@/shared/helpers/utils/get-user-role";
import { Role } from "@/shared/types/role.enum";

interface SidebarProps {
  collapsed?: boolean;
  onCollapseChange?: (collapsed: boolean) => void;
  onNavigate?: () => void;
}

export const Sidebar = ({
  collapsed = false,
  onCollapseChange,
  onNavigate,
}: SidebarProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const userId = useMemo(() => {
    const id = getUserId();
    return id ? String(id) : null;
  }, []);
  const { user } = useUserByIdQuery(userId);
  const userRole = getUserRole();

  const isCollapsed = onCollapseChange ? collapsed : false;

  const getRoleLabel = (role: Role | null): string => {
    switch (role) {
      case Role.SUPER_ADMIN:
        return "Суперадминистратор";
      case Role.ADMIN:
        return "Администратор";
      case Role.USER:
        return "Пользователь";
      default:
        return "Пользователь";
    }
  };

  const getUserInitials = (name: string): string => {
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
  };

  const navigateFromSidebar = (path: string) => {
    navigate(path);
    onNavigate?.();
  };

  const handleToggleCollapse = () => {
    const newCollapsed = !isCollapsed;
    if (onCollapseChange) {
      onCollapseChange(newCollapsed);
    }
  };

  const buildMenuItems = (items: MenuItem[]): NonNullable<MenuProps["items"]> =>
    items.flatMap((item) => {
      if (item.requiredRole && !hasRole(item.requiredRole)) return [];
      const overview = { key: item.key, icon: item.icon, label: item.label };
      if (!item.children?.length) return [overview];

      return [{
        key: `sections-${item.key}`,
        icon: item.icon,
        label: "Администрирование",
        children: [overview, ...buildMenuItems(item.children)],
      }];
    });

  const handleLogout = () => {
    clearAuthTokens();
    navigateFromSidebar("/login");
  };

  return (
    <div
      className={classNames(styles.sidebar, {
        [styles.sidebarCollapsed]: isCollapsed,
      })}
    >
      <div className={styles.sidebarHeader}>
        {!isCollapsed && (
          <h3 className={styles.sidebarHeaderTitle}>Корпоративная система</h3>
        )}
        {onCollapseChange && (
          <Button
            type="text"
            icon={isCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            aria-label={isCollapsed ? "Развернуть меню" : "Свернуть меню"}
            onClick={handleToggleCollapse}
            className={styles.sidebarToggle}
          />
        )}
      </div>

      <div className={styles.sidebarContent}>
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          defaultOpenKeys={["sections-/admin"]}
          triggerSubMenuAction="click"
          inlineCollapsed={isCollapsed}
          items={buildMenuItems(SIDEBAR_ITEMS)}
          onClick={({ key }) => navigateFromSidebar(key)}
          className={styles.sidebarMenu}
        />
      </div>

      <div className={styles.sidebarFooter}>
        <ThemeToggle iconOnly={isCollapsed} />
        {!isCollapsed && (
          <div className={styles.sidebarFooterUser}>
            <Avatar
              size={32}
              src={user?.photo ? `${BaseUrl.API}${user.photo}` : undefined}
              icon={!user?.photo ? <UserOutlined /> : undefined}
              style={{
                backgroundColor: user?.photo
                  ? undefined
                  : "var(--primary-color)",
                color: user?.photo ? undefined : "var(--on-primary)",
                flexShrink: 0,
                marginRight: 12,
              }}
            >
              {user?.name && !user?.photo
                ? getUserInitials(user.name)
                : undefined}
            </Avatar>
            <div className={styles.sidebarFooterUserInfo}>
              <p className={styles.sidebarFooterUserInfoName}>
                {user?.name || "Пользователь"}
              </p>
              <p className={styles.sidebarFooterUserInfoRole}>
                {getRoleLabel(userRole)}
              </p>
            </div>
          </div>
        )}

        <Button
          type="text"
          icon={<LogoutOutlined />}
          onClick={handleLogout}
          className={styles.sidebarLogout}
          aria-label="Выход"
          title="Выход"
        >
          {!isCollapsed && "Выход"}
        </Button>
      </div>
    </div>
  );
};
