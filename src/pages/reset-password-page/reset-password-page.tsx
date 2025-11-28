import { useEffect, useState } from "react";

import { LockOutlined, KeyOutlined } from "@ant-design/icons";
import { Typography, Card, Form, Input, Button } from "antd";
import { Link, useSearchParams } from "react-router-dom";

import styles from "./reset-password-page.module.scss";

import { useAuthMutations } from "@/shared/api/auth-api-service";

const { Title, Text } = Typography;

export const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const [form] = Form.useForm();
  const { resetPassword, isResetPasswordLoading } = useAuthMutations();
  const [tokenFromUrl] = useState(searchParams.get("token") || "");

  useEffect(() => {
    if (tokenFromUrl) {
      form.setFieldsValue({ token: tokenFromUrl });
    }
  }, [tokenFromUrl, form]);

  const onFinish = async (values: { token: string; newPassword: string }) => {
    try {
      await resetPassword({
        token: values.token,
        newPassword: values.newPassword,
      });
    } catch {
      // Ошибка уже обработана в хуке
    }
  };

  return (
    <div className={styles.resetPasswordPage}>
      <Card className={styles.resetPasswordCard}>
        <Title level={2} className={styles.title}>
          Сброс пароля
        </Title>

        <Text type="secondary" className={styles.description}>
          Введите токен и новый пароль
        </Text>

        <Form
          form={form}
          layout="vertical"
          onFinish={onFinish}
          className={styles.form}
        >
          <Form.Item
            label="Токен"
            name="token"
            rules={[{ required: true, message: "Введите токен" }]}
          >
            <Input
              prefix={<KeyOutlined />}
              placeholder="Токен из email"
              size="large"
            />
          </Form.Item>

          <Form.Item
            label="Новый пароль"
            name="newPassword"
            rules={[
              { required: true, message: "Введите новый пароль" },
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
            dependencies={["newPassword"]}
            rules={[
              { required: true, message: "Подтвердите пароль" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("newPassword") === value) {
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

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={isResetPasswordLoading}
              className={styles.submitButton}
            >
              Сбросить пароль
            </Button>
          </Form.Item>

          <div className={styles.footer}>
            <Link to="/login">Вернуться к входу</Link>
          </div>
        </Form>
      </Card>
    </div>
  );
};

