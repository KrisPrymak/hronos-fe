import { useEffect } from "react";

import { UserOutlined, LockOutlined } from "@ant-design/icons";
import { Typography, Card, Form, Input, Button } from "antd";
import { Link, useNavigate } from "react-router-dom";

import styles from "./login-page.module.scss";

import { useAuthMutations } from "@/shared/api/auth-api-service";
import { getAuthTokens } from "@/shared/helpers/utils/get-auth-token";

const { Title } = Typography;

export const LoginPage = () => {
  const navigate = useNavigate();
  const { login, isLoggingIn } = useAuthMutations();

  useEffect(() => {
    // Если пользователь уже авторизован, перенаправляем на главную
    const tokens = getAuthTokens();
    if (tokens?.accessToken) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  const onFinish = async (values: { email: string; password: string }) => {
    try {
      await login(values);
    } catch {
      // Ошибка уже обработана в хуке
    }
  };

  return (
    <div className={styles.loginPage}>
      <Card className={styles.loginCard}>
        <Title level={2} className={styles.title}>
          Вход в систему
        </Title>

        <Form layout="vertical" onFinish={onFinish} className={styles.form}>
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Введите email" },
              { type: "email", message: "Введите корректный email" },
            ]}
          >
            <Input
              prefix={<UserOutlined />}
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
              placeholder="Введите пароль"
              size="large"
              autoComplete="current-password"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={isLoggingIn}
              className={styles.submitButton}
            >
              Войти
            </Button>
          </Form.Item>

          <div className={styles.forgotPassword}>
            <Link to="/forgot-password">Забыли пароль?</Link>
          </div>

          <div className={styles.footer}>
            <span>Нет аккаунта? </span>
            <Link to="/register">Зарегистрироваться</Link>
          </div>
        </Form>
      </Card>
    </div>
  );
};
