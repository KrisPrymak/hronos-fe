import {
  NotificationOutlined,
  EyeOutlined,
  LikeOutlined,
} from "@ant-design/icons";
import { Typography, Card, List, Avatar, Space, Tag, Button } from "antd";

import styles from "./news-page.module.scss";

const { Title, Text, Paragraph } = Typography;

export const NewsPage = () => {
  const news = [
    {
      id: "1",
      title: "Обновление системы управления персоналом",
      content:
        "Внедрены новые функции отслеживания рабочего времени и улучшен интерфейс отчетов.",
      author: "Администрация",
      date: "2024-12-07",
      category: "Обновления",
      views: 124,
      likes: 15,
    },
    {
      id: "2",
      title: "Новый календарь событий",
      content:
        "Добавлен интерактивный календарь с возможностью планирования встреч и напоминаний.",
      author: "IT отдел",
      date: "2024-12-05",
      category: "Функционал",
      views: 89,
      likes: 12,
    },
    {
      id: "3",
      title: "Политика безопасности",
      content:
        "Обновлены требования к паролям и добавлена двухфакторная аутентификация.",
      author: "Служба безопасности",
      date: "2024-12-03",
      category: "Безопасность",
      views: 156,
      likes: 8,
    },
    {
      id: "4",
      title: "Техническое обслуживание",
      content:
        "Плановые работы по обслуживанию серверов запланированы на выходные.",
      author: "Техподдержка",
      date: "2024-12-01",
      category: "Технические работы",
      views: 67,
      likes: 5,
    },
  ];

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Обновления":
        return "blue";
      case "Функционал":
        return "green";
      case "Безопасность":
        return "red";
      case "Технические работы":
        return "orange";
      default:
        return "default";
    }
  };

  return (
    <div className={styles.newsContainer}>
      <Title level={2}>Новости</Title>

      <List
        itemLayout="vertical"
        size="large"
        pagination={{
          onChange: () => {},
          pageSize: 5,
        }}
        dataSource={news}
        renderItem={(item) => (
          <List.Item
            key={item.id}
            className={styles.newsItem}
            actions={[
              <Space key="views" className={styles.newsStats}>
                <EyeOutlined />
                {item.views}
              </Space>,
              <Space key="likes" className={styles.newsStats}>
                <Button type="text" icon={<LikeOutlined />} size="small">
                  {item.likes}
                </Button>
              </Space>,
            ]}
          >
            <Card>
              <List.Item.Meta
                avatar={<Avatar icon={<NotificationOutlined />} />}
                title={
                  <div className={styles.newsHeader}>
                    <span className={styles.newsTitle}>{item.title}</span>
                    <Tag color={getCategoryColor(item.category)}>
                      {item.category}
                    </Tag>
                  </div>
                }
                description={
                  <Space
                    direction="vertical"
                    className={styles.newsDescription}
                  >
                    <div className={styles.newsAuthor}>
                      <Text type="secondary">Автор: {item.author}</Text>
                      <Text type="secondary">{item.date}</Text>
                    </div>
                  </Space>
                }
              />
              <Paragraph className={styles.newsContent}>
                {item.content}
              </Paragraph>
            </Card>
          </List.Item>
        )}
      />
    </div>
  );
};
