import { useMemo, useState } from "react";

import { Typography, Calendar, Badge, Card, List, Spin, Alert } from "antd";
import dayjs from "dayjs";
import "dayjs/locale/ru";

import styles from "./calendar-page.module.scss";

import type { CalendarProps } from "antd";
import type { Dayjs } from "dayjs";

import { useHolidaysQuery } from "@/shared/api/holidays-api-service";

dayjs.locale("ru");

const { Title } = Typography;

export const CalendarPage = () => {
  const [selectedYear, setSelectedYear] = useState(dayjs().year());
  const { holidays, isLoading, error } = useHolidaysQuery(selectedYear);

  const holidayMap = useMemo(() => {
    const map = new Map<string, string>();
    holidays?.forEach((holiday) => {
      map.set(holiday.date, holiday.localName);
    });
    return map;
  }, [holidays]);

  const getListData = (value: Dayjs) => {
    const dateStr = value.format("YYYY-MM-DD");
    const listData = [];

    if (holidayMap.has(dateStr)) {
      listData.push({
        type: "error",
        content: holidayMap.get(dateStr)!,
      });
    }

    return listData;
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

  const upcomingHolidays = useMemo(() => {
    if (!holidays) return [];
    
    const today = dayjs();
    return holidays
      .filter((holiday) => {
        const holidayDate = dayjs(holiday.date);
        return holidayDate.isAfter(today) || holidayDate.isSame(today, "day");
      })
      .slice(0, 5)
      .map((holiday) => ({
        date: holiday.date,
        event: holiday.localName,
        name: holiday.name,
      }));
  }, [holidays]);

  const handlePanelChange = (value: Dayjs) => {
    const year = value.year();
    if (year !== selectedYear) {
      setSelectedYear(year);
    }
  };

  if (isLoading) {
    return (
      <div>
        <Title level={2}>Производственный календарь</Title>
        <div style={{ textAlign: "center", padding: "50px" }}>
          <Spin size="large" tip="Загрузка праздников..." />
        </div>
      </div>
    );
  }

  return (
    <div>
      <Title level={2}>Производственный календарь</Title>

      {error && (
        <Alert
          message="Внимание"
          description="Не удалось загрузить данные о праздниках из внешнего API. Отображаются базовые российские праздники."
          type="warning"
          showIcon
          closable
          style={{ marginBottom: 16 }}
        />
      )}

      {!holidays || holidays.length === 0 ? (
        <Alert
          message="Данные недоступны"
          description="Не удалось загрузить информацию о праздниках. Пожалуйста, попробуйте позже."
          type="info"
          showIcon
          style={{ marginBottom: 16 }}
        />
      ) : null}

      <div className={styles.calendarContainer}>
        <div className={styles.calendarSection}>
          <Calendar 
            dateCellRender={dateCellRender} 
            onPanelChange={handlePanelChange}
          />
        </div>

        <Card title="Ближайшие праздники" className={styles.eventsCard}>
          <List
            dataSource={upcomingHolidays}
            locale={{ emptyText: "Нет ближайших праздников" }}
            renderItem={(item) => (
              <List.Item>
                <div>
                  <div className={styles.eventTitle}>{item.event}</div>
                  <div className={styles.eventDate}>
                    {dayjs(item.date).format("DD MMMM YYYY")}
                  </div>
                </div>
              </List.Item>
            )}
          />
        </Card>
      </div>
    </div>
  );
};
