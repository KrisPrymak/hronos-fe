import { useState } from "react";

import {
  UserOutlined,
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
  Avatar,
  Alert,
  Empty,
  Modal,
  Form,
  Input,
  Select,
  Popconfirm,
  // Upload,
  // message,
} from "antd";
import { useNavigate } from "react-router-dom";

import styles from "./admin-page.module.scss";

import type { Department } from "$shared/api/departments-api-service/departments-types";
import type {
  User,
  CreateUserDto,
  UpdateUserDto,
} from "$shared/api/users-api-service/users-types";

import {
  useUsersMutations,
  useUsersQuery,
  useDepartmentsQuery,
  usePositionsQuery,
} from "$shared/api";
import { Loading } from "$shared/components";
import { useUserRole } from "$shared/hooks/use-user-role";
import { Role } from "$shared/types/role.enum";

const { Title, Text } = Typography;
const { Option } = Select;

type UserFormValues = {
  name: string;
  email: string;
  password: string;
  departmentId: number;
  positionId: number;
  role?: string;
};

export const AdminUsersPage = () => {
  const navigate = useNavigate();
  const { isSuperAdmin } = useUserRole();
  const [error, setError] = useState<string>("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [userToEdit, setUserToEdit] = useState<User | null>(null);
  const [createForm] = Form.useForm();
  const [editForm] = Form.useForm();

  const { isLoading: loading, users } = useUsersQuery();
  const { createUser, updateUser, deleteUser } = useUsersMutations();
  const { departments, isLoading: isLoadingDepartments } =
    useDepartmentsQuery();
  const { positions, isLoading: isLoadingPositions } = usePositionsQuery();

  const handleCreateUser = async (values: UserFormValues) => {
    try {
      const createData: CreateUserDto = {
        name: values.name,
        email: values.email,
        password: values.password,
        departmentId: String(values.departmentId),
        positionId: String(values.positionId),
        role: values.role as Role,
      };

      await createUser(createData);
      setIsCreateModalOpen(false);
      createForm.resetFields();
    } catch {
      setError("Ошибка при создании пользователя");
    }
  };

  const handleEditClick = (user: User) => {
    setUserToEdit(user);
    editForm.setFieldsValue({
      name: user.name || "",
      email: user.email || "",
      departmentId: user.departmentId ? Number(user.departmentId) : undefined,
      positionId: user.positionId ? Number(user.positionId) : undefined,
      role: user.role || Role.USER,
    });
    setIsEditModalOpen(true);
  };

  const handleUpdateUser = async (values: UserFormValues) => {
    try {
      if (userToEdit) {
        const updateData: UpdateUserDto = {
          name: values.name,
          email: values.email,
          departmentId: String(values.departmentId),
          positionId: String(values.positionId),
          role: values.role as Role,
        };

        await updateUser({ id: userToEdit.id, data: updateData });
        setIsEditModalOpen(false);
        editForm.resetFields();
        setUserToEdit(null);
      }
    } catch {
      setError("Ошибка при обновлении пользователя");
    }
  };

  const handleDeleteClick = async (user: User) => {
    try {
      await deleteUser(user.id);
    } catch {
      setError("Ошибка при архивировании пользователя");
    }
  };

  // const uploadProps = {
  //   beforeUpload: (file: File) => {
  //     const isImage = file.type.startsWith("image/");
  //     if (!isImage) {
  //       message.error("Можно загружать только изображения!");
  //       return false;
  //     }
  //     const isLt2M = file.size / 1024 / 1024 < 2;
  //     if (!isLt2M) {
  //       message.error("Размер изображения должен быть меньше 2MB!");
  //       return false;
  //     }
  //     return false; // Prevent auto upload
  //   },
  //   fileList,
  //   onChange: ({ fileList: newFileList }: { fileList: File[] }) => {
  //     setFileList(newFileList);
  //   },
  //   maxCount: 1,
  // };

  if (loading || isLoadingDepartments || isLoadingPositions) {
    return <Loading text="Загрузка данных..." />;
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
            <Title level={2}>Управление пользователями</Title>
            <Text type="secondary">
              Создание, редактирование и архивирование пользователей
            </Text>
          </div>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          size="large"
          onClick={() => setIsCreateModalOpen(true)}
        >
          Создать пользователя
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

      {users && users.length > 0 ? (
        <Row gutter={[16, 16]}>
          {users.map((user) => (
            <Col key={user.id} xs={24} sm={12} lg={8} xl={6}>
              <Card
                hoverable
                actions={[
                  <Button
                    key="edit"
                    type="text"
                    icon={<EditOutlined aria-hidden="true" />}
                    aria-label={`Редактировать «${user.name}»`}
                    className={styles.cardAction}
                    onClick={() => handleEditClick(user)}
                  />,
                  <Popconfirm
                    key="delete"
                    title="Архивировать пользователя?"
                    description="Сотрудник потеряет доступ к системе. История его табеля сохранится."
                    onConfirm={() => handleDeleteClick(user)}
                    okText="Архивировать"
                    cancelText="Отмена"
                    okButtonProps={{ danger: true }}
                  >
                    <Button
                      type="text"
                      danger
                      icon={<DeleteOutlined aria-hidden="true" />}
                      aria-label={`Архивировать «${user.name}»`}
                      className={styles.cardAction}
                    />
                  </Popconfirm>,
                ]}
                className={styles.userCard}
              >
                <Card.Meta
                  avatar={
                    <Avatar
                      size={64}
                      icon={<UserOutlined />}
                      className={styles.avatar}
                    />
                  }
                  title={
                    <div className={styles.cardTitle}>
                      <Text strong className={styles.userName}>
                        {user.name || "Без имени"}
                      </Text>
                    </div>
                  }
                  description={
                    <Space
                      direction="vertical"
                      className={styles.cardDescription}
                      size="small"
                    >
                      <Text type="secondary">{user.email}</Text>
                      <Text
                        type="secondary"
                        className={styles.registrationText}
                      >
                        Создан в системе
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
                  Пользователи не найдены
                </Text>
                <br />
                <Text type="secondary">
                  Проверьте подключение к серверу или создайте первого
                  пользователя
                </Text>
              </span>
            }
          >
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setIsCreateModalOpen(true)}
            >
              Создать первого пользователя
            </Button>
          </Empty>
        </div>
      )}

      {/* Модальное окно создания пользователя */}
      <Modal
        title="Создать пользователя"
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
          onFinish={handleCreateUser}
          className={styles.form}
        >
          <Form.Item
            label="Имя"
            name="name"
            rules={[
              { required: true, message: "Введите имя" },
              { min: 2, message: "Минимум 2 символа" },
            ]}
          >
            <Input placeholder="Введите имя" />
          </Form.Item>

          <Form.Item
            label="Электронная почта"
            name="email"
            rules={[
              { required: true, message: "Введите email" },
              { type: "email", message: "Введите корректный email" },
            ]}
          >
            <Input placeholder="example@email.com" />
          </Form.Item>

          <Form.Item
            label="Пароль"
            name="password"
            rules={[
              { required: true, message: "Введите пароль" },
              { min: 6, message: "Пароль должен содержать минимум 6 символов" },
            ]}
          >
            <Input.Password placeholder="Минимум 6 символов" />
          </Form.Item>

          <Form.Item
            label="Департамент"
            name="departmentId"
            rules={[{ required: true, message: "Выберите департамент" }]}
          >
            <Select placeholder="Выберите департамент">
              {departments?.map((dept: Department) => (
                <Option key={dept.id} value={dept.id}>
                  {dept.name}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            label="Должность"
            name="positionId"
            rules={[{ required: true, message: "Выберите должность" }]}
          >
            <Select placeholder="Выберите должность">
              {positions?.map((pos) => (
                <Option key={pos.id} value={pos.id}>
                  {pos.name}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            label="Роль"
            name="role"
            rules={[{ required: true, message: "Выберите роль" }]}
            initialValue={Role.USER}
          >
            <Select placeholder="Выберите роль">
              <Option value={Role.USER}>Пользователь</Option>
              <Option value={Role.ADMIN}>Администратор</Option>
              <Option value={Role.SUPER_ADMIN}>Супер Администратор</Option>
            </Select>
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

      {/* Модальное окно редактирования пользователя */}
      <Modal
        title="Редактировать пользователя"
        open={isEditModalOpen}
        onCancel={() => {
          setIsEditModalOpen(false);
          setUserToEdit(null);
          editForm.resetFields();
        }}
        footer={null}
        destroyOnClose
      >
        <Form
          form={editForm}
          layout="vertical"
          onFinish={handleUpdateUser}
          className={styles.form}
        >
          <Form.Item
            label="Имя"
            name="name"
            rules={[
              { required: true, message: "Введите имя" },
              { min: 2, message: "Минимум 2 символа" },
            ]}
          >
            <Input placeholder="Введите имя" />
          </Form.Item>

          <Form.Item
            label="Электронная почта"
            name="email"
            rules={[
              { required: true, message: "Введите email" },
              { type: "email", message: "Введите корректный email" },
            ]}
          >
            <Input placeholder="example@email.com" />
          </Form.Item>

          <Form.Item
            label="Департамент"
            name="departmentId"
            rules={[{ required: true, message: "Выберите департамент" }]}
          >
            <Select
              placeholder="Выберите департамент"
              loading={isLoadingDepartments}
            >
              {departments?.map((dept) => (
                <Option key={dept.id} value={dept.id}>
                  {dept.name}
                </Option>
              ))}
            </Select>
          </Form.Item>

          <Form.Item
            label="Должность"
            name="positionId"
            rules={[{ required: true, message: "Выберите должность" }]}
          >
            <Select
              placeholder="Выберите должность"
              loading={isLoadingPositions}
            >
              {positions?.map((pos) => (
                <Option key={pos.id} value={pos.id}>
                  {pos.name}
                </Option>
              ))}
            </Select>
          </Form.Item>

          {isSuperAdmin && (
            <Form.Item
              label="Роль"
              name="role"
              rules={[{ required: true, message: "Выберите роль" }]}
            >
              <Select placeholder="Выберите роль">
                <Option value={Role.USER}>Пользователь</Option>
                <Option value={Role.ADMIN}>Администратор</Option>
                <Option value={Role.SUPER_ADMIN}>Супер Администратор</Option>
              </Select>
            </Form.Item>
          )}

          <Form.Item className={styles.formActions}>
            <Space>
              <Button
                onClick={() => {
                  setIsEditModalOpen(false);
                  setUserToEdit(null);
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
