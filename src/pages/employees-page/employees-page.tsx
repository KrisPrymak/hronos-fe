import { useState } from "react";

import { UserOutlined } from "@ant-design/icons";
import { Typography, Table, Avatar, Space, Alert, Button } from "antd";

import type { User } from "@/shared/api/users-api-service/users-types";
import type { ColumnsType } from "antd/es/table";

import {
  useDepartmentsQuery,
  usePositionsQuery,
  useUsersPageQuery,
} from "@/shared/api";

const { Title } = Typography;

export const EmployeesPage = () => {
  const [page, setPage] = useState(1);
  const pageSize = 10;
  const { data, isLoading, error, reload } = useUsersPageQuery(page, pageSize);
  const { departments } = useDepartmentsQuery();
  const { positions } = usePositionsQuery();

  const columns: ColumnsType<User> = [
    {
      title: "Сотрудник",
      dataIndex: "name",
      key: "name",
      render: (text: string) => (
        <Space>
          <Avatar icon={<UserOutlined />} />
          {text}
        </Space>
      ),
      responsive: ["xs", "sm", "md", "lg", "xl"],
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
      responsive: ["sm", "md", "lg", "xl"],
    },
    {
      title: "Департамент",
      dataIndex: "departmentId",
      key: "departmentId",
      render: (departmentId: number) => {
        const department = departments?.find((d) => d.id === departmentId);
        return department?.name || departmentId;
      },
      responsive: ["md", "lg", "xl"],
    },
    {
      title: "Должность",
      dataIndex: "positionId",
      key: "positionId",
      render: (positionId: number) => {
        const position = positions?.find((p) => p.id === positionId);
        return position?.name || positionId;
      },
      responsive: ["lg", "xl"],
    },
  ];

  return (
    <div>
      <Title level={2}>Сотрудники</Title>
      {error && (
        <Alert
          type="error"
          showIcon
          message="Не удалось загрузить список сотрудников"
          action={<Button onClick={() => void reload()}>Повторить</Button>}
        />
      )}
      <Table
        dataSource={data?.users}
        columns={columns}
        rowKey="id"
        loading={isLoading}
        scroll={{ x: "max-content" }}
        pagination={{
          current: page,
          pageSize,
          total: data?.total ?? 0,
          responsive: true,
          showSizeChanger: false,
          onChange: setPage,
        }}
      />
    </div>
  );
};
