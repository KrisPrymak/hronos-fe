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

  type MenuItemType = {
    key: string;
    icon: React.ReactNode;
    label: React.ReactNode;
    onClick?: () => void;
    children?: MenuItemType[];
  };

  const buildMenuItems = (items: typeof SIDEBAR_ITEMS): MenuItemType[] => {
    return items
      .map((item) => {
        // Проверяем доступ по роли
        if (item.requiredRole && !hasRole(item.requiredRole)) {
          return null;
        }

        const menuItem: MenuItemType = {
          key: item.key,
          icon: item.icon,
          label: item.label,
        };

        // Если есть подменю, обрабатываем их
        if (item.children && item.children.length > 0) {
          const children = item.children
            .map((child) => {
              // Проверяем доступ по роли для дочерних элементов
              if (child.requiredRole && !hasRole(child.requiredRole)) {
                return null;
              }
              return {
                key: child.key,
                icon: child.icon,
                label: child.label,
              };
            })
            .filter(Boolean) as MenuItemType[];

          if (children.length > 0) {
            menuItem.children = children;
            // Делаем label кликабельным для навигации на родительскую страницу
            menuItem.label = (
              <span
                onClick={(e) => {
                  e.stopPropagation();
                  navigateFromSidebar(item.key);
                }}
                style={{ cursor: "pointer", width: "100%" }}
              >
                {item.label}
              </span>
            );
          } else {
            // Если нет доступных дочерних элементов, возвращаем null
            return null;
          }
        }

        return menuItem;
      })
      .filter(Boolean) as MenuItemType[];
  };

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
          openKeys={["/admin"]}
          inlineCollapsed={isCollapsed}
          items={buildMenuItems(SIDEBAR_ITEMS)}
          onClick={({ key }) => navigateFromSidebar(key)}
          onOpenChange={() => {}} // Предотвращаем закрытие подменю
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
          title="Выход"
        >
          {!isCollapsed && "Выход"}
        </Button>
      </div>
    </div>
  );
};
