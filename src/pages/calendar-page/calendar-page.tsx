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
  const [selectedDate, setSelectedDate] = useState(() => dayjs());
  const selectedYear = selectedDate.year();
  const { holidays, isLoading, error } = useHolidaysQuery(selectedYear);

  const holidayMap = useMemo(() => {
    const map = new Map<string, string>();
    holidays?.forEach((holiday) => {
      map.set(holiday.date, holiday.localName);
    });
    return map;
  }, [holidays]);

  const selectedHoliday = holidayMap.get(selectedDate.format("YYYY-MM-DD"));

  const dateCellRender: CalendarProps<Dayjs>["cellRender"] = (value, { type }) => {
    const holiday = type === "date" && holidayMap.get(value.format("YYYY-MM-DD"));
    return holiday ? (
      <Badge
        className={styles.holiday}
        status="error"
        text={holiday}
        title={holiday}
      />
    ) : null;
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

  return (
    <div>
      <Title level={2}>Производственный календарь</Title>

      {!isLoading && error && (
        <Alert
          message="Внимание"
          description="Не удалось загрузить данные о праздниках из внешнего API. Отображаются базовые российские праздники."
          type="warning"
          showIcon
          closable
          style={{ marginBottom: 16 }}
        />
      )}

      {!isLoading && (!holidays || holidays.length === 0) ? (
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
          <Spin spinning={isLoading} tip="Загрузка праздников...">
            <Calendar
              value={selectedDate}
              cellRender={dateCellRender}
              onChange={setSelectedDate}
            />
            {selectedHoliday && (
              <p className={styles.selectedHoliday} role="status">
                {selectedDate.format("DD.MM.YYYY")} — {selectedHoliday}
              </p>
            )}
          </Spin>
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
