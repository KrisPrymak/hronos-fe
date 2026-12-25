import { useState } from "react";

import {
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
  ArrowLeftOutlined,
  IdcardOutlined,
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
  Popconfirm,
} from "antd";
import { useNavigate } from "react-router-dom";

import styles from "./admin-page.module.scss";

import type {
  Position,
  CreateUpdatePositionDto,
} from "@/shared/api/positions-api-service/positions-types";

import { usePositionsMutations, usePositionsQuery } from "@/shared/api";
import { Loading } from "@/shared/components";

const { Title, Text } = Typography;
const { TextArea } = Input;

type PositionFormValues = {
  name: string;
  description: string;
};

export const AdminPositionsPage = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string>("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [positionToEdit, setPositionToEdit] = useState<Position | null>(null);
  const [createForm] = Form.useForm();
  const [editForm] = Form.useForm();

  const { positions, isLoading } = usePositionsQuery();
  const { createPosition, updatePosition, deletePosition } =
    usePositionsMutations();

  const handleCreatePosition = async (values: PositionFormValues) => {
    try {
      const createData: CreateUpdatePositionDto = {
        name: values.name,
        description: values.description,
      };

      await createPosition(createData);
      setIsCreateModalOpen(false);
      createForm.resetFields();
    } catch {
      setError("Ошибка при создании должности");
    }
  };

  const handleEditClick = (position: Position) => {
    setPositionToEdit(position);
    editForm.setFieldsValue({
      name: position.name || "",
      description: position.description || "",
    });
    setIsEditModalOpen(true);
  };

  const handleUpdatePosition = async (values: PositionFormValues) => {
    try {
      if (positionToEdit) {
        const updateData: CreateUpdatePositionDto = {
          name: values.name,
          description: values.description,
        };

        await updatePosition({ id: positionToEdit.id, data: updateData });
        setIsEditModalOpen(false);
        editForm.resetFields();
        setPositionToEdit(null);
      }
    } catch {
      setError("Ошибка при обновлении должности");
    }
  };

  const handleDeleteClick = async (position: Position) => {
    try {
      await deletePosition(position.id);
    } catch {
      setError("Ошибка при удалении должности");
    }
  };

  if (isLoading) {
    return <Loading text="Загрузка должностей..." />;
  }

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
            <Title level={2}>Управление должностями</Title>
            <Text type="secondary">
              Создание, редактирование и удаление должностей
            </Text>
          </div>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          size="large"
          onClick={() => setIsCreateModalOpen(true)}
        >
          Создать должность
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

      {positions && Array.isArray(positions) && positions.length > 0 ? (
        <Row gutter={[16, 16]}>
          {positions.map((position) => (
            <Col key={position.id} xs={24} sm={12} lg={8}>
              <Card
                hoverable
                actions={[
                  <Button
                    key="edit"
                    type="text"
                    icon={<EditOutlined aria-hidden="true" />}
                    aria-label={`Редактировать «${position.name}»`}
                    className={styles.cardAction}
                    onClick={() => handleEditClick(position)}
                  />,
                  <Popconfirm
                    key="delete"
                    title="Удалить должность?"
                    description="Вы уверены, что хотите удалить эту должность?"
                    onConfirm={() => handleDeleteClick(position)}
                    okText="Да"
                    cancelText="Нет"
                  >
                    <Button
                      type="text"
                      danger
                      icon={<DeleteOutlined aria-hidden="true" />}
                      aria-label={`Удалить «${position.name}»`}
                      className={styles.cardAction}
                    />
                  </Popconfirm>,
                ]}
                className={styles.departmentCard}
              >
                <Card.Meta
                  avatar={
                    <IdcardOutlined
                      style={{ fontSize: 32, color: "var(--primary-color)" }}
                    />
                  }
                  title={
                    <div className={styles.cardTitle}>
                      <Text strong className={styles.departmentName}>
                        {position.name}
                      </Text>
                    </div>
                  }
                  description={
                    <Space direction="vertical" size="small" style={{ width: "100%" }}>
                      <Text type="secondary">
                        {position.description || "Без описания"}
                      </Text>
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
                  Должности не найдены
                </Text>
                <br />
                <Text type="secondary">
                  Проверьте подключение к серверу или создайте первую должность
                </Text>
              </span>
            }
          >
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setIsCreateModalOpen(true)}
            >
              Создать первую должность
            </Button>
          </Empty>
        </div>
      )}

      {/* Модальное окно создания должности */}
      <Modal
        title="Создать должность"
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
          onFinish={handleCreatePosition}
          className={styles.form}
        >
          <Form.Item
            label="Название должности"
            name="name"
            rules={[
              { required: true, message: "Введите название должности" },
              { min: 2, message: "Минимум 2 символа" },
            ]}
          >
            <Input placeholder="Например: Frontend разработчик" />
          </Form.Item>

          <Form.Item
            label="Описание"
            name="description"
            rules={[{ required: true, message: "Введите описание" }]}
          >
            <TextArea
              rows={4}
              placeholder="Краткое описание должности"
            />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                Создать
              </Button>
              <Button
                onClick={() => {
                  setIsCreateModalOpen(false);
                  createForm.resetFields();
                }}
              >
                Отмена
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Модальное окно редактирования должности */}
      <Modal
        title="Редактировать должность"
        open={isEditModalOpen}
        onCancel={() => {
          setIsEditModalOpen(false);
          editForm.resetFields();
          setPositionToEdit(null);
        }}
        footer={null}
      >
        <Form
          form={editForm}
          layout="vertical"
          onFinish={handleUpdatePosition}
          className={styles.form}
        >
          <Form.Item
            label="Название должности"
            name="name"
            rules={[
              { required: true, message: "Введите название должности" },
              { min: 2, message: "Минимум 2 символа" },
            ]}
          >
            <Input placeholder="Например: Frontend разработчик" />
          </Form.Item>

          <Form.Item
            label="Описание"
            name="description"
            rules={[{ required: true, message: "Введите описание" }]}
          >
            <TextArea
              rows={4}
              placeholder="Краткое описание должности"
            />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                Сохранить
              </Button>
              <Button
                onClick={() => {
                  setIsEditModalOpen(false);
                  editForm.resetFields();
                  setPositionToEdit(null);
                }}
              >
                Отмена
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

