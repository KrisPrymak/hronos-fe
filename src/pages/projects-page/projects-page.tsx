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

  const getElapsedPercent = (startDate?: string, endDate?: string) => {
    if (!startDate || !endDate) return undefined;
    const start = Date.parse(startDate);
    const end = Date.parse(endDate);
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start) {
      return undefined;
    }

    const fraction = Math.max(0, Math.min(1, (Date.now() - start) / (end - start)));
    return Math.round(fraction * 100);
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
          {projects.map((project) => {
            const elapsed = getElapsedPercent(project.startDate, project.endDate);
            return (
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

                  {elapsed !== undefined && (
                    <div className={styles.progressSection}>
                      <Text type="secondary">Прошло по календарю</Text>
                      <Progress
                        aria-label="Прошедшая доля срока проекта"
                        percent={elapsed}
                        size="small"
                      />
                    </div>
                  )}

                  <div className={styles.projectStatus}>
                    {project.status && (
                      <Tag color={getStatusColor(project.status)}>
                        {getStatusText(project.status)}
                      </Tag>
                    )}
                    {(project.startDate || project.endDate) && (
                      <div className={styles.dateInfo}>
                        {project.startDate && (
                          <Text type="secondary" className={styles.dateText}>
                            Начало {new Date(project.startDate).toLocaleDateString("ru-RU")}
                          </Text>
                        )}
                        {project.endDate && (
                          <Text type="secondary" className={styles.dateText}>
                            Окончание {new Date(project.endDate).toLocaleDateString("ru-RU")}
                          </Text>
                        )}
                      </div>
                    )}
                  </div>
                </Card>
              </Col>
            );
          })}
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
