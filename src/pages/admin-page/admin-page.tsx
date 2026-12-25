import { useMemo } from "react";

import {
  UserOutlined,
  SettingOutlined,
  ApartmentOutlined,
  ProjectOutlined,
  ArrowRightOutlined,
  IdcardOutlined,
} from "@ant-design/icons";
import {
  Typography,
  Card,
  Row,
  Col,
  Statistic,
} from "antd";
import { Link } from "react-router-dom";

import styles from "./admin-page.module.scss";

import { useDepartmentsQuery } from "@/shared/api/departments-api-service";
import { useNewsQuery } from "@/shared/api/news-api-service";
import { usePositionsQuery } from "@/shared/api/positions-api-service";
import { useProjectsQuery } from "@/shared/api/projects-api-service";
import { useUsersQuery } from "@/shared/api/users-api-service";
import { Loading } from "@/shared/components";
import { useUserRole } from "@/shared/hooks/use-user-role";

const { Title, Text } = Typography;

const quickActions = [
  {
    path: "/admin/users",
    title: "Управление пользователями",
    description: "Создание, редактирование и архивирование пользователей",
    Icon: UserOutlined,
    superAdmin: true,
  },
  {
    path: "/admin/departments",
    title: "Управление департаментами",
    description: "Создание, редактирование и удаление департаментов",
    Icon: ApartmentOutlined,
    superAdmin: true,
  },
  {
    path: "/admin/positions",
    title: "Управление должностями",
    description: "Создание, редактирование и удаление должностей",
    Icon: IdcardOutlined,
    superAdmin: true,
  },
  {
    path: "/admin/projects",
    title: "Управление проектами",
    description: "Создание, редактирование и архивирование проектов",
    Icon: ProjectOutlined,
    superAdmin: true,
  },
  {
    path: "/admin/news",
    title: "Управление новостями",
    description: "Создание, редактирование и удаление новостей",
    Icon: SettingOutlined,
    superAdmin: false,
  },
];

export const AdminPage = () => {
  const { isSuperAdmin } = useUserRole();
  const { users, isLoading: isLoadingUsers } = useUsersQuery();
  const { departments, isLoading: isLoadingDepartments } =
    useDepartmentsQuery();
  const { positions, isLoading: isLoadingPositions } = usePositionsQuery();
  const { projects, isLoading: isLoadingProjects } = useProjectsQuery();
  const { total: totalNews, isLoading: isLoadingNews } = useNewsQuery(1, 1);

  const systemStats = useMemo(() => {
    const totalUsers = users?.length || 0;
    const totalDepartments = departments?.length || 0;
    const totalPositions = positions?.length || 0;
    const totalProjects = projects?.length || 0;

    return [
      {
        title: "Всего пользователей",
        value: totalUsers,
        icon: <UserOutlined />,
      },
      {
        title: "Департаментов",
        value: totalDepartments,
        icon: <ApartmentOutlined />,
      },
      {
        title: "Должностей",
        value: totalPositions,
        icon: <IdcardOutlined />,
      },
      { title: "Проектов", value: totalProjects, icon: <ProjectOutlined /> },
      { title: "Новостей", value: totalNews, icon: <SettingOutlined /> },
  ];
  }, [users, departments, positions, projects, totalNews]);

  const isLoading =
    isLoadingUsers ||
    isLoadingDepartments ||
    isLoadingPositions ||
    isLoadingProjects ||
    isLoadingNews;

  if (isLoading) {
    return <Loading text="Загрузка статистики..." />;
  }

  return (
    <div className={styles.adminPage}>
      <Title level={2}>Панель администратора</Title>

      <Card title="Быстрые действия" className={styles.quickActions}>
        <Row gutter={[16, 16]}>
          {quickActions.filter((action) => !action.superAdmin || isSuperAdmin).map((action) => (
            <Col key={action.path} xs={24} sm={12} xl={8}>
              <Link to={action.path} className={styles.actionLink}>
                <Card hoverable className={styles.actionCard}>
                  <div className={styles.actionContent}>
                    <action.Icon aria-hidden="true" className={styles.actionIcon} />
                    <div>
                      <Title level={4} className={styles.actionTitle}>{action.title}</Title>
                      <Text type="secondary">{action.description}</Text>
                    </div>
                    <ArrowRightOutlined aria-hidden="true" className={styles.arrowIcon} />
                  </div>
                </Card>
              </Link>
            </Col>
          ))}
        </Row>
      </Card>

      <Row gutter={[16, 16]} className={styles.statsGrid}>
        {systemStats.map((stat, index) => (
          <Col key={index} xs={12} md={6}>
            <Card className={styles.statCard}>
              <Statistic
                title={stat.title}
                value={stat.value}
                prefix={stat.icon}
              />
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};
