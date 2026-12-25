import { useState } from "react";

import {
  EditOutlined,
  DeleteOutlined,
  PlusOutlined,
  ArrowLeftOutlined,
  NotificationOutlined,
} from "@ant-design/icons";
import {
  Typography,
  Card,
  Row,
  Col,
  Button,
  Space,
  Alert,
  Empty,
  Modal,
  Form,
  Input,
  Popconfirm,
} from "antd";
import { useNavigate } from "react-router-dom";

import styles from "./admin-page.module.scss";

import type { News, CreateNewsDto, UpdateNewsDto } from "@/shared/api/news-api-service/news-types";

import { useAllNewsQuery, useNewsMutations } from "@/shared/api/news-api-service";
import { Loading } from "@/shared/components";
import { getUserRole } from "@/shared/helpers/utils/get-user-role";

const { Title, Text, Paragraph } = Typography;
const { TextArea } = Input;

type NewsFormValues = {
  title: string;
  content: string;
  author: string;
};

export const AdminNewsPage = () => {
  const navigate = useNavigate();
  const [error, setError] = useState<string>("");
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState<boolean>(false);
  const [newsToEdit, setNewsToEdit] = useState<News | null>(null);
  const [createForm] = Form.useForm();
  const [editForm] = Form.useForm();

  const { isLoading, news } = useAllNewsQuery();
  const { createNews, updateNews, deleteNews } = useNewsMutations();
  const userRole = getUserRole();

  const handleCreateNews = async (values: NewsFormValues) => {
    try {
      const createData: CreateNewsDto = {
        title: values.title,
        content: values.content,
        author: values.author || "Администратор",
      };

      await createNews(createData);
      setIsCreateModalOpen(false);
      createForm.resetFields();
    } catch {
      setError("Ошибка при создании новости");
    }
  };

  const handleEditClick = (newsItem: News) => {
    setNewsToEdit(newsItem);
    editForm.setFieldsValue({
      title: newsItem.title || "",
      content: newsItem.content || "",
    });
    setIsEditModalOpen(true);
  };

  const handleUpdateNews = async (values: Pick<NewsFormValues, "title" | "content">) => {
    try {
      if (newsToEdit) {
        const updateData: UpdateNewsDto = {
          title: values.title,
          content: values.content,
        };

        await updateNews({ id: newsToEdit.id, data: updateData });
        setIsEditModalOpen(false);
        editForm.resetFields();
        setNewsToEdit(null);
      }
    } catch {
      setError("Ошибка при обновлении новости");
    }
  };

  const handleDeleteClick = async (newsItem: News) => {
    try {
      await deleteNews(newsItem.id);
    } catch {
      setError("Ошибка при удалении новости");
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString("ru-RU", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  if (isLoading) {
    return <Loading text="Загрузка новостей..." />;
  }

  return (
    <div className={styles.adminPage}>
      <div className={styles.header}>
        <div className={styles.headerLeft}>
          <Button
            type="text"
            icon={<ArrowLeftOutlined />}
            onClick={() => navigate("/admin")}
            className={styles.backButton}
          >
            Назад к панели администратора
          </Button>
          <div>
            <Title level={2}>Управление новостями</Title>
            <Text type="secondary">
              Создание, редактирование и удаление новостей
            </Text>
          </div>
        </div>
        <Button
          type="primary"
          icon={<PlusOutlined />}
          size="large"
          onClick={() => setIsCreateModalOpen(true)}
        >
          Создать новость
        </Button>
      </div>

      {error && (
        <Alert
          message="Ошибка"
          description={error}
          type="error"
          closable
          className={styles.alert}
          onClose={() => setError("")}
          showIcon
        />
      )}

      {news && Array.isArray(news) && news.length > 0 ? (
        <Row gutter={[16, 16]}>
          {news.map((newsItem) => (
            <Col key={newsItem.id} xs={24} lg={12}>
              <Card
                hoverable
                actions={[
                  <Button
                    key="edit"
                    type="text"
                    icon={<EditOutlined aria-hidden="true" />}
                    aria-label={`Редактировать «${newsItem.title}»`}
                    className={styles.cardAction}
                    onClick={() => handleEditClick(newsItem)}
                  />,
                  <Popconfirm
                    key="delete"
                    title="Удалить новость?"
                    description="Вы уверены, что хотите удалить эту новость?"
                    onConfirm={() => handleDeleteClick(newsItem)}
                    okText="Да"
                    cancelText="Нет"
                  >
                    <Button
                      type="text"
                      danger
                      icon={<DeleteOutlined aria-hidden="true" />}
                      aria-label={`Удалить «${newsItem.title}»`}
                      className={styles.cardAction}
                    />
                  </Popconfirm>,
                ]}
                className={styles.userCard}
              >
                <Card.Meta
                  avatar={
                    <NotificationOutlined
                      style={{ fontSize: 24, color: "var(--primary-color)" }}
                    />
                  }
                  title={
                    <div className={styles.cardTitle}>
                      <Text strong className={styles.userName}>
                        {newsItem.title}
                      </Text>
                    </div>
                  }
                  description={
                    <Space
                      direction="vertical"
                      className={styles.cardDescription}
                      size="small"
                    >
                      <Text type="secondary">Автор: {newsItem.author}</Text>
                      <Text type="secondary">
                        Создано: {formatDate(newsItem.createdAt)}
                      </Text>
                      {newsItem.updatedAt !== newsItem.createdAt && (
                        <Text type="secondary">
                          Обновлено: {formatDate(newsItem.updatedAt)}
                        </Text>
                      )}
                    </Space>
                  }
                />
                <Paragraph
                  ellipsis={{ rows: 3, expandable: true }}
                  className={styles.newsContent}
                >
                  {newsItem.content}
                </Paragraph>
              </Card>
            </Col>
          ))}
        </Row>
      ) : (
        <div className={styles.emptyContainer}>
          <Empty
            image={Empty.PRESENTED_IMAGE_SIMPLE}
            description={
              <span>
                <Text type="secondary" className={styles.emptyTitle}>
                  Новости не найдены
                </Text>
                <br />
                <Text type="secondary">
                  Проверьте подключение к серверу или создайте первую новость
                </Text>
              </span>
            }
          >
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={() => setIsCreateModalOpen(true)}
            >
              Создать первую новость
            </Button>
          </Empty>
        </div>
      )}

      {/* Модальное окно создания новости */}
      <Modal
        title="Создать новость"
        open={isCreateModalOpen}
        onCancel={() => {
          setIsCreateModalOpen(false);
          createForm.resetFields();
        }}
        footer={null}
      >
        <Form
          form={createForm}
          layout="vertical"
          onFinish={handleCreateNews}
          className={styles.form}
        >
          <Form.Item
            label="Заголовок"
            name="title"
            rules={[
              { required: true, message: "Введите заголовок" },
              { min: 3, message: "Минимум 3 символа" },
            ]}
          >
            <Input placeholder="Введите заголовок новости" />
          </Form.Item>

          <Form.Item
            label="Содержание"
            name="content"
            rules={[
              { required: true, message: "Введите содержание" },
              { min: 10, message: "Минимум 10 символов" },
            ]}
          >
            <TextArea
              rows={6}
              placeholder="Введите содержание новости"
            />
          </Form.Item>

          <Form.Item
            label="Автор"
            name="author"
            initialValue={userRole === "admin" || userRole === "super_admin" ? "Администратор" : ""}
          >
            <Input placeholder="Введите имя автора" />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                Создать
              </Button>
              <Button
                onClick={() => {
                  setIsCreateModalOpen(false);
                  createForm.resetFields();
                }}
              >
                Отмена
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>

      {/* Модальное окно редактирования новости */}
      <Modal
        title="Редактировать новость"
        open={isEditModalOpen}
        onCancel={() => {
          setIsEditModalOpen(false);
          editForm.resetFields();
          setNewsToEdit(null);
        }}
        footer={null}
      >
        <Form
          form={editForm}
          layout="vertical"
          onFinish={handleUpdateNews}
          className={styles.form}
        >
          <Form.Item
            label="Заголовок"
            name="title"
            rules={[
              { required: true, message: "Введите заголовок" },
              { min: 3, message: "Минимум 3 символа" },
            ]}
          >
            <Input placeholder="Введите заголовок новости" />
          </Form.Item>

          <Form.Item
            label="Содержание"
            name="content"
            rules={[
              { required: true, message: "Введите содержание" },
              { min: 10, message: "Минимум 10 символов" },
            ]}
          >
            <TextArea
              rows={6}
              placeholder="Введите содержание новости"
            />
          </Form.Item>

          <Form.Item>
            <Space>
              <Button type="primary" htmlType="submit">
                Сохранить
              </Button>
              <Button
                onClick={() => {
                  setIsEditModalOpen(false);
                  editForm.resetFields();
                  setNewsToEdit(null);
                }}
              >
                Отмена
              </Button>
            </Space>
          </Form.Item>
        </Form>
      </Modal>
    </div>
  );
};

