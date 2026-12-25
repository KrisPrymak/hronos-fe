import { useState } from "react";

import { Alert, Button, Card, DatePicker, Form, Table } from "antd";

import type { TimeReportRow } from "@/shared/api/reports-api-service/reports-types";
import type { Dayjs } from "dayjs";

import { reportsApiService } from "@/shared/api/reports-api-service";

export function TimeReport() {
  const [rows, setRows] = useState<TimeReportRow[]>();
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  async function load({ period: [start, end] }: { period: [Dayjs, Dayjs] }) {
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
      <Form layout="inline" onFinish={load} disabled={isLoading}>
        <Form.Item label="Период" name="period" rules={[{ required: true, message: "Выберите период" }]}>
          <DatePicker.RangePicker format="DD.MM.YYYY" />
        </Form.Item>
        <Button type="primary" htmlType="submit" loading={isLoading}>Сформировать отчёт</Button>
      </Form>
      {hasError && <Alert type="error" message="Не удалось сформировать отчёт" />}
      {rows && (
        <Table
          rowKey={(row) => `${row.userId}:${row.projectId}`}
          dataSource={rows}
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
