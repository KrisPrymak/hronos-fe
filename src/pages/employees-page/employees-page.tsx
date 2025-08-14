import { UserOutlined } from "@ant-design/icons";
import { Typography, Table, Avatar, Space } from "antd";

// import { useUsersQuery, useDepartmentsQuery } from "$shared/api";\

const { Title } = Typography;

export const EmployeesPage = () => {
  // const { users } = useUsersQuery();
  // const { departments } = useDepartmentsQuery();
  const users = [
    {
      id: "1",
      name: "Иванов И.И.",
      email: "ivan@company.com",
      departmentId: "1",
    },
    {
      id: "2",
      name: "Петрова А.С.",
      email: "anna@company.com",
      departmentId: "2",
    },
    {
      id: "3",
      name: "Сидоров П.В.",
      email: "petr@company.com",
      departmentId: "3",
    },
    {
      id: "4",
      name: "Кузнецов М.А.",
      email: "mikhail@company.com",
      departmentId: "4",
    },
  ];
  const departments = [
    { id: "1", name: "IT отдел" },
    { id: "2", name: "HR отдел" },
    { id: "3", name: "Финансовый отдел" },
    { id: "4", name: "Маркетинг" },
  ];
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
      render: (departmentId: string) => {
        const department = departments?.find((d) => d.id === departmentId);
        return department?.name || departmentId;
      },
    },
  ];

  return (
    <div>
      <Title level={2}>Сотрудники</Title>
      <Table dataSource={users} columns={columns} rowKey="id" />
    </div>
  );
};
