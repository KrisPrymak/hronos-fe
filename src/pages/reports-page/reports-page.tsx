import {
  UsergroupAddOutlined,
  ProjectOutlined,
  CommentOutlined,
} from "@ant-design/icons";
import { Typography, Button, message } from "antd";
import { Link } from "react-router-dom";

import styles from "./reports-page.module.scss";

const { Title } = Typography;

type ReportType = "employees" | "projects" | "feedback";

export const ReportsPage = () => {
  const downloadReport = async (reportType: ReportType) => {
    try {
      message.loading({ content: "Подготовка отчета...", key: "download" });

      // Здесь будет запрос к API для скачивания отчета
      const response = await fetch(`/api/reports/${reportType}`, {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          // Добавить авторизацию при необходимости
        },
      });

      if (!response.ok) {
        throw new Error("Ошибка при скачивании отчета");
      }

      const blob = await response.blob();
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;

      // Устанавливаем имя файла
      const reportNames = {
        employees: "отчет-сотрудники",
        projects: "отчет-проекты",
        feedback: "отчет-фидбек",
      };

      link.download = `${reportNames[reportType]}-${new Date().toISOString().split("T")[0]}.xlsx`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.URL.revokeObjectURL(url);

      message.success({ content: "Отчет успешно скачан!", key: "download" });
    } catch (error) {
      console.error("Ошибка скачивания отчета:", error);
      message.error({
        content: "Ошибка при скачивании отчета",
        key: "download",
      });
    }
  };

  const reports: { type: ReportType; title: string; icon: React.ReactNode }[] =
    [
      {
        type: "employees",
        title: "Сотрудники",
        icon: <UsergroupAddOutlined />,
      },
      {
        type: "projects",
        title: "Проекты",
        icon: <ProjectOutlined />,
      },
      {
        type: "feedback",
        title: "Фидбек",
        icon: <CommentOutlined />,
      },
    ];

  return (
    <div className={styles.reportsPage}>
      <Title level={2} className={styles.pageTitle}>
        Отчеты
      </Title>

      <div className={styles.descriptionText}>
        <p>
          Выгрузите необходимый вам отчет. Если нужного отчета нет, пожалуйста,
          запросите его во вкладке <Link to="/feedback">Обратная связь</Link>.
        </p>
      </div>

      <div className={styles.reportsSection}>
        <Title level={3} className={styles.sectionTitle}>
          Доступные отчеты
        </Title>

        <div className={styles.reportsGrid}>
          {reports.map((report) => (
            <Button
              key={report.type}
              type="default"
              size="large"
              icon={report.icon}
              className={styles.reportButton}
              onClick={() => downloadReport(report.type)}
            >
              {report.title}
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};
