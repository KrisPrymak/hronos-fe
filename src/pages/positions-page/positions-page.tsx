import { IdcardOutlined } from "@ant-design/icons";
import { Typography, Table, Space, Avatar } from "antd";
import type { ColumnsType } from "antd/es/table";

import type { Position } from "@/shared/api/positions-api-service/positions-types";

import { usePositionsQuery } from "@/shared/api";

const { Title } = Typography;

export const PositionsPage = () => {
  const { positions, isLoading } = usePositionsQuery();

  const columns: ColumnsType<Position> = [
    {
      title: "Должность",
      dataIndex: "name",
      key: "name",
      render: (text: string) => (
        <Space>
          <Avatar icon={<IdcardOutlined />} />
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
      <Title level={2}>Должности</Title>
      <Table
        dataSource={positions}
        columns={columns}
        rowKey="id"
        loading={isLoading}
        pagination={{ pageSize: 15, responsive: true }}
        scroll={{ x: "max-content" }}
      />
    </div>
  );
};

