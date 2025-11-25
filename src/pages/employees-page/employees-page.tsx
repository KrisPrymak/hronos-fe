import { UserOutlined } from "@ant-design/icons";
import { Typography, Table, Avatar, Space } from "antd";

import {
  useDepartmentsQuery,
  usePositionsQuery,
  useUsersQuery,
} from "@/shared/api";

// import { useUsersQuery, useDepartmentsQuery } from "$shared/api";\

const { Title } = Typography;

export const EmployeesPage = () => {
  const { users, isLoading } = useUsersQuery();
  const { departments } = useDepartmentsQuery();
  const { positions } = usePositionsQuery();

  const columns = [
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
    },
    {
      title: "Email",
      dataIndex: "email",
      key: "email",
    },
    {
      title: "Департамент",
      dataIndex: "departmentId",
      key: "departmentId",
      render: (departmentId: number) => {
        const department = departments?.find((d) => d.id === departmentId);
        return department?.name || departmentId;
      },
    },
    {
      title: "Должность",
      dataIndex: "positionId",
      key: "positionId",
      render: (positionId: number) => {
        const position = positions?.find((p) => p.id === positionId);
        return position?.name || positionId;
      },
    },
  ];

  return (
    <div>
      <Title level={2}>Сотрудники</Title>
      <Table
        dataSource={users}
        columns={columns}
        rowKey="id"
        loading={isLoading}
      />
    </div>
  );
};
