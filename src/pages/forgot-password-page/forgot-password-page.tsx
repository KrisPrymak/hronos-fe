import { useState } from "react";

import { MailOutlined } from "@ant-design/icons";
import { Typography, Card, Form, Input, Button, Alert } from "antd";
import { Link } from "react-router-dom";

import styles from "./forgot-password-page.module.scss";

import { useAuthMutations } from "@/shared/api/auth-api-service";

const { Title, Text } = Typography;

export const ForgotPasswordPage = () => {
  const [confirmation, setConfirmation] = useState("");
  const { forgotPassword, isForgotPasswordLoading } = useAuthMutations();

  const onFinish = async (values: { email: string }) => {
    try {
      const response = await forgotPassword(values);
      setConfirmation(response.message);
    } catch {
      // Ошибка уже обработана в хуке
    }
  };

  return (
    <div className={styles.forgotPasswordPage}>
      <Card className={styles.forgotPasswordCard}>
        <Title level={2} className={styles.title}>
          Восстановление пароля
        </Title>

        {!confirmation ? (
          <>
            <Text type="secondary" className={styles.description}>
              Введите email, чтобы получить ссылку для сброса пароля.
            </Text>

            <Form
              layout="vertical"
              onFinish={onFinish}
              className={styles.form}
            >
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

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  size="large"
                  block
                  loading={isForgotPasswordLoading}
                  className={styles.submitButton}
                >
                  Отправить ссылку
                </Button>
              </Form.Item>

              <div className={styles.footer}>
                <Link to="/login">Вернуться к входу</Link>
              </div>
            </Form>
          </>
        ) : (
          <>
            <Alert message={confirmation} type="success" showIcon />
            <div className={styles.actions}>
              <Link to="/login">
                <Button size="large" block style={{ marginTop: 12 }}>
                  Вернуться к входу
                </Button>
              </Link>
            </div>
          </>
        )}
      </Card>
    </div>
  );
};

