import { useState } from "react";

import { NotificationOutlined } from "@ant-design/icons";
import { Typography, Card, List, Avatar, Space, Alert, Button } from "antd";

import styles from "./news-page.module.scss";

import { useNewsQuery } from "@/shared/api/news-api-service";
import { Loading } from "@/shared/components";

const { Title, Text, Paragraph } = Typography;

export const NewsPage = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const pageSize = 10;

  const { news, isLoading, total, error, reload } = useNewsQuery(currentPage, pageSize);

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("ru-RU", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  };

  if (isLoading) {
    return <Loading text="Загрузка новостей..." />;
  }

  return (
    <div className={styles.newsContainer}>
      <Title level={2}>Новости</Title>

      {error && (
        <Alert
          type="error"
          showIcon
          message="Не удалось загрузить новости"
          action={<Button onClick={() => void reload()}>Повторить</Button>}
        />
      )}
      {news.length === 0 ? !error && (
        <Card>
          <Text type="secondary">Новостей пока нет</Text>
        </Card>
      ) : (
        <List
          itemLayout="vertical"
          size="large"
          pagination={{
            current: currentPage,
            pageSize,
            total,
            onChange: (page) => setCurrentPage(page),
            showSizeChanger: false,
            showTotal: (total) => `Всего новостей: ${total}`,
          }}
          dataSource={news}
          renderItem={(item) => (
            <List.Item key={item.id} className={styles.newsItem}>
              <Card>
                <List.Item.Meta
                  avatar={<Avatar icon={<NotificationOutlined />} />}
                  title={<span className={styles.newsTitle}>{item.title}</span>}
                  description={
                    <Space
                      direction="vertical"
                      className={styles.newsDescription}
                    >
                      <div className={styles.newsAuthor}>
                        <Text type="secondary">Автор: {item.author}</Text>
                        <Text type="secondary">
                          {formatDate(item.createdAt)}
                        </Text>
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
      )}
    </div>
  );
};
