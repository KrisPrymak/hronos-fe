import { Typography, Calendar, Badge, Card, List } from "antd";

import styles from "./calendar-page.module.scss";

import type { CalendarProps } from "antd";
import type { Dayjs } from "dayjs";

const { Title } = Typography;

export const CalendarPage = () => {
  const getListData = (value: Dayjs) => {
    let listData;
    switch (value.date()) {
      case 8:
        listData = [
          { type: "warning", content: "Планерка" },
          { type: "success", content: "Завершение проекта" },
        ];
        break;
      case 10:
        listData = [{ type: "warning", content: "Встреча с клиентом" }];
        break;
      case 15:
        listData = [{ type: "error", content: "Дедлайн проекта" }];
        break;
      default:
    }
    return listData || [];
  };

  const dateCellRender: CalendarProps<Dayjs>["dateCellRender"] = (value) => {
    const listData = getListData(value);
    return (
      <ul className={styles.eventList}>
        {listData.map((item, index) => (
          <li key={index}>
            <Badge
              status={
                item.type as
                  | "success"
                  | "processing"
                  | "default"
                  | "error"
                  | "warning"
              }
              text={item.content}
            />
          </li>
        ))}
      </ul>
    );
  };

  const upcomingEvents = [
    { date: "2024-12-08", event: "Планерка команды", type: "meeting" },
    { date: "2024-12-10", event: "Встреча с клиентом", type: "client" },
    { date: "2024-12-15", event: "Дедлайн проекта", type: "deadline" },
  ];

  return (
    <div>
      <Title level={2}>Производственный календарь</Title>

      <div className={styles.calendarContainer}>
        <div className={styles.calendarSection}>
          <Calendar dateCellRender={dateCellRender} />
        </div>

        <Card title="Ближайшие события" className={styles.eventsCard}>
          <List
            dataSource={upcomingEvents}
            renderItem={(item) => (
              <List.Item>
                <div>
                  <div className={styles.eventTitle}>{item.event}</div>
                  <div className={styles.eventDate}>{item.date}</div>
                </div>
              </List.Item>
            )}
          />
        </Card>
      </div>
    </div>
  );
};
