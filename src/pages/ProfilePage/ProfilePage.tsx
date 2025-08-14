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

const { Title, Text } = Typography;

const ProfilePage = () => {
  const [form] = Form.useForm();

  const onFinish = (values: any) => {
    console.log("Profile updated:", values);
  };

  return (
    <div>
      <Title level={2}>Личный кабинет</Title>

      <Row gutter={24}>
        <Col xs={24} md={8}>
          <Card>
            <div style={{ textAlign: "center" }}>
              <Avatar
                size={120}
                icon={<UserOutlined />}
                style={{ marginBottom: 16 }}
              />
              <div>
                <Title level={4}>Иванов Иван Иванович</Title>
                <Text type="secondary">Разработчик</Text>
                <br />
                <Text type="secondary">IT отдел</Text>
              </div>
              <Upload style={{ marginTop: 16 }}>
                <Button icon={<UploadOutlined />}>Изменить фото</Button>
              </Upload>
            </div>
          </Card>
        </Col>

        <Col xs={24} md={16}>
          <Card title="Личные данные">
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
              <Row gutter={16}>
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

              <Row gutter={16}>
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

              <Divider />

              <Form.Item>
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

export default ProfilePage;
