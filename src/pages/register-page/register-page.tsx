import { UserOutlined, MailOutlined } from "@ant-design/icons";
import { Typography, Card, Form, Input, Button } from "antd";
import { Link } from "react-router-dom";

import styles from "./register-page.module.scss";

import { useAuthMutations } from "@/shared/api/auth-api-service";

const { Title } = Typography;

export const RegisterPage = () => {
  const { register, isRegistering } = useAuthMutations();

  const onFinish = async (values: { name: string; email: string }) => {
    await register(values);
  };

  return (
    <div className={styles.registerPage}>
      <Card className={styles.registerCard}>
        <Title level={2} className={styles.title}>
          Регистрация
        </Title>

        <Form layout="vertical" onFinish={onFinish} className={styles.form}>
          <Form.Item
            label="Имя"
            name="name"
            rules={[{ required: true, message: "Введите имя" }]}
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
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={isRegistering}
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
