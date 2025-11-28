import {
  HomeOutlined,
  BarChartOutlined,
  TeamOutlined,
  ApartmentOutlined,
  IdcardOutlined,
  ClockCircleOutlined,
  ProjectOutlined,
  CalendarOutlined,
  CommentOutlined,
  UserOutlined,
  SettingOutlined,
  NotificationOutlined,
} from "@ant-design/icons";

import type { MenuItem } from "./types";

import { Role } from "@/shared/types/role.enum";

export const SIDEBAR_ITEMS: MenuItem[] = [
  // Доступно всем пользователям (USER, ADMIN, SUPER_ADMIN)
  { id: 1, label: "Главное меню", key: "/", icon: <HomeOutlined /> },
  {
    id: 3,
    label: "Сотрудники",
    key: "/employees",
    icon: <TeamOutlined />,
  },
  {
    id: 4,
    label: "Департаменты",
    key: "/departments",
    icon: <ApartmentOutlined />,
  },
  {
    id: 12,
    label: "Должности",
    key: "/positions",
    icon: <IdcardOutlined />,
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
    id: 11,
    label: "Новости",
    key: "/news",
    icon: <NotificationOutlined />,
  },
  // Доступно только ADMIN и SUPER_ADMIN
  {
    id: 2,
    label: "Отчеты",
    key: "/reports",
    icon: <BarChartOutlined />,
    requiredRole: Role.ADMIN,
  },
  {
    id: 10,
    label: "Панель администратора",
    key: "/admin",
    icon: <SettingOutlined />,
    requiredRole: Role.ADMIN,
    children: [
      {
        id: 101,
        label: "Управление пользователями",
        key: "/admin/users",
        icon: <UserOutlined />,
        requiredRole: Role.SUPER_ADMIN,
      },
      {
        id: 102,
        label: "Управление департаментами",
        key: "/admin/departments",
        icon: <ApartmentOutlined />,
        requiredRole: Role.SUPER_ADMIN,
      },
      {
        id: 105,
        label: "Управление должностями",
        key: "/admin/positions",
        icon: <IdcardOutlined />,
        requiredRole: Role.SUPER_ADMIN,
      },
      {
        id: 103,
        label: "Управление проектами",
        key: "/admin/projects",
        icon: <ProjectOutlined />,
        requiredRole: Role.SUPER_ADMIN,
      },
      {
        id: 104,
        label: "Управление новостями",
        key: "/admin/news",
        icon: <NotificationOutlined />,
        requiredRole: Role.ADMIN,
      },
    ],
  },
];
