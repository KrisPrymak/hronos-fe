import { useState } from "react";

import {
  ProjectOutlined,
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
  ArrowLeftOutlined,
} from "@ant-design/icons";
import {
  Typography,
  Card,
  Row,
  Col,
  Button,
  Space,
  Alert,
  Empty,
  Modal,
  Form,
  Input,
  Select,
  DatePicker,
  Popconfirm,
  Tag,
} from "antd";
import dayjs, { type Dayjs } from "dayjs";
import { useNavigate } from "react-router-dom";

import styles from "./admin-page.module.scss";

import type {
  Project,
  CreateUpdateProjectDto,
} from "@/shared/api/projects-api-service/projects-types";

import {
  useProjectsQuery,
  useProjectsMutations,
} from "@/shared/api/projects-api-service/hooks";

const { Title, Text } = Typography;
const { Option } = Select;

type ProjectFormValues = {
  name: string;
  description?: string;
  status: "active" | "completed" | "paused" | "cancelled";
  startDate: Dayjs | null;
  endDate?: Dayjs | null;
};

export const AdminProjectsPage = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string>("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [projectToEdit, setProjectToEdit] = useState<Project | null>(null);
  const [createForm] = Form.useForm<ProjectFormValues>();
  const [editForm] = Form.useForm<ProjectFormValues>();

  const { projects } = useProjectsQuery();
  const { createProject, updateProject, deleteProject } =
    useProjectsMutations();

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "blue";
      case "completed":
        return "green";
      case "paused":
        return "orange";
      case "cancelled":
        return "red";
      default:
        return "default";
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case "active":
        return "Активный";
      case "completed":
        return "Завершен";
      case "paused":
        return "Приостановлен";
      case "cancelled":
        return "Отменен";
      default:
        return status;
    }
  };

  const handleEditClick = (project: Project) => {
    setProjectToEdit(project);
    editForm.setFieldsValue({
      name: project.name || "",
      description: project.description || "",
      status: project.status || "active",
      startDate: project.startDate ? dayjs(project.startDate) : null,
      endDate: project.endDate ? dayjs(project.endDate) : null,
    });
    setIsEditModalOpen(true);
  };

  const handleDeleteClick = async (project: Project) => {
    await deleteProject(project.id);
  };

  const handleCreateProject = async (values: ProjectFormValues) => {
    const createData: CreateUpdateProjectDto = {
      name: values.name,
      description: values.description,
      status: values.status,
      startDate: values.startDate?.toISOString(),
      endDate: values.endDate?.toISOString(),
    };

    await createProject(createData);
    setIsCreateModalOpen(false);
    createForm.resetFields();
  };

  const handleUpdateProject = async (values: ProjectFormValues) => {
    if (projectToEdit) {
      const updateData: CreateUpdateProjectDto = {
        name: values.name,
        description: values.description,
        status: values.status,
        startDate: values.startDate?.toISOString(),
        endDate: values.endDate?.toISOString(),
      };

      await updateProject({ id: projectToEdit.id, data: updateData });
      setIsEditModalOpen(false);
      editForm.resetFields();
      setProjectToEdit(null);
    }
  };

  return (
    <div className={styles.adminPage}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <Button
            type="text"
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate("/admin")}
            className={styles.backButton}
          >
            Назад к панели администратора
          </Button>
          <div>
            <Title level={2}>Управление проектами</Title>
            <Text type="secondary">
              Создание, редактирование и архивирование проектов
            </Text>
          </div>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          size="large"
          onClick={() => setIsCreateModalOpen(true)}
        >
          Создать проект
        </Button>
      </div>

      {error && (
        <Alert
          message="Ошибка"
          description={error}
          type="error"
          closable
          className={styles.alert}
          onClose={() => setError("")}
          showIcon
        />
      )}

      {projects && projects.length > 0 ? (
        <Row gutter={[16, 16]}>
          {projects.map((project) => (
            <Col key={project.id} xs={24} sm={12} lg={8} xl={6}>
              <Card
                hoverable
                actions={[
                  <Button
                    key="edit"
                    type="text"
                    icon={<EditOutlined aria-hidden="true" />}
                    aria-label={`Редактировать «${project.name}»`}
                    className={styles.cardAction}
                    onClick={() => handleEditClick(project)}
                  />,
                  <Popconfirm
                    key="delete"
                    title="Архивировать проект?"
                    description="Это действие нельзя отменить"
                    onConfirm={() => handleDeleteClick(project)}
                    okText="Архивировать"
                    cancelText="Отмена"
                  >
                    <Button
                      type="text"
                      danger
                      icon={<DeleteOutlined aria-hidden="true" />}
                      aria-label={`Архивировать «${project.name}»`}
                      className={styles.cardAction}
                    />
                  </Popconfirm>,
                ]}
                className={styles.userCard}
              >
                <Card.Meta
                  avatar={<ProjectOutlined className={styles.projectIcon} />}
                  title={
                    <div className={styles.cardTitle}>
                      <Text strong className={styles.projectName}>
                        {project.name}
                      </Text>
                    </div>
                  }
                  description={
                    <Space
                      direction="vertical"
                      className={styles.cardDescription}
                      size="small"
                    >
                      <Text type="secondary">
                        {project.description || "Без описания"}
                      </Text>
                      {project.status && (
                        <Tag color={getStatusColor(project.status)}>
                          {getStatusText(project.status)}
                        </Tag>
                      )}
                      {project.startDate && (
                        <Text type="secondary" className={styles.dateText}>
                          Начало:{" "}
                          {new Date(project.startDate).toLocaleDateString(
                            "ru-RU"
                          )}
                        </Text>
                      )}
                      {project.endDate && (
                        <Text type="secondary" className={styles.dateText}>
                          Окончание:{" "}
                          {new Date(project.endDate).toLocaleDateString(
                            "ru-RU"
                          )}
                        </Text>
                      )}
                    </Space>
                  }
                />
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <div className={styles.emptyContainer}>
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={
              <span>
                <Text type="secondary" className={styles.emptyTitle}>
                  Проекты не найдены
                </Text>
                <br />
                <Text type="secondary">
                  Создайте первый проект для начала работы
                </Text>
              </span>
            }
          >
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setIsCreateModalOpen(true)}
            >
              Создать проект
            </Button>
          </Empty>
        </div>
      )}

      {/* Модальное окно создания проекта */}
      <Modal
        title="Создать проект"
        open={isCreateModalOpen}
        onCancel={() => {
          setIsCreateModalOpen(false);
          createForm.resetFields();
        }}
        footer={null}
        destroyOnClose
      >
        <Form
          form={createForm}
          layout="vertical"
          onFinish={handleCreateProject}
          className={styles.form}
        >
          <Form.Item
            label="Название проекта"
            name="name"
            rules={[
              { required: true, message: "Введите название проекта" },
              { min: 2, message: "Минимум 2 символа" },
            ]}
          >
            <Input placeholder="Введите название проекта" />
          </Form.Item>

          <Form.Item
            label="Описание"
            name="description"
            rules={[{ max: 500, message: "Максимум 500 символов" }]}
          >
            <Input.TextArea
              placeholder="Описание проекта (необязательно)"
              rows={3}
            />
          </Form.Item>

          <Form.Item
            label="Статус"
            name="status"
            rules={[{ required: true, message: "Выберите статус" }]}
            initialValue="active"
          >
            <Select placeholder="Выберите статус">
              <Option value="active">Активный</Option>
              <Option value="paused">Приостановлен</Option>
              <Option value="completed">Завершен</Option>
              <Option value="cancelled">Отменен</Option>
            </Select>
          </Form.Item>

          <Form.Item
            label="Дата начала"
            name="startDate"
            rules={[{ required: true, message: "Выберите дату начала" }]}
          >
            <DatePicker
              style={{ width: "100%" }}
              placeholder="Выберите дату начала"
            />
          </Form.Item>

          <Form.Item label="Дата окончания" name="endDate">
            <DatePicker
              style={{ width: "100%" }}
              placeholder="Выберите дату окончания (необязательно)"
            />
          </Form.Item>

          <Form.Item className={styles.formActions}>
            <Space>
              <Button
                onClick={() => {
                  setIsCreateModalOpen(false);
                  createForm.resetFields();
                }}
              >
                Отмена
              </Button>
              <Button type="primary" htmlType="submit">
                Создать
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Модальное окно редактирования проекта */}
      <Modal
        title="Редактировать проект"
        open={isEditModalOpen}
        onCancel={() => {
          setIsEditModalOpen(false);
          setProjectToEdit(null);
          editForm.resetFields();
        }}
        footer={null}
        destroyOnClose
      >
        <Form
          form={editForm}
          layout="vertical"
          onFinish={handleUpdateProject}
          className={styles.form}
        >
          <Form.Item
            label="Название проекта"
            name="name"
            rules={[
              { required: true, message: "Введите название проекта" },
              { min: 2, message: "Минимум 2 символа" },
            ]}
          >
            <Input placeholder="Введите название проекта" />
          </Form.Item>

          <Form.Item
            label="Описание"
            name="description"
            rules={[{ max: 500, message: "Максимум 500 символов" }]}
          >
            <Input.TextArea
              placeholder="Описание проекта (необязательно)"
              rows={3}
            />
          </Form.Item>

          <Form.Item
            label="Статус"
            name="status"
            rules={[{ required: true, message: "Выберите статус" }]}
          >
            <Select placeholder="Выберите статус">
              <Option value="active">Активный</Option>
              <Option value="paused">Приостановлен</Option>
              <Option value="completed">Завершен</Option>
              <Option value="cancelled">Отменен</Option>
            </Select>
          </Form.Item>

          <Form.Item
            label="Дата начала"
            name="startDate"
            rules={[{ required: true, message: "Выберите дату начала" }]}
          >
            <DatePicker
              style={{ width: "100%" }}
              placeholder="Выберите дату начала"
            />
          </Form.Item>

          <Form.Item label="Дата окончания" name="endDate">
            <DatePicker
              style={{ width: "100%" }}
              placeholder="Выберите дату окончания (необязательно)"
            />
          </Form.Item>

          <Form.Item className={styles.formActions}>
            <Space>
              <Button
                onClick={() => {
                  setIsEditModalOpen(false);
                  setProjectToEdit(null);
                  editForm.resetFields();
                }}
              >
                Отмена
              </Button>
              <Button type="primary" htmlType="submit">
                Сохранить
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};
