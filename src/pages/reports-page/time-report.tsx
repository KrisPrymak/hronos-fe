import { useState } from "react";

import { Alert, Button, Card, DatePicker, Form, Table } from "antd";

import styles from "./time-report.module.scss";

import type { TimeReportRow } from "@/shared/api/reports-api-service/reports-types";
import type { Dayjs } from "dayjs";

import { reportsApiService } from "@/shared/api/reports-api-service";
import { useMediaQuery } from "$shared/hooks/use-media-query";

type Period = [Dayjs | null, Dayjs | null];

function PeriodPicker({
  id,
  value,
  onChange,
}: {
  id?: string;
  value?: Period | null;
  onChange?: (period: Period | null) => void;
}) {
  const compact = useMediaQuery("(width < 720px)");
  const [start, end] = value ?? [null, null];

  if (compact) {
    return (
      <div className={styles.dates}>
        <DatePicker
          id={id}
          aria-label="Начальная дата"
          placeholder="Начальная дата"
          format="DD.MM.YYYY"
          value={start}
          disabledDate={(date) => Boolean(end && date.isAfter(end, "day"))}
          onChange={(date) => onChange?.([date, end])}
        />
        <DatePicker
          aria-label="Конечная дата"
          placeholder="Конечная дата"
          format="DD.MM.YYYY"
          value={end}
          disabledDate={(date) => Boolean(start && date.isBefore(start, "day"))}
          onChange={(date) => onChange?.([start, date])}
        />
      </div>
    );
  }

  return (
    <DatePicker.RangePicker
      id={id ? { start: id } : undefined}
      format="DD.MM.YYYY"
      value={value}
      onChange={onChange}
      allowEmpty={[true, true]}
    />
  );
}

export function TimeReport() {
  const [rows, setRows] = useState<TimeReportRow[]>();
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  async function load({ period }: { period: Period }) {
    const [start, end] = period;
    if (!start || !end) return;
    setIsLoading(true);
    setHasError(false);
    setRows(undefined);
    try {
      const report = await reportsApiService.getTimeReport(
        start.format("YYYY-MM-DD"),
        end.format("YYYY-MM-DD")
      );
      setRows(report ?? []);
    } catch {
      setHasError(true);
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card title="Рабочее время за период">
      <Form layout="vertical" className={styles.form} onFinish={load} disabled={isLoading}>
        <Form.Item
          label="Период"
          name="period"
          required
          rules={[{
            validator: (_, period: Period | null | undefined) => {
              if (!period?.[0] || !period[1]) {
                return Promise.reject(new Error("Выберите период"));
              }
              return Promise.resolve();
            },
          }]}
        >
          <PeriodPicker />
        </Form.Item>
        <Button type="primary" htmlType="submit" loading={isLoading}>Сформировать отчёт</Button>
      </Form>
      {hasError && <Alert type="error" message="Не удалось сформировать отчёт" />}
      {rows && (
        <Table
          rowKey={(row) => `${row.userId}:${row.projectId}`}
          dataSource={rows}
          scroll={{ x: "max-content" }}
          locale={{ emptyText: "За выбранный период часов нет" }}
          columns={[
            { title: "Сотрудник", dataIndex: "employee" },
            { title: "Проект", dataIndex: "project" },
            { title: "Часы", dataIndex: "hours" },
          ]}
        />
      )}
    </Card>
  );
}
