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
import { useNavigate } from "react-router-dom";

import styles from "./admin-page.module.scss";

import { useDepartmentsQuery } from "@/shared/api/departments-api-service";
import { useNewsQuery } from "@/shared/api/news-api-service";
import { usePositionsQuery } from "@/shared/api/positions-api-service";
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
          {isSuperAdmin && (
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
          )}
          {isSuperAdmin && (
          <Col xs={24} sm={12} md={8}>
            <Card
              hoverable
              className={styles.actionCard}
              onClick={() => navigate("/admin/positions")}
            >
              <div className={styles.actionContent}>
                <IdcardOutlined className={styles.actionIcon} />
                <div>
                  <Title level={4} className={styles.actionTitle}>
                    Управление должностями
                  </Title>
                  <Text type="secondary">
                    Создание, редактирование и удаление должностей
                  </Text>
                </div>
                <ArrowRightOutlined className={styles.arrowIcon} />
              </div>
            </Card>
          </Col>
          )}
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
    </div>
  );
};
