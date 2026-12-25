import {
  UsergroupAddOutlined,
  ProjectOutlined,
  CommentOutlined,
} from "@ant-design/icons";
import { Alert, App, Typography, Button, Card, Space } from "antd";
import { Link } from "react-router-dom";

import { downloadPdf } from "./download-pdf";
import { TimeReport } from "./time-report";

import styles from "./reports-page.module.scss";

import {
  useFeedbackJsonQuery,
  useProjectsJsonQuery,
  useUsersJsonQuery,
} from "@/shared/api";

const { Title } = Typography;

type ReportType = "users" | "projects" | "feedback";

export const ReportsPage = () => {
  const { message } = App.useApp();
  const { usersJson, isLoading: usersLoading, error: usersError } = useUsersJsonQuery();
  const { projectsJson, isLoading: projectsLoading, error: projectsError } = useProjectsJsonQuery();
  const { feedbackJson, isLoading: feedbackLoading, error: feedbackError } = useFeedbackJsonQuery();

  const downloadReportJSON = (type: ReportType) => {
    const jsonDataMap = {
      users: usersJson,
      projects: projectsJson,
      feedback: feedbackJson,
    };

    const fileNames: Record<ReportType, string> = {
      users: "users.json",
      projects: "projects.json",
      feedback: "feedback.json",
    };

    const jsonData = jsonDataMap[type];
    const fileName = fileNames[type];

    if (jsonData && fileName) {
      const link = document.createElement("a");
      // Преобразуем данные в строку JSON перед созданием Blob
      const blob = new Blob([JSON.stringify(jsonData, null, 2)], {
        type: "application/json",
      });
      const url = URL.createObjectURL(blob);
      link.href = url;
      link.download = fileName;
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    }
  };

  const downloadReportPDF = async (type: ReportType) => {
    const data = {
      users: {
        title: "Отчет по сотрудникам",
        headers: ["ID", "Имя", "Email", "Департамент"],
        rows: usersJson?.map((row) => [
          row.id, row.name, row.email, row.department?.name ?? "Не указан",
        ]),
      },
      projects: {
        title: "Отчет по проектам",
        headers: ["ID", "Название", "Описание"],
        rows: projectsJson?.map((row) => [row.id, row.name, row.description ?? ""]),
      },
      feedback: {
        title: "Отчет по отзывам",
        headers: ["ID", "Сотрудник", "Рейтинг", "Текст", "Прочитан", "Дата"],
        rows: feedbackJson?.map((row) => [
          row.id, row.user?.name ?? "Неизвестно", row.rating, row.text,
          row.isRead ? "Да" : "Нет", row.createdAt.slice(0, 10),
        ]),
      },
    }[type];

    if (!data.rows?.length) {
      message.warning("Нет данных для экспорта");
      return;
    }

    try {
      await downloadPdf(`${type}.pdf`, data.title, data.headers, data.rows);
      message.success("Отчет скачан");
    } catch {
      message.error("Не удалось сформировать PDF-отчет");
    }
  };

  const reportState = {
    users: { data: usersJson, loading: usersLoading, error: usersError },
    projects: { data: projectsJson, loading: projectsLoading, error: projectsError },
    feedback: { data: feedbackJson, loading: feedbackLoading, error: feedbackError },
  };

  const reports: { type: ReportType; title: string; icon: React.ReactNode }[] =
    [
      {
        type: "users",
        title: "Сотрудники",
        icon: <UsergroupAddOutlined aria-hidden="true" />,
      },
      {
        type: "projects",
        title: "Проекты",
        icon: <ProjectOutlined aria-hidden="true" />,
      },
      {
        type: "feedback",
        title: "Отзывы",
        icon: <CommentOutlined aria-hidden="true" />,
      },
    ];

  return (
    <div className={styles.reportsPage}>
      <Title level={2} className={styles.pageTitle}>
        Отчеты
      </Title>

      <div className={styles.descriptionText}>
        <p>
          Если нужного отчёта нет, запросите его через <Link to="/feedback">обратную связь</Link>.
        </p>
      </div>

      <TimeReport />

      <div className={styles.reportsSection}>
        <Title level={3} className={styles.sectionTitle}>
          Доступные отчеты
        </Title>

        <div className={styles.reportsGrid}>
          {reports.map(({ type, title, icon }) => {
            const { data, error, loading } = reportState[type];
            return (
              <Card
                key={type}
                size="small"
                title={<Space>{icon}{title}</Space>}
                role="group"
                aria-label={title}
              >
                {error && (
                  <Alert
                    type="error"
                    showIcon
                    message={`Не удалось загрузить отчет «${title}»`}
                    className={styles.reportError}
                  />
                )}
                <div className={styles.reportFormats}>
                  <Button
                    size="large"
                    aria-label={`${title} JSON`}
                    loading={loading}
                    disabled={!data}
                    onClick={() => downloadReportJSON(type)}
                  >
                    JSON
                  </Button>
                  <Button
                    size="large"
                    aria-label={`${title} PDF`}
                    loading={loading}
                    disabled={!data}
                    onClick={() => void downloadReportPDF(type)}
                  >
                    PDF
                  </Button>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};
