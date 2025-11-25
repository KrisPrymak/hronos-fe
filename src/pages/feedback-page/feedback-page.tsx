/* eslint-disable @typescript-eslint/no-explicit-any */
import { MessageOutlined, UserOutlined, SendOutlined } from "@ant-design/icons";
import {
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

import { BaseUrl } from "@/shared/api/base-url";
import {
  useFeedbackMutations,
  useFeedbackQuery,
} from "@/shared/api/feedback-api-service";

const { Title, Text } = Typography;
const { TextArea } = Input;

export const FeedbackPage = () => {
  const [form] = Form.useForm();
  const { createFeedback } = useFeedbackMutations();
  const { feedback, isLoading } = useFeedbackQuery();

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

  const onFinish = async (values: any) => {
    await createFeedback({
      rating: values.rating || 5,
      text: values.message,
    });

    form.resetFields();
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
                rules={[{ required: true, message: "Введите сообщение" }]}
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
                <Rate />
              </Form.Item>

              <Form.Item>
                <Button
                  type="primary"
                  htmlType="submit"
                  icon={<SendOutlined />}
                >
                  Отправить отзыв
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </div>

        <div className={styles.reviewsSection}>
          <Card title="Последние отзывы" className={styles.reviewsCard}>
            {isLoading ? (
              <div className={styles.loadingContainer}>
                <Spin />
              </div>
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
                          icon={!item.user.photo ? <UserOutlined /> : undefined}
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
                          <Text className={styles.reviewText}>{item.text}</Text>
                          <br />
                          <Text type="secondary" className={styles.reviewDate}>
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
      </div>
    </div>
  );
};
