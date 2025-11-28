import { ApartmentOutlined } from "@ant-design/icons";
import { Typography, Table, Space, Avatar } from "antd";

import { useDepartmentsQuery } from "$shared/api";

const { Title } = Typography;

export const DepartmentsPage = () => {
  const { departments, isLoading } = useDepartmentsQuery();

  const columns = [
    {
      title: "Департамент",
      dataIndex: "name",
      key: "name",
      render: (text: string) => (
        <Space>
          <Avatar icon={<ApartmentOutlined />} />
          {text}
        </Space>
      ),
    },
    {
      title: "Описание",
      dataIndex: "description",
      key: "description",
      render: (description: string) => description || "—",
    },
    {
      title: "Дата создания",
      dataIndex: "createdAt",
      key: "createdAt",
      render: (date: string) => new Date(date).toLocaleDateString("ru-RU"),
    },
  ];

  return (
    <div>
      <Title level={2}>Департаменты</Title>
      <Table
        dataSource={departments}
        columns={columns}
        rowKey="id"
        loading={isLoading}
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
};
