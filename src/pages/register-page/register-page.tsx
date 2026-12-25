import { useEffect, useState } from "react";

import { UserOutlined, MailOutlined, LockOutlined } from "@ant-design/icons";
import { Typography, Card, Form, Input, Button, Select, Alert } from "antd";
import { Link, useNavigate } from "react-router-dom";

import styles from "./register-page.module.scss";

import { useDepartmentsQuery, usePositionsQuery } from "@/shared/api";
import { useAuthMutations } from "@/shared/api/auth-api-service";
import { AUTH_NOTIFICATIONS } from "@/shared/api/auth-api-service/auth-notifications";
import { getAuthTokens } from "@/shared/helpers/utils/get-auth-token";
import { extractErrorMessage } from "@/shared/helpers/utils/notification-helper";

const { Title } = Typography;
const { Option } = Select;

export const RegisterPage = () => {
  const navigate = useNavigate();
  const [registrationError, setRegistrationError] = useState<string>();
  const { register, isRegistering } = useAuthMutations();
  const {
    departments, isLoading: isLoadingDepartments, error: departmentsError, reload: reloadDepartments,
  } = useDepartmentsQuery();
  const {
    positions, isLoading: isLoadingPositions, error: positionsError, reload: reloadPositions,
  } = usePositionsQuery();
  const loadingCatalogs = isLoadingDepartments || isLoadingPositions;
  const catalogError = departmentsError || positionsError;
  const missingCatalogs = !departments?.length || !positions?.length;

  useEffect(() => {
    // Если пользователь уже авторизован, перенаправляем на главную
    const tokens = getAuthTokens();
    if (tokens?.accessToken) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const onFinish = async (values: {
    name: string;
    email: string;
    password: string;
    departmentId: number;
    positionId: number;
  }) => {
    setRegistrationError(undefined);
    try {
      await register({
        name: values.name,
        email: values.email,
        password: values.password,
        departmentId: Number(values.departmentId),
        positionId: String(values.positionId),
      });
    } catch (error) {
      const response = (error as { response?: { status?: number } })?.response;
      const status = response?.status;
      setRegistrationError(
        status === 409
          ? AUTH_NOTIFICATIONS.registerConflict
          : !status || status >= 500
            ? "Не удалось связаться с сервисом регистрации. Попробуйте ещё раз."
            : extractErrorMessage(error, AUTH_NOTIFICATIONS.registerError),
      );
    }
  };

  return (
    <div className={styles.registerPage}>
      <Card className={styles.registerCard}>
        <Title level={2} className={styles.title}>
          Регистрация
        </Title>

        {catalogError ? (
          <Alert
            type="error"
            showIcon
            message="Не удалось загрузить отделы и должности"
            action={<Button onClick={() => void Promise.all([reloadDepartments(), reloadPositions()])}>Повторить</Button>}
            className={styles.status}
          />
        ) : !loadingCatalogs && missingCatalogs && (
          <Alert
            type="info"
            showIcon
            message="Для регистрации администратор должен добавить отдел и должность."
            className={styles.status}
          />
        )}

        <Form layout="vertical" onFinish={onFinish} className={styles.form}>
          <Form.Item
            label="Имя"
            name="name"
            rules={[
              { required: true, message: "Введите имя" },
              { min: 2, message: "Имя должно содержать минимум 2 символа" },
              { max: 100, message: "Имя не должно превышать 100 символов" },
            ]}
          >
            <Input
              prefix={<UserOutlined />}
              placeholder="Иван Иванов"
              size="large"
            />
          </Form.Item>

          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Введите email" },
              { type: "email", message: "Введите корректный email" },
            ]}
          >
            <Input
              prefix={<MailOutlined />}
              placeholder="ivan@example.com"
              size="large"
              autoComplete="email"
            />
          </Form.Item>

          <Form.Item
            label="Пароль"
            name="password"
            rules={[
              { required: true, message: "Введите пароль" },
              { min: 6, message: "Пароль должен содержать минимум 6 символов" },
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Минимум 6 символов"
              size="large"
              autoComplete="new-password"
            />
          </Form.Item>

          <Form.Item
            label="Подтверждение пароля"
            name="confirmPassword"
            dependencies={["password"]}
            rules={[
              { required: true, message: "Подтвердите пароль" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("Пароли не совпадают"));
                },
              }),
            ]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="Повторите пароль"
              size="large"
              autoComplete="new-password"
            />
          </Form.Item>

          <Form.Item
            label="Отдел"
            name="departmentId"
            rules={[{ required: true, message: "Выберите отдел" }]}
          >
            <Select
              placeholder="Выберите отдел"
              size="large"
              loading={isLoadingDepartments}
              disabled={!departments?.length}
            >
              {departments?.map((department) => (
                <Option key={department.id} value={department.id}>
                  {department.name}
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
              size="large"
              loading={isLoadingPositions}
              disabled={!positions?.length}
            >
              {positions?.map((position) => (
                <Option key={position.id} value={position.id}>
                  {position.name}
                </Option>
              ))}
            </Select>
          </Form.Item>

          {registrationError && (
            <Alert type="error" showIcon message={registrationError} className={styles.status} />
          )}
          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={isRegistering}
              disabled={missingCatalogs}
              className={styles.submitButton}
            >
              Зарегистрироваться
            </Button>
          </Form.Item>

          <div className={styles.footer}>
            <span>Уже есть аккаунт? </span>
            <Link to="/login">Войти</Link>
          </div>
        </Form>
      </Card>
    </div>
  );
};
