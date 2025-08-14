import {
  HomeOutlined,
  BarChartOutlined,
  TeamOutlined,
  ApartmentOutlined,
  ClockCircleOutlined,
  ProjectOutlined,
  CalendarOutlined,
  CommentOutlined,
  UserOutlined,
  SettingOutlined,
  NotificationOutlined,
} from "@ant-design/icons";

import type { MenuItem } from "./types";

export const SIDEBAR_ITEMS: MenuItem[] = [
  { id: 1, label: "Главное меню", key: "/", icon: <HomeOutlined /> },
  { id: 2, label: "Отчеты", key: "/reports", icon: <BarChartOutlined /> },
  { id: 3, label: "Сотрудники", key: "/employees", icon: <TeamOutlined /> },
  {
    id: 4,
    label: "Департаменты",
    key: "/departments",
    icon: <ApartmentOutlined />,
  },
  {
    id: 5,
    label: "Мое рабочее время",
    key: "/my-work-time",
    icon: <ClockCircleOutlined />,
  },
  {
    id: 6,
    label: "Проектная деятельность",
    key: "/projects",
    icon: <ProjectOutlined />,
  },
  {
    id: 7,
    label: "Производственный календарь",
    key: "/calendar",
    icon: <CalendarOutlined />,
  },
  {
    id: 8,
    label: "Обратная связь",
    key: "/feedback",
    icon: <CommentOutlined />,
  },
  {
    id: 9,
    label: "Личный кабинет",
    key: "/profile",
    icon: <UserOutlined />,
  },
  {
    id: 10,
    label: "Панель администратора",
    key: "/admin",
    icon: <SettingOutlined />,
  },
  {
    id: 11,
    label: "Новости",
    key: "/news",
    icon: <NotificationOutlined />,
  },
];
