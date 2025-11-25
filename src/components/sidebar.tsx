import { useState } from "react";

import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  LogoutOutlined,
} from "@ant-design/icons";
import { Menu, Button } from "antd";
import classNames from "classnames";
import { useLocation, useNavigate } from "react-router-dom";

import { SIDEBAR_ITEMS } from "./sidebar/model";

import styles from "./sidebar/sidebar.module.scss";

import { clearAuthTokens } from "@/shared/helpers/utils/get-auth-token";

interface SidebarProps {
  collapsed?: boolean;
  onCollapseChange?: (collapsed: boolean) => void;
}

export const Sidebar = ({
  collapsed = false,
  onCollapseChange,
}: SidebarProps) => {
  const location = useLocation();
  const navigate = useNavigate();
  const [internalCollapsed, setInternalCollapsed] = useState(collapsed);

  const isCollapsed = onCollapseChange ? collapsed : internalCollapsed;

  const handleMenuClick = (key: string) => {
    navigate(key);
  };

  const handleToggleCollapse = () => {
    const newCollapsed = !isCollapsed;
    if (onCollapseChange) {
      onCollapseChange(newCollapsed);
    } else {
      setInternalCollapsed(newCollapsed);
    }
  };

  const handleLogout = () => {
    clearAuthTokens();
    navigate("/login");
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
        <Button
          type="text"
          icon={isCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          onClick={handleToggleCollapse}
          className={styles.sidebarToggle}
        />
      </div>

      <div className={styles.sidebarContent}>
        <Menu
          mode="inline"
          selectedKeys={[location.pathname]}
          inlineCollapsed={isCollapsed}
          items={SIDEBAR_ITEMS.map((item) => ({
            key: item.key,
            icon: item.icon,
            label: item.label,
            onClick: () => handleMenuClick(item.key),
          }))}
          className={styles.sidebarMenu}
        />
      </div>

      <div className={styles.sidebarFooter}>
        {!isCollapsed && (
          <div className={styles.sidebarFooterUser}>
            <div className={styles.sidebarFooterUserAvatar}>У</div>
            <div className={styles.sidebarFooterUserInfo}>
              <p className={styles.sidebarFooterUserInfoName}>Пользователь</p>
              <p className={styles.sidebarFooterUserInfoRole}>Сотрудник</p>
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
