import { useMemo } from "react";

import {
  UserOutlined,
  SettingOutlined,
  ApartmentOutlined,
  ProjectOutlined,
  ArrowRightOutlined,
} from "@ant-design/icons";
import {
  Typography,
  Card,
  Row,
  Col,
  Statistic,
  Table,
  Tag,
  Button,
  Space,
} from "antd";
import { useNavigate } from "react-router-dom";

import styles from "./admin-page.module.scss";

import { useDepartmentsQuery } from "@/shared/api/departments-api-service";
import { useNewsQuery } from "@/shared/api/news-api-service";
import { useProjectsQuery } from "@/shared/api/projects-api-service";
import { useUsersQuery } from "@/shared/api/users-api-service";
import { Loading } from "@/shared/components";
import { useUserRole } from "@/shared/hooks/use-user-role";

const { Title, Text } = Typography;

export const AdminPage = () => {
  const navigate = useNavigate();
  const { isSuperAdmin } = useUserRole();
  const { users, isLoading: isLoadingUsers } = useUsersQuery();
  const { departments, isLoading: isLoadingDepartments } =
    useDepartmentsQuery();
  const { projects, isLoading: isLoadingProjects } = useProjectsQuery();
  const { total: totalNews, isLoading: isLoadingNews } = useNewsQuery(1, 1);

  const systemStats = useMemo(() => {
    const totalUsers = users?.length || 0;
    const totalDepartments = departments?.length || 0;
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
      { title: "Проектов", value: totalProjects, icon: <ProjectOutlined /> },
      { title: "Новостей", value: totalNews, icon: <SettingOutlined /> },
    ];
  }, [users, departments, projects, totalNews]);

  const isLoading =
    isLoadingUsers ||
    isLoadingDepartments ||
    isLoadingProjects ||
    isLoadingNews;

  if (isLoading) {
    return <Loading text="Загрузка статистики..." />;
  }

  const staticUsers = [
    {
      id: "1",
      name: "Иванов И.И.",
      email: "ivan@company.com",
      role: "Пользователь",
      status: "Активен",
      lastLogin: "2024-12-07",
    },
    {
      id: "2",
      name: "Петрова А.С.",
      email: "anna@company.com",
      role: "Модератор",
      status: "Активен",
      lastLogin: "2024-12-07",
    },
    {
      id: "3",
      name: "Сидоров П.В.",
      email: "petr@company.com",
      role: "Администратор",
      status: "Заблокирован",
      lastLogin: "2024-12-05",
    },
  ];

  const getRoleColor = (role: string) => {
    switch (role) {
      case "Администратор":
        return "red";
      case "Модератор":
        return "orange";
      case "Пользователь":
        return "blue";
      default:
        return "default";
    }
  };

  const getStatusColor = (status: string) => {
    return status === "Активен" ? "green" : "red";
  };

  const columns = [
    {
      title: "Пользователь",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Роль",
      dataIndex: "role",
      key: "role",
      render: (role: string) => <Tag color={getRoleColor(role)}>{role}</Tag>,
    },
    {
      title: "Статус",
      dataIndex: "status",
      key: "status",
      render: (status: string) => (
        <Tag color={getStatusColor(status)}>{status}</Tag>
      ),
    },
    {
      title: "Последний вход",
      dataIndex: "lastLogin",
      key: "lastLogin",
    },
    {
      title: "Действия",
      key: "actions",
      render: () => (
        <Space className={styles.actionButtons}>
          <Button size="small">Редактировать</Button>
          <Button size="small" danger>
            Блокировать
          </Button>
        </Space>
      ),
    },
  ];

  return (
    <div className={styles.adminPage}>
      <Title level={2}>Панель администратора</Title>

      {/* Быстрые действия */}
      <Card title="Быстрые действия" className={styles.quickActions}>
        <Row gutter={[16, 16]}>
          {isSuperAdmin && (
            <Col xs={24} sm={12} md={8}>
              <Card
                hoverable
                className={styles.actionCard}
                onClick={() => navigate("/admin/users")}
              >
                <div className={styles.actionContent}>
                  <UserOutlined className={styles.actionIcon} />
                  <div>
                    <Title level={4} className={styles.actionTitle}>
                      Управление пользователями
                    </Title>
                    <Text type="secondary">
                      Создание, редактирование и удаление пользователей
                    </Text>
                  </div>
                  <ArrowRightOutlined className={styles.arrowIcon} />
                </div>
              </Card>
            </Col>
          )}
          <Col xs={24} sm={12} md={8}>
            <Card
              hoverable
              className={styles.actionCard}
              onClick={() => navigate("/admin/departments")}
            >
              <div className={styles.actionContent}>
                <ApartmentOutlined className={styles.actionIcon} />
                <div>
                  <Title level={4} className={styles.actionTitle}>
                    Управление департаментами
                  </Title>
                  <Text type="secondary">
                    Создание, редактирование и удаление департаментов
                  </Text>
                </div>
                <ArrowRightOutlined className={styles.arrowIcon} />
              </div>
            </Card>
          </Col>
          {isSuperAdmin && (
            <Col xs={24} sm={12} md={8}>
              <Card
                hoverable
                className={styles.actionCard}
                onClick={() => navigate("/admin/projects")}
              >
                <div className={styles.actionContent}>
                  <ProjectOutlined className={styles.actionIcon} />
                  <div>
                    <Title level={4} className={styles.actionTitle}>
                      Управление проектами
                    </Title>
                    <Text type="secondary">
                      Создание, редактирование и удаление проектов
                    </Text>
                  </div>
                  <ArrowRightOutlined className={styles.arrowIcon} />
                </div>
              </Card>
            </Col>
          )}
          <Col xs={24} sm={12} md={8}>
            <Card
              hoverable
              className={styles.actionCard}
              onClick={() => navigate("/admin/news")}
            >
              <div className={styles.actionContent}>
                <SettingOutlined className={styles.actionIcon} />
                <div>
                  <Title level={4} className={styles.actionTitle}>
                    Управление новостями
                  </Title>
                  <Text type="secondary">
                    Создание, редактирование и удаление новостей
                  </Text>
                </div>
                <ArrowRightOutlined className={styles.arrowIcon} />
              </div>
            </Card>
          </Col>
        </Row>
      </Card>

      {/* Существующий контент - статистика */}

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

      <Card title="Управление пользователями" className={styles.usersTable}>
        <Table dataSource={staticUsers} columns={columns} rowKey="id" />
      </Card>
    </div>
  );
};
