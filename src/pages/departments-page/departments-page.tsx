import { ApartmentOutlined } from "@ant-design/icons";
import { Typography, Table, Space, Avatar } from "antd";

import type { Department } from "@/shared/api/departments-api-service/departments-types";
import type { ColumnsType } from "antd/es/table";

import { useDepartmentsQuery } from "$shared/api";

const { Title } = Typography;

export const DepartmentsPage = () => {
  const { departments, isLoading } = useDepartmentsQuery();

  const columns: ColumnsType<Department> = [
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
      responsive: ["xs", "sm", "md", "lg", "xl"],
    },
    {
      title: "Описание",
      dataIndex: "description",
      key: "description",
      render: (description: string) => description || "—",
      responsive: ["sm", "md", "lg", "xl"],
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
        scroll={{ x: "max-content" }}
      />
    </div>
  );
};
