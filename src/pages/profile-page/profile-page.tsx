/* eslint-disable @typescript-eslint/no-explicit-any */
import { UserOutlined, UploadOutlined, SaveOutlined } from "@ant-design/icons";
import {
  Typography,
  Card,
  Avatar,
  Form,
  Input,
  Button,
  Upload,
  Row,
  Col,
  Divider,
} from "antd";

import styles from "./profile-page.module.scss";

const { Title, Text } = Typography;

export const ProfilePage = () => {
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    console.log("Profile updated:", values);
  };

  return (
    <div>
      <Title level={2}>Личный кабинет</Title>

      <Row gutter={24} className={styles.profileContainer}>
        <Col xs={24} md={8}>
          <Card>
            <div className={styles.avatarSection}>
              <Avatar
                size={120}
                icon={<UserOutlined />}
                className={styles.avatar}
              />
              <div>
                <Title level={4}>Иванов Иван Иванович</Title>
                <Text type="secondary">Разработчик</Text>
                <br />
                <Text type="secondary">IT отдел</Text>
              </div>
              <div className={styles.uploadSection}>
                <Upload>
                  <Button icon={<UploadOutlined />}>Изменить фото</Button>
                </Upload>
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} md={16} className={styles.formSection}>
          <Card title="Личные данные" className={styles.personalInfo}>
            <Form
              form={form}
              layout="vertical"
              onFinish={onFinish}
              initialValues={{
                firstName: "Иван",
                lastName: "Иванов",
                email: "ivan.ivanov@company.com",
                phone: "+7 (999) 123-45-67",
                position: "Разработчик",
                department: "IT отдел",
              }}
            >
              <Row gutter={16} className={styles.nameFields}>
                <Col span={12}>
                  <Form.Item
                    label="Имя"
                    name="firstName"
                    rules={[{ required: true, message: "Введите имя" }]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Фамилия"
                    name="lastName"
                    rules={[{ required: true, message: "Введите фамилию" }]}
                  >
                    <Input />
                  </Form.Item>
                </Col>
              </Row>

              <div className={styles.contactFields}>
                <Form.Item
                  label="Email"
                  name="email"
                  rules={[
                    { required: true, message: "Введите email" },
                    { type: "email", message: "Введите корректный email" },
                  ]}
                >
                  <Input />
                </Form.Item>

                <Form.Item label="Телефон" name="phone">
                  <Input />
                </Form.Item>
              </div>

              <Row gutter={16} className={styles.workFields}>
                <Col span={12}>
                  <Form.Item label="Должность" name="position">
                    <Input />
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item label="Отдел" name="department">
                    <Input />
                  </Form.Item>
                </Col>
              </Row>

              <Divider className={styles.divider} />

              <Form.Item className={styles.submitSection}>
                <Button
                  type="primary"
                  htmlType="submit"
                  icon={<SaveOutlined />}
                >
                  Сохранить изменения
                </Button>
              </Form.Item>
            </Form>
          </Card>
        </Col>
      </Row>
    </div>
  );
};
