import { useState } from "react";

import { MessageOutlined, UserOutlined, SendOutlined } from "@ant-design/icons";
import {
  Alert,
  Typography,
  Card,
  Form,
  Input,
  Button,
  Rate,
  List,
  Avatar,
  Space,
  Spin,
} from "antd";

import styles from "./feedback-page.module.scss";

import type { FeedbackRating } from "@/shared/api/feedback-api-service/feedback-types";

import { BaseUrl } from "@/shared/api/base-url";
import {
  useFeedbackMutations,
  useFeedbackQuery,
} from "@/shared/api/feedback-api-service";
import { FEEDBACK_NOTIFICATIONS } from "@/shared/api/feedback-api-service/feedback-notifications";
import { hasRole } from "@/shared/helpers/utils/get-user-role";
import { extractErrorMessage } from "@/shared/helpers/utils/notification-helper";
import { Role } from "@/shared/types/role.enum";

const { Title, Text } = Typography;
const { TextArea } = Input;

type FeedbackForm = {
  message: string;
  rating: FeedbackRating;
};

export const FeedbackPage = () => {
  const [form] = Form.useForm<FeedbackForm>();
  const [submitError, setSubmitError] = useState<string>();
  const { createFeedback, isCreatingFeedback } = useFeedbackMutations();
  const canReadFeedback = hasRole(Role.ADMIN);
  const { feedback, error, isLoading, reload } =
    useFeedbackQuery(canReadFeedback);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("ru-RU", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  const lastTenFeedback = feedback
    ? [...feedback]
        .sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        )
        .slice(0, 10)
    : [];

  const onFinish = async ({ message, rating }: FeedbackForm) => {
    if (isCreatingFeedback) return;

    setSubmitError(undefined);
    try {
      await createFeedback({ rating, text: message.trim() });
      form.resetFields();
    } catch (error) {
      setSubmitError(
        extractErrorMessage(
          error,
          FEEDBACK_NOTIFICATIONS.createFeedbackError
        )
      );
    }
  };

  return (
    <div>
      <Title level={2}>Обратная связь</Title>

      <div className={styles.container}>
        <div className={styles.formSection}>
          <Card
            title="Оставить отзыв"
            extra={<MessageOutlined />}
            className={styles.formCard}
          >
            <Form form={form} layout="vertical" onFinish={onFinish}>
              <Form.Item
                label="Ваше сообщение"
                name="message"
                rules={[
                  {
                    required: true,
                    whitespace: true,
                    message: "Введите сообщение",
                  },
                ]}
              >
                <TextArea
                  rows={4}
                  placeholder="Поделитесь своими впечатлениями..."
                />
              </Form.Item>

              <Form.Item
                label="Оценка"
                name="rating"
                className={styles.rateField}
                initialValue={5}
              >
                <Rate allowClear={false} />
              </Form.Item>

              {submitError && (
                <Form.Item>
                  <Alert type="error" showIcon message={submitError} />
                </Form.Item>
              )}

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={isCreatingFeedback}
                  icon={<SendOutlined />}
                >
                  Отправить отзыв
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </div>

        {canReadFeedback && (
          <div className={styles.reviewsSection}>
            <Card title="Последние отзывы" className={styles.reviewsCard}>
              {isLoading ? (
                <div className={styles.loadingContainer}>
                  <Spin />
                </div>
              ) : error ? (
                <Alert
                  type="error"
                  showIcon
                  message="Не удалось загрузить отзывы"
                  action={
                    <Button onClick={() => void reload()}>Повторить</Button>
                  }
                />
              ) : (
                <List
                  dataSource={lastTenFeedback}
                  className={styles.reviewsList}
                  renderItem={(item) => (
                    <List.Item className={styles.reviewItem}>
                      <List.Item.Meta
                        avatar={
                          <Avatar
                            src={
                              item.user.photo
                                ? `${BaseUrl.API}${item.user.photo}`
                                : undefined
                            }
                            icon={
                              !item.user.photo ? <UserOutlined /> : undefined
                            }
                          />
                        }
                        title={
                          <Space>
                            <Text strong>{item.user.name}</Text>
                            <Rate disabled value={item.rating} />
                          </Space>
                        }
                        description={
                          <div>
                            <Text className={styles.reviewText}>
                              {item.text}
                            </Text>
                            <br />
                            <Text
                              type="secondary"
                              className={styles.reviewDate}
                            >
                              {formatDate(item.createdAt)}
                            </Text>
                          </div>
                        }
                      />
                    </List.Item>
                  )}
                />
              )}
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};
