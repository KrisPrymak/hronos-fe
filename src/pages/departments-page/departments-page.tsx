import { ApartmentOutlined } from "@ant-design/icons";
import { Typography, Table, Space, Avatar } from "antd";

// import { useDepartmentsQuery } from "$shared/api";

const { Title } = Typography;

export const DepartmentsPage = () => {
  // const { departments, isLoading } = useDepartmentsQuery();
  const departments = [
    {
      id: "1",
      name: "IT отдел",
      description: "IT отдел",
      createdAt: "2024-01-01",
    },
    {
      id: "2",
      name: "HR отдел",
      description: "HR отдел",
      createdAt: "2024-01-01",
    },
    {
      id: "3",
      name: "Финансовый отдел",
      description: "Финансовый отдел",
      createdAt: "2024-01-01",
    },
    {
      id: "4",
      name: "Маркетинг",
      description: "Маркетинг",
      createdAt: "2024-01-01",
    },
  ];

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
        // loading={isLoading}
        pagination={{ pageSize: 10 }}
      />
    </div>
  );
};
