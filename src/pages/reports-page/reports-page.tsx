import {
  UsergroupAddOutlined,
  ProjectOutlined,
  CommentOutlined,
} from "@ant-design/icons";
import { Typography, Button, message } from "antd";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import pdfMake from "pdfmake/build/pdfmake";
// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
import pdfFonts from "pdfmake/build/vfs_fonts";
import { Link } from "react-router-dom";

import styles from "./reports-page.module.scss";

import {
  useFeedbackJsonQuery,
  useProjectsJsonQuery,
  useUsersJsonQuery,
  useUsersCsvQuery,
  useProjectsCsvQuery,
  useFeedbackCsvQuery,
} from "@/shared/api";

// eslint-disable-next-line @typescript-eslint/ban-ts-comment
// @ts-ignore
pdfMake.vfs = pdfFonts.pdfMake?.vfs || pdfFonts;

const { Title } = Typography;

type ReportType = "users" | "projects" | "feedback";

const parseCsvToArray = (csv: string): string[][] => {
  const lines = csv.split("\n").filter((line) => line.trim());
  return lines.map((line) => {
    const values: string[] = [];
    let currentValue = "";
    let insideQuotes = false;

    for (let i = 0; i < line.length; i++) {
      const char = line[i];

      if (char === '"') {
        insideQuotes = !insideQuotes;
      } else if (char === "," && !insideQuotes) {
        values.push(currentValue.trim());
        currentValue = "";
      } else {
        currentValue += char;
      }
    }

    values.push(currentValue.trim());
    return values;
  });
};

export const ReportsPage = () => {
  const { usersJson } = useUsersJsonQuery();
  const { projectsJson } = useProjectsJsonQuery();
  const { feedbackJson } = useFeedbackJsonQuery();
  const { usersCsv } = useUsersCsvQuery();
  const { projectsCsv } = useProjectsCsvQuery();
  const { feedbackCsv } = useFeedbackCsvQuery();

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
    const csvDataMap: Record<ReportType, string | undefined> = {
      users: usersCsv,
      projects: projectsCsv,
      feedback: feedbackCsv,
    };

    const fileNames: Record<ReportType, string> = {
      users: "users.pdf",
      projects: "projects.pdf",
      feedback: "feedback.pdf",
    };

    const titles: Record<ReportType, string> = {
      users: "Отчет по сотрудникам",
      projects: "Отчет по проектам",
      feedback: "Отчет по фидбеку",
    };

    const csvData = csvDataMap[type];
    const fileName = fileNames[type];
    const title = titles[type];

    if (!csvData) {
      return;
    }

    try {
      const rows = parseCsvToArray(csvData);
      if (rows.length === 0) {
        message.warning("Нет данных для экспорта");
        return;
      }

      const headers = rows[0];
      const headerCount = headers.length;
      const dataRows = rows.slice(1);

      console.log("PDF Export - Headers:", headers, "Count:", headerCount);
      console.log("PDF Export - Data rows:", dataRows.length);

      // Нормализуем строки данных - приводим к одинаковому количеству колонок
      const normalizedDataRows = dataRows.map((row, index) => {
        const normalizedRow = [...row];
        const originalLength = normalizedRow.length;

        // Если строка короче заголовка - добавляем пустые ячейки
        while (normalizedRow.length < headerCount) {
          normalizedRow.push("");
        }
        // Если строка длиннее заголовка - обрезаем
        if (normalizedRow.length > headerCount) {
          normalizedRow.length = headerCount;
        }

        if (originalLength !== headerCount) {
          console.log(
            `Row ${index}: adjusted from ${originalLength} to ${headerCount} columns`,
            row
          );
        }

        return normalizedRow;
      });

      const tableBody = [
        headers.map((header) => ({
          text: header,
          style: "tableHeader",
          bold: true,
        })),
        ...normalizedDataRows.map((row) =>
          row.map((cell) => ({
            text: cell || "",
            style: "tableCell",
          }))
        ),
      ];

      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      const docDefinition = {
        content: [
          { text: title, style: "header", margin: [0, 0, 0, 20] },
          {
            table: {
              headerRows: 1,
              widths: headers.map(() => "*"),
              body: tableBody,
            },
            layout: "lightHorizontalLines",
          },
        ],
        styles: {
          header: {
            fontSize: 18,
            bold: true,
            alignment: "center",
          },
          tableHeader: {
            fillColor: "#eeeeee",
            margin: [5, 5, 5, 5],
          },
          tableCell: {
            margin: [5, 5, 5, 5],
          },
        },
        defaultStyle: {
          fontSize: 10,
        },
      };

      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-ignore
      pdfMake.createPdf(docDefinition).download(fileName);
      message.success("Отчет успешно загружен");
    } catch (error) {
      console.error("Ошибка генерации PDF:", error);
      message.error("Не удалось сгенерировать PDF отчет");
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
              onClick={() => downloadReportPDF(report.type)}
            >
              {report.title} PDF
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
};
