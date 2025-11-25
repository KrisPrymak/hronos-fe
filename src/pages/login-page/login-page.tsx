import { UserOutlined } from "@ant-design/icons";
import { Typography, Card, Form, Input, Button } from "antd";
import { Link } from "react-router-dom";

import styles from "./login-page.module.scss";

import { useAuthMutations } from "@/shared/api/auth-api-service";

const { Title } = Typography;

export const LoginPage = () => {
  const { login, isLoggingIn } = useAuthMutations();

  const onFinish = async (values: { email: string }) => {
    await login(values);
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

          <div className={styles.footer}>
            <span>Нет аккаунта? </span>
            <Link to="/register">Зарегистрироваться</Link>
          </div>
        </Form>
      </Card>
    </div>
  );
};
