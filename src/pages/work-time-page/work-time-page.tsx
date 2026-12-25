import { useState, useMemo } from "react";

import {
  ClockCircleOutlined,
  PlusOutlined,
  EditOutlined,
  DeleteOutlined,
} from "@ant-design/icons";
import {
  Typography,
  Card,
  Button,
  Table,
  Statistic,
  Row,
  Col,
  Modal,
  Form,
  DatePicker,
  InputNumber,
  Select,
  Popconfirm,
  Empty,
} from "antd";
import dayjs from "dayjs";

import type { TimeTracking } from "@/shared/api/time-tracking-api-service/time-tracking-types";
import type { ColumnsType } from "antd/es/table";
import type { Dayjs } from "dayjs";

import { useProjectsQuery } from "@/shared/api/projects-api-service";
import { useTimeTrackingMutations } from "@/shared/api/time-tracking-api-service";
import { useMyTimeTrackingQuery } from "@/shared/api/time-tracking-api-service/hooks/use-time-tracking-api";
import { Loading } from "@/shared/components";

const { Title } = Typography;
const { Option } = Select;

export const WorkTimePage = () => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [recordToEdit, setRecordToEdit] = useState<TimeTracking | null>(null);
  const [createForm] = Form.useForm();
  const [editForm] = Form.useForm();

  const { timeTracking, isLoading } = useMyTimeTrackingQuery();
  const { createTimeTracking, updateTimeTracking, deleteTimeTracking } =
    useTimeTrackingMutations();
  const { projects, isLoading: isLoadingProjects } = useProjectsQuery();

  const statistics = useMemo(() => {
    if (!timeTracking) return { today: 0, thisWeek: 0, thisMonth: 0, total: 0 };

    const now = dayjs();
    const today = now.startOf("day");
    const weekStart = now.locale("ru").startOf("week");
    const monthStart = now.startOf("month");

    const stats = timeTracking.reduce(
      (acc, record) => {
        const recordDate = dayjs(record.date);
        // Конвертируем в число, чтобы избежать конкатенации строк
        const hours = Number(record.hours) || 0;

        if (recordDate.isSame(today, "day")) {
          acc.today += hours;
        }
        if (!recordDate.isBefore(weekStart, "day") && !recordDate.isAfter(today, "day")) {
          acc.thisWeek += hours;
        }
        if (!recordDate.isBefore(monthStart, "day") && !recordDate.isAfter(today, "day")) {
          acc.thisMonth += hours;
        }
        acc.total += hours;

        return acc;
      },
      { today: 0, thisWeek: 0, thisMonth: 0, total: 0 }
    );

    return stats;
  }, [timeTracking]);

  const handleCreateRecord = async (values: {
    date: Dayjs;
    hours: number;
    projectId: number;
  }) => {
    await createTimeTracking({
      date: values.date.format("YYYY-MM-DD"),
      hours: values.hours,
      projectId: values.projectId,
    });
    setIsCreateModalOpen(false);
    createForm.resetFields();
  };

  const handleEditClick = (record: TimeTracking) => {
    setRecordToEdit(record);
    editForm.setFieldsValue({
      date: dayjs(record.date),
      hours: record.hours,
    });
    setIsEditModalOpen(true);
  };

  const handleUpdateRecord = async (values: { date: Dayjs; hours: number }) => {
    if (!recordToEdit) return;

    await updateTimeTracking({
      id: recordToEdit.id,
      data: {
        date: values.date.format("YYYY-MM-DD"),
        hours: values.hours,
      },
    });
    setIsEditModalOpen(false);
    setRecordToEdit(null);
    editForm.resetFields();
  };

  const handleDeleteClick = async (id: number) => {
    await deleteTimeTracking(id);
  };

  const columns: ColumnsType<TimeTracking> = [
    {
      title: "Дата",
      dataIndex: "date",
      key: "date",
      render: (date: string) => dayjs(date).format("DD.MM.YYYY"),
      sorter: (a: TimeTracking, b: TimeTracking) =>
        dayjs(a.date).unix() - dayjs(b.date).unix(),
      defaultSortOrder: "descend" as const,
      responsive: ["xs", "sm", "md", "lg", "xl"],
    },
    {
      title: "Проект",
      dataIndex: "projectId",
      key: "projectId",
      render: (projectId: number) => {
        const project = projects?.find((p) => p.id === projectId);
        return project?.name || `Проект #${projectId}`;
      },
      responsive: ["sm", "md", "lg", "xl"],
    },
    {
      title: "Часы",
      dataIndex: "hours",
      key: "hours",
      render: (hours: number) => {
        // Конвертируем в число и отображаем без десятичных, если целое
        const numHours = Number(hours) || 0;
        return `${Number.isInteger(numHours) ? numHours : numHours.toFixed(1)} ч`;
      },
      responsive: ["xs", "sm", "md", "lg", "xl"],
    },
    {
      title: "Действия",
      key: "actions",
      render: (_: unknown, record: TimeTracking) => (
        <div style={{ display: "flex", gap: "8px" }}>
          <Button
            size="small"
            icon={<EditOutlined />}
            onClick={() => handleEditClick(record)}
          />
          <Popconfirm
            title="Удалить запись?"
            description="Вы уверены, что хотите удалить эту запись времени?"
            onConfirm={() => handleDeleteClick(record.id)}
            okText="Удалить"
            cancelText="Отмена"
            okButtonProps={{ danger: true }}
          >
            <Button size="small" danger icon={<DeleteOutlined />} />
          </Popconfirm>
        </div>
      ),
      responsive: ["xs", "sm", "md", "lg", "xl"],
    },
  ];

  if (isLoading || isLoadingProjects) {
    return <Loading text="Загрузка данных..." />;
  }

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
        }}
      >
        <Title level={2} style={{ margin: 0 }}>
          Мое рабочее время
        </Title>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          onClick={() => setIsCreateModalOpen(true)}
        >
          Добавить запись
        </Button>
      </div>

      <Row gutter={[16, 16]} style={{ marginBottom: 24 }}>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Сегодня"
              value={Math.round(statistics.today)}
              precision={0}
              suffix="ч"
              prefix={<ClockCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="На этой неделе"
              value={Math.round(statistics.thisWeek)}
              precision={0}
              suffix="ч"
              prefix={<ClockCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="В этом месяце"
              value={Math.round(statistics.thisMonth)}
              precision={0}
              suffix="ч"
              prefix={<ClockCircleOutlined />}
            />
          </Card>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Card>
            <Statistic
              title="Всего"
              value={Math.round(statistics.total)}
              precision={0}
              suffix="ч"
              prefix={<ClockCircleOutlined />}
            />
          </Card>
        </Col>
      </Row>

      <Card title="История записей времени">
        {timeTracking && timeTracking.length > 0 ? (
          <Table
            dataSource={timeTracking}
            columns={columns}
            rowKey="id"
            pagination={{ pageSize: 10 }}
            scroll={{ x: "max-content" }}
          />
        ) : (
          <Empty description="Нет записей времени. Добавьте первую запись!" />
        )}
      </Card>

      {/* Модальное окно создания записи */}
      <Modal
        title="Добавить запись времени"
        open={isCreateModalOpen}
        onCancel={() => {
          setIsCreateModalOpen(false);
          createForm.resetFields();
        }}
        footer={null}
      >
        <Form
          form={createForm}
          layout="vertical"
          onFinish={handleCreateRecord}
          initialValues={{ date: dayjs(), hours: 8 }}
        >
          <Form.Item
            label="Дата"
            name="date"
            rules={[{ required: true, message: "Выберите дату" }]}
          >
            <DatePicker style={{ width: "100%" }} format="DD.MM.YYYY" />
          </Form.Item>

          <Form.Item
            label="Проект"
            name="projectId"
            rules={[{ required: true, message: "Выберите проект" }]}
          >
            <Select placeholder="Выберите проект">
              {projects?.map((project) => (
                <Option key={project.id} value={project.id}>
                  {project.name}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            label="Количество часов"
            name="hours"
            rules={[
              { required: true, message: "Введите количество часов" },
              {
                type: "number",
                min: 1,
                max: 23,
                message: "От 1 до 23 часов",
              },
              {
                validator: (_, value) => {
                  if (value && !Number.isInteger(value)) {
                    return Promise.reject(new Error("Только целые числа"));
                  }
                  return Promise.resolve();
                },
              },
            ]}
          >
            <InputNumber
              style={{ width: "100%" }}
              min={1}
              max={23}
              step={1}
              placeholder="8"
              precision={0}
            />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: "right" }}>
            <Button
              onClick={() => {
                setIsCreateModalOpen(false);
                createForm.resetFields();
              }}
              style={{ marginRight: 8 }}
            >
              Отмена
            </Button>
            <Button type="primary" htmlType="submit">
              Создать
            </Button>
          </Form.Item>
        </Form>
      </Modal>

      {/* Модальное окно редактирования записи */}
      <Modal
        title="Редактировать запись времени"
        open={isEditModalOpen}
        onCancel={() => {
          setIsEditModalOpen(false);
          setRecordToEdit(null);
          editForm.resetFields();
        }}
        footer={null}
      >
        <Form form={editForm} layout="vertical" onFinish={handleUpdateRecord}>
          <Form.Item
            label="Дата"
            name="date"
            rules={[{ required: true, message: "Выберите дату" }]}
          >
            <DatePicker style={{ width: "100%" }} format="DD.MM.YYYY" />
          </Form.Item>

          <Form.Item
            label="Количество часов"
            name="hours"
            rules={[
              { required: true, message: "Введите количество часов" },
              {
                type: "number",
                min: 1,
                max: 23,
                message: "От 1 до 23 часов",
              },
              {
                validator: (_, value) => {
                  if (value && !Number.isInteger(value)) {
                    return Promise.reject(new Error("Только целые числа"));
                  }
                  return Promise.resolve();
                },
              },
            ]}
          >
            <InputNumber
              style={{ width: "100%" }}
              min={1}
              max={23}
              step={1}
              placeholder="8"
              precision={0}
            />
          </Form.Item>

          <Form.Item style={{ marginBottom: 0, textAlign: "right" }}>
            <Button
              onClick={() => {
                setIsEditModalOpen(false);
                setRecordToEdit(null);
                editForm.resetFields();
              }}
              style={{ marginRight: 8 }}
            >
              Отмена
            </Button>
            <Button type="primary" htmlType="submit">
              Сохранить
            </Button>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};
