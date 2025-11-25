import {
  UsergroupAddOutlined,
  ProjectOutlined,
  CommentOutlined,
} from "@ant-design/icons";
import { Typography, Button } from "antd";
import { Link } from "react-router-dom";

import styles from "./reports-page.module.scss";

import {
  useFeedbackJsonQuery,
  useProjectsJsonQuery,
  useUsersJsonQuery,
} from "@/shared/api";

const { Title } = Typography;

type ReportType = "users" | "projects" | "feedback";

export const ReportsPage = () => {
  const { usersJson } = useUsersJsonQuery();
  const { projectsJson } = useProjectsJsonQuery();
  const { feedbackJson } = useFeedbackJsonQuery();

  // const { usersCsv } = useUsersCsvQuery();
  // const { projectsCsv } = useProjectsCsvQuery();
  // const { feedbackCsv } = useFeedbackCsvQuery();

  // const downloadReportPDF = (type: ReportType) => {
  //   let csvData: string | undefined;
  //   let fileName: string;
  //   let reportTitle: string;

  //   // Определяем данные и настройки для каждого типа отчета
  //   switch (type) {
  //     case "users":
  //       csvData = usersCsv;
  //       fileName = "Отчет_Сотрудники.pdf";
  //       reportTitle = "Отчет по сотрудникам";
  //       break;
  //     case "projects":
  //       csvData = projectsCsv;
  //       fileName = "Отчет_Проекты.pdf";
  //       reportTitle = "Отчет по проектам";
  //       break;
  //     case "feedback":
  //       csvData = feedbackCsv;
  //       fileName = "Отчет_Обратная_связь.pdf";
  //       reportTitle = "Отчет по обратной связи";
  //       break;
  //     default:
  //       message.error("Неизвестный тип отчета");
  //       return;
  //   }

  //   if (!csvData) {
  //     message.error("Данные для отчета недоступны");
  //     return;
  //   }

  //   try {
  //     // Парсим CSV данные
  //     const rows = csvData.split("\n").filter((row) => row.trim());
  //     if (rows.length === 0) {
  //       message.error("Отчет пуст");
  //       return;
  //     }

  //     const headers = rows[0].split(",").map((header) => header.trim());
  //     const data = rows
  //       .slice(1)
  //       .map((row) => row.split(",").map((cell) => cell.trim()));

  //     // Создаем документ для pdfMake
  //     const currentDate = new Date().toLocaleDateString("ru-RU");

  //     // const docDefinition = {
  //     //   pageSize: "A4",
  //     //   pageOrientation: "landscape" as const,
  //     //   pageMargins: [20, 60, 20, 40],
  //     //   header: {
  //     //     text: reportTitle,
  //     //     style: "header",
  //     //     alignment: "center" as const,
  //     //   },
  //     //   content: [
  //     //     {
  //     //       text: `Дата создания: ${currentDate}`,
  //     //       style: "subheader",
  //     //       alignment: "center" as const,
  //     //       margin: [0, 0, 0, 20],
  //     //     },
  //     //     {
  //     //       table: {
  //     //         headerRows: 1,
  //     //         widths: Array(headers.length).fill("*"),
  //     //         body: [
  //     //           // Заголовки
  //     //           headers.map((header) => ({
  //     //             text: header,
  //     //             style: "tableHeader",
  //     //           })),
  //     //           // Данные
  //     //           ...data.map((row) =>
  //     //             row.map((cell) => ({
  //     //               text: cell,
  //     //               style: "tableCell",
  //     //             }))
  //     //           ),
  //     //         ],
  //     //       },
  //     //       layout: {
  //     //         fillColor: (rowIndex: number) => {
  //     //           return rowIndex === 0
  //     //             ? "#1890ff"
  //     //             : rowIndex % 2 === 0
  //     //               ? "#f5f5f5"
  //     //               : null;
  //     //         },
  //     //         hLineWidth: () => 0.5,
  //     //         vLineWidth: () => 0.5,
  //     //         hLineColor: () => "#d9d9d9",
  //     //         vLineColor: () => "#d9d9d9",
  //     //       },
  //     //     },
  //     //   ],
  //     //   styles: {
  //     //     header: {
  //     //       fontSize: 18,
  //     //       bold: true,
  //     //       color: "#1890ff",
  //     //       margin: [0, 10, 0, 10],
  //     //     },
  //     //     subheader: {
  //     //       fontSize: 12,
  //     //       color: "#666666",
  //     //     },
  //     //     tableHeader: {
  //     //       bold: true,
  //     //       fontSize: 10,
  //     //       color: "#ffffff",
  //     //       alignment: "center" as const,
  //     //     },
  //     //     tableCell: {
  //     //       fontSize: 9,
  //     //       color: "#262626",
  //     //       alignment: "center" as const,
  //     //     },
  //     //   },
  //     //   defaultStyle: {
  //     //     font: "Roboto",
  //     //   },
  //     // };

  //     // Генерируем и скачиваем PDF
  //     message.success("PDF отчет успешно скачан");
  //   } catch (error) {
  //     console.error("Ошибка при создании PDF:", error);
  //     message.error("Ошибка при создании PDF отчета");
  //   }
  // };

  const downloadReportJSON = (type: ReportType) => {
    const jsonDataMap: Record<ReportType, string | undefined> = {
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
      link.href = URL.createObjectURL(blob);
      link.download = fileName;
      link.click();
    } else {
      console.error("Invalid report type or empty data");
    }
  };

  const reports: { type: ReportType; title: string; icon: React.ReactNode }[] =
    [
      {
        type: "users",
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
              onClick={() => downloadReportJSON(report.type)}
            >
              {report.title} JSON
            </Button>
          ))}
        </div>
        <div className={styles.reportsGrid}>
          {reports.map((report) => (
            <Button
              key={report.type}
              type="default"
              size="large"
              icon={report.icon}
              className={styles.reportButton}
            >
              {report.title} PDF
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};
