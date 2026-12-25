import { useState } from "react";

import { LockOutlined } from "@ant-design/icons";
import { Typography, Card, Form, Input, Button, Alert } from "antd";
import { Link, useSearchParams } from "react-router-dom";

import styles from "./reset-password-page.module.scss";

import { useAuthMutations } from "@/shared/api/auth-api-service";

const { Title, Text } = Typography;

export const ResetPasswordPage = () => {
  const [searchParams] = useSearchParams();
  const { resetPassword, isResetPasswordLoading } = useAuthMutations();
  const [tokenFromUrl] = useState(searchParams.get("token") || "");

  const onFinish = async (values: { newPassword: string }) => {
    try {
      await resetPassword({ token: tokenFromUrl, newPassword: values.newPassword });
    } catch {
      // Ошибка уже показана в уведомлении.
    }
  };

  return (
    <div className={styles.resetPasswordPage}>
      <Card className={styles.resetPasswordCard}>
        <Title level={2} className={styles.title}>
          Сброс пароля
        </Title>

        {!/^[0-9a-f]{64}$/.test(tokenFromUrl) ? (
          <Alert type="warning" showIcon message="Откройте ссылку из письма или запросите новую." />
        ) : (
          <>
            <Text type="secondary" className={styles.description}>
              Введите новый пароль
            </Text>
            <Form layout="vertical" onFinish={onFinish} className={styles.form}>
              <Form.Item
                label="Новый пароль"
                name="newPassword"
                rules={[
                  { required: true, message: "Введите новый пароль" },
                  { min: 8, message: "Пароль должен содержать минимум 8 символов" },
                ]}
              >
                <Input.Password
                  prefix={<LockOutlined />}
                  placeholder="Минимум 8 символов"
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

            </Form>
          </>
        )}

        <div className={styles.footer}>
          <Link to="/forgot-password">Запросить новую ссылку</Link>
        </div>
      </Card>
    </div>
  );
};

