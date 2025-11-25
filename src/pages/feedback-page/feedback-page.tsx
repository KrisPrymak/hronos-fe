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
} from "antd";

import styles from "./feedback-page.module.scss";

import { useFeedbackMutations } from "@/shared/api/feedback-api-service";

const { Title, Text } = Typography;
const { TextArea } = Input;

export const FeedbackPage = () => {
  const [form] = Form.useForm();
  const { createFeedback } = useFeedbackMutations();

  const feedbackList = [
    {
      id: "1",
      user: "Иванов И.И.",
      message:
        "Отличная система управления! Очень удобно отслеживать рабочее время.",
      rating: 5,
      date: "2024-12-01",
    },
    {
      id: "2",
      user: "Петрова А.С.",
      message: "Хотелось бы добавить больше настроек в личном кабинете.",
      rating: 4,
      date: "2024-11-28",
    },
    {
      id: "3",
      user: "Сидоров П.В.",
      message:
        "Календарь работает отлично, но хотелось бы больше типов событий.",
      rating: 4,
      date: "2024-11-25",
    },
  ];

  const onFinish = async (values: any) => {
    // TODO: Заменить на реальный ID текущего пользователя из контекста/localStorage
    const userId = 1;

    await createFeedback({
      userId,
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
          <Card title="Последние отзывы">
            <List
              dataSource={feedbackList}
              renderItem={(item) => (
                <List.Item className={styles.reviewItem}>
                  <List.Item.Meta
                    avatar={<Avatar icon={<UserOutlined />} />}
                    title={
                      <Space>
                        <Text strong>{item.user}</Text>
                        <Rate disabled defaultValue={item.rating} />
                      </Space>
                    }
                    description={
                      <div>
                        <Text className={styles.reviewText}>
                          {item.message}
                        </Text>
                        <br />
                        <Text type="secondary" className={styles.reviewDate}>
                          {item.date}
                        </Text>
                      </div>
                    }
                  />
                </List.Item>
              )}
            />
          </Card>
        </div>
      </div>
    </div>
  );
};
