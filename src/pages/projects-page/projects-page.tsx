import { ProjectOutlined } from "@ant-design/icons";
import { Typography, Card, Row, Col, Progress, Tag, Empty, Alert, Button } from "antd";

import styles from "./projects-page.module.scss";

import { useProjectsQuery } from "@/shared/api/projects-api-service/hooks";
import { Loading } from "@/shared/components";

const { Title, Text } = Typography;

export const ProjectsPage = () => {
  const { projects, isLoading, error, reload } = useProjectsQuery();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "blue";
      case "completed":
        return "green";
      case "paused":
        return "orange";
      case "cancelled":
        return "red";
      default:
        return "default";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "Активный";
      case "completed":
        return "Завершен";
      case "paused":
        return "Приостановлен";
      case "cancelled":
        return "Отменен";
      default:
        return status;
    }
  };

  const getProgressFromDates = (startDate: string, endDate?: string) => {
    if (!endDate) return 50; // Если нет даты окончания, показываем 50%

    const start = new Date(startDate).getTime();
    const end = new Date(endDate).getTime();
    const now = new Date().getTime();

    if (now < start) return 0;
    if (now > end) return 100;

    const total = end - start;
    const passed = now - start;

    return Math.round((passed / total) * 100);
  };

  if (isLoading) {
    return <Loading text="Загрузка проектов..." />;
  }

  return (
    <div>
      <Title level={2}>Проектная деятельность</Title>

      {error && (
        <Alert
          type="error"
          showIcon
          message="Не удалось загрузить проекты"
          action={<Button onClick={() => void reload()}>Повторить</Button>}
        />
      )}
      {projects && projects.length > 0 ? (
        <Row gutter={[16, 16]}>
          {projects?.map((project) => (
            <Col key={project.id} xs={24} sm={12} xl={8}>
              <Card
                title={project.name}
                extra={<ProjectOutlined />}
                className={styles.projectCard}
              >
                <div className={styles.projectDescription}>
                  <Text type="secondary">
                    {project.description || "Без описания"}
                  </Text>
                </div>

                {project.startDate && (
                <div className={styles.progressSection}>
                  <Text type="secondary">Прогресс</Text>
                  <Progress
                    percent={getProgressFromDates(
                      project.startDate,
                      project.endDate
                    )}
                    size="small"
                  />
                </div>
                )}

                {project.status && (
                <div className={styles.projectStatus}>
                  <Tag color={getStatusColor(project.status)}>
                    {getStatusText(project.status)}
                  </Tag>
                    {project.startDate && (
                  <div className={styles.dateInfo}>
                    <Text type="secondary" className={styles.dateText}>
                      Начало:{" "}
                          {new Date(project.startDate).toLocaleDateString(
                            "ru-RU"
                          )}
                    </Text>
                    {project.endDate && (
                      <Text type="secondary" className={styles.dateText}>
                        Окончание:{" "}
                            {new Date(project.endDate).toLocaleDateString(
                              "ru-RU"
                            )}
                      </Text>
                        )}
                      </div>
                    )}
                  </div>
                )}
              </Card>
            </Col>
          ))}
        </Row>
      ) : !error && (
        <Empty
          image={Empty.PRESENTED_IMAGE_SIMPLE}
          description={
            <span>
              <Text type="secondary">Проекты не найдены</Text>
              <br />
              <Text type="secondary">
                Обратитесь к администратору для создания проектов
              </Text>
            </span>
          }
        />
      )}
    </div>
  );
};
