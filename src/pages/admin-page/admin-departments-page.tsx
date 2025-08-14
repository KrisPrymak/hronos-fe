import { useState } from "react";

import {
  ApartmentOutlined,
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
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

import styles from "./admin-page.module.scss";

// import type {
//   Department,
//   CreateDepartmentDto,
// } from "$shared/api/department-api-service/department-types";

// import { useDepartmentsMutations, useDepartmentsQuery } from "$shared/api";

type Department = {
  id: string;
  name: string;
  description: string;
  createdAt: string;
};

const { Title, Text } = Typography;

export const AdminDepartmentsPage = () => {
  const [error, setError] = useState<string>("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [departmentToEdit, setDepartmentToEdit] = useState<Department | null>(
    null
  );
  console.log("departmentToEdit", departmentToEdit);
  const [createForm] = Form.useForm();
  const [editForm] = Form.useForm();

  // const { departments } = useDepartmentsQuery();
  const departments = [
    {
      id: "1",
      name: "IT отдел",
      description: "IT отдел",
      createdAt: "2024-01-01",
    },
    {
      id: "2",
      name: "HR отдел",
      description: "HR отдел",
      createdAt: "2024-01-01",
    },
    {
      id: "3",
      name: "Финансовый отдел",
      description: "Финансовый отдел",
      createdAt: "2024-01-01",
    },
    {
      id: "4",
      name: "Маркетинг",
      description: "Маркетинг",
      createdAt: "2024-01-01",
    },
  ];
  // const { createDepartment, updateDepartment, deleteDepartment } =
  //   useDepartmentsMutations();

  // const handleCreateDepartment = async (values: CreateDepartmentDto) => {
  //   try {
  //     await createDepartment(values);
  //     setIsCreateModalOpen(false);
  //     createForm.resetFields();
  //   } catch {
  //     setError("Ошибка при создании департамента");
  //   }
  // };

  const handleEditClick = (department: Department) => {
    setDepartmentToEdit(department);
    editForm.setFieldsValue({
      name: department.name || "",
      description: department.description || "",
    });
    setIsEditModalOpen(true);
  };

  // const handleUpdateDepartment = async (values: CreateDepartmentDto) => {
  //   try {
  //     if (departmentToEdit) {
  //       await updateDepartment(departmentToEdit.id, values);
  //       setIsEditModalOpen(false);
  //       setDepartmentToEdit(null);
  //       editForm.resetFields();
  //     }
  //   } catch {
  //     setError("Ошибка при обновлении департамента");
  //   }
  // };

  // const handleDeleteClick = async (department: Department) => {
  //   try {
  //     await deleteDepartment(department.id);
  //   } catch {
  //     setError("Ошибка при удалении департамента");
  //   }
  // };

  const handleDeleteClick = (department: Department) =>
    console.log("fff", department);

  const handleCreateDepartment = (values: Department) =>
    console.log("fff", values);

  return (
    <div className={styles.adminPage}>
      <div className={styles.header}>
        <div>
          <Title level={2}>Управление департаментами</Title>
          <Text type="secondary">
            Создание, редактирование и удаление департаментов
          </Text>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          size="large"
          onClick={() => setIsCreateModalOpen(true)}
        >
          Создать департамент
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

      {departments && departments.length > 0 ? (
        <Row gutter={[16, 16]}>
          {departments.map((department) => (
            <Col key={department.id} xs={24} sm={12} lg={8} xl={6}>
              <Card
                hoverable
                actions={[
                  <EditOutlined
                    key="edit"
                    onClick={() => handleEditClick(department)}
                    className={styles.editIcon}
                  />,
                  <Popconfirm
                    key="delete"
                    title="Удалить департамент?"
                    description="Это действие нельзя отменить"
                    onConfirm={() => handleDeleteClick(department)}
                    okText="Удалить"
                    cancelText="Отмена"
                  >
                    <DeleteOutlined className={styles.deleteIcon} />
                  </Popconfirm>,
                ]}
                className={styles.userCard}
              >
                <Card.Meta
                  avatar={
                    <ApartmentOutlined className={styles.departmentIcon} />
                  }
                  title={
                    <div className={styles.cardTitle}>
                      <Text strong className={styles.departmentName}>
                        {department.name}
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
                        {department.description || "Без описания"}
                      </Text>
                      <Text type="secondary" className={styles.dateText}>
                        Создан:{" "}
                        {new Date(department.createdAt).toLocaleDateString(
                          "ru-RU"
                        )}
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
                  Департаменты не найдены
                </Text>
                <br />
                <Text type="secondary">
                  Создайте первый департамент для начала работы
                </Text>
              </span>
            }
          >
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setIsCreateModalOpen(true)}
            >
              Создать департамент
            </Button>
          </Empty>
        </div>
      )}

      {/* Модальное окно создания департамента */}
      <Modal
        title="Создать департамент"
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
          onFinish={handleCreateDepartment}
          className={styles.form}
        >
          <Form.Item
            label="Название департамента"
            name="name"
            rules={[
              { required: true, message: "Введите название департамента" },
              { min: 2, message: "Минимум 2 символа" },
            ]}
          >
            <Input placeholder="Введите название департамента" />
          </Form.Item>

          <Form.Item
            label="Описание"
            name="description"
            rules={[{ max: 500, message: "Максимум 500 символов" }]}
          >
            <Input.TextArea
              placeholder="Описание департамента (необязательно)"
              rows={3}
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

      {/* Модальное окно редактирования департамента */}
      <Modal
        title="Редактировать департамент"
        open={isEditModalOpen}
        onCancel={() => {
          setIsEditModalOpen(false);
          setDepartmentToEdit(null);
          editForm.resetFields();
        }}
        footer={null}
        destroyOnClose
      >
        <Form
          form={editForm}
          layout="vertical"
          // onFinish={handleUpdateDepartment}
          className={styles.form}
        >
          <Form.Item
            label="Название департамента"
            name="name"
            rules={[
              { required: true, message: "Введите название департамента" },
              { min: 2, message: "Минимум 2 символа" },
            ]}
          >
            <Input placeholder="Введите название департамента" />
          </Form.Item>

          <Form.Item
            label="Описание"
            name="description"
            rules={[{ max: 500, message: "Максимум 500 символов" }]}
          >
            <Input.TextArea
              placeholder="Описание департамента (необязательно)"
              rows={3}
            />
          </Form.Item>

          <Form.Item className={styles.formActions}>
            <Space>
              <Button
                onClick={() => {
                  setIsEditModalOpen(false);
                  setDepartmentToEdit(null);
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
