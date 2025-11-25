/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo, useState } from "react";

import { UserOutlined, SaveOutlined, UploadOutlined } from "@ant-design/icons";
import {
  Typography,
  Card,
  Avatar,
  Form,
  Input,
  Button,
  Row,
  Col,
  Divider,
  Select,
  Upload,
  message,
} from "antd";

import styles from "./profile-page.module.scss";

import type { UploadFile, UploadProps } from "antd";

import { useDepartmentsQuery, usePositionsQuery } from "@/shared/api";
import { BaseUrl } from "@/shared/api/base-url";
import {
  useUserByIdQuery,
  useUsersMutations,
} from "@/shared/api/users-api-service";
import { Loading } from "@/shared/components";
import { getUserId } from "@/shared/helpers/utils/get-auth-token";

const { Title, Text } = Typography;
const { Option } = Select;

export const ProfilePage = () => {
  const [form] = Form.useForm();
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const userId = useMemo(() => {
    const id = getUserId();
    return id ? String(id) : null;
  }, []);
  const { user, isLoading: isLoadingUser } = useUserByIdQuery(userId);
  const { departments, isLoading: isLoadingDepartments } =
    useDepartmentsQuery();
  const { positions, isLoading: isLoadingPositions } = usePositionsQuery();
  const { updateUser } = useUsersMutations();

  useEffect(() => {
    if (
      user &&
      departments &&
      positions &&
      departments.length > 0 &&
      positions.length > 0
    ) {
      const departmentId = user.departmentId
        ? String(user.departmentId)
        : undefined;
      const positionId = user.positionId ? String(user.positionId) : undefined;

      // Проверяем, что значения существуют в списках
      const departmentExists = departmentId
        ? departments.some((d) => String(d.id) === departmentId)
        : false;
      const positionExists = positionId
        ? positions.some((p) => String(p.id) === positionId)
        : false;

      form.setFieldsValue({
        name: user.name || "",
        email: user.email || "",
        departmentId: departmentExists ? departmentId : undefined,
        positionId: positionExists ? positionId : undefined,
      });
    }
  }, [user, departments, positions, form]);

  const uploadProps: UploadProps = {
    beforeUpload: (file) => {
      const isImage = file.type.startsWith("image/");
      if (!isImage) {
        message.error("Можно загружать только изображения!");
        return false;
      }
      const isLt2M = file.size / 1024 / 1024 < 2;
      if (!isLt2M) {
        message.error("Размер изображения должен быть меньше 2MB!");
        return false;
      }
      const fileObj = file as UploadFile;
      setFileList([fileObj]);
      // Создаем preview URL
      if (fileObj.originFileObj) {
        const url = URL.createObjectURL(fileObj.originFileObj as File);
        setPreviewUrl(url);
      }
      return false; // Prevent auto upload
    },
    fileList,
    onRemove: () => {
      // Очищаем preview URL при удалении
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        setPreviewUrl(null);
      }
      setFileList([]);
    },
    maxCount: 1,
  };

  // Очистка preview URL при размонтировании или после успешного обновления
  useEffect(() => {
    return () => {
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
      }
    };
  }, [previewUrl]);

  const onFinish = async (values: any) => {
    if (!userId) return;

    try {
      const updateData = {
        name: values.name,
        email: values.email,
        departmentId: values.departmentId,
        positionId: values.positionId,
        file:
          fileList.length > 0 ? (fileList[0].originFileObj as File) : undefined,
      };

      await updateUser({
        id: userId,
        data: updateData,
      });

      // Очищаем fileList и preview URL после успешного обновления
      if (previewUrl) {
        URL.revokeObjectURL(previewUrl);
        setPreviewUrl(null);
      }
      setFileList([]);
    } catch {
      // Ошибка уже обработана в хуке
    }
  };

  const isLoading = isLoadingUser || isLoadingDepartments || isLoadingPositions;

  if (isLoading) {
    return <Loading text="Загрузка данных профиля..." />;
  }

  if (!user) {
    return (
      <div>
        <Title level={2}>Личный кабинет</Title>
        <Card>
          <Text>Не удалось загрузить данные профиля</Text>
        </Card>
      </div>
    );
  }

  const departmentName =
    departments?.find((d) => String(d.id) === user.departmentId)?.name || "";
  const positionName =
    positions?.find((p) => String(p.id) === user.positionId)?.name || "";

  return (
    <div>
      <Title level={2}>Личный кабинет</Title>

      <Row gutter={24} className={styles.profileContainer}>
        <Col xs={24} md={8}>
          <Card>
            <div className={styles.avatarSection}>
              <Avatar
                size={120}
                src={
                  previewUrl
                    ? previewUrl
                    : user.photo
                      ? `${BaseUrl.API}${user.photo}`
                      : undefined
                }
                icon={!user.photo && !previewUrl ? <UserOutlined /> : undefined}
                className={styles.avatar}
              />
              <div>
                <Title level={4}>{user.name}</Title>
                {positionName && (
                  <>
                    <Text type="secondary">{positionName}</Text>
                    <br />
                  </>
                )}
                {departmentName && (
                  <Text type="secondary">{departmentName}</Text>
                )}
              </div>
              <div className={styles.uploadSection}>
                <Upload {...uploadProps}>
                  <Button icon={<UploadOutlined />}>Изменить фото</Button>
                </Upload>
              </div>
            </div>
          </Card>
        </Col>

        <Col xs={24} md={16} className={styles.formSection}>
          <Card title="Личные данные" className={styles.personalInfo}>
            <Form form={form} layout="vertical" onFinish={onFinish}>
              <Form.Item
                label="Имя"
                name="name"
                rules={[{ required: true, message: "Введите имя" }]}
              >
                <Input />
              </Form.Item>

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
              </div>

              <Row gutter={16} className={styles.workFields}>
                <Col span={12}>
                  <Form.Item
                    label="Должность"
                    name="positionId"
                    rules={[{ required: true, message: "Выберите должность" }]}
                  >
                    <Select
                      placeholder="Выберите должность"
                      loading={isLoadingPositions}
                      notFoundContent={
                        isLoadingPositions ? "Загрузка..." : "Нет данных"
                      }
                    >
                      {positions?.map((position) => (
                        <Option key={position.id} value={String(position.id)}>
                          {position.name}
                        </Option>
                      ))}
                    </Select>
                  </Form.Item>
                </Col>
                <Col span={12}>
                  <Form.Item
                    label="Отдел"
                    name="departmentId"
                    rules={[{ required: true, message: "Выберите отдел" }]}
                  >
                    <Select
                      placeholder="Выберите отдел"
                      loading={isLoadingDepartments}
                      notFoundContent={
                        isLoadingDepartments ? "Загрузка..." : "Нет данных"
                      }
                    >
                      {departments?.map((department) => (
                        <Option
                          key={department.id}
                          value={String(department.id)}
                        >
                          {department.name}
                        </Option>
                      ))}
                    </Select>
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
