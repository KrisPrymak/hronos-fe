import {
  UserOutlined,
  SettingOutlined,
  DatabaseOutlined,
  SecurityScanOutlined,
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

const { Title, Text } = Typography;

export const AdminPage = () => {
  const navigate = useNavigate();

  const systemStats = [
    { title: "Всего пользователей", value: 156, icon: <UserOutlined /> },
    { title: "Активных сессий", value: 42, icon: <SecurityScanOutlined /> },
    {
      title: "Использование БД",
      value: 78,
      suffix: "%",
      icon: <DatabaseOutlined />,
    },
    { title: "Системных задач", value: 12, icon: <SettingOutlined /> },
  ];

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
                suffix={stat.suffix}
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
